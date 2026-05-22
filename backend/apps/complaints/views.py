from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters
from django.db.models import Q, Count

from .models import Complaint
from .serializers import (
    ComplaintSerializer,
    ComplaintCreateSerializer,
    ComplaintUpdateSerializer,
    ComplaintDetailSerializer
)
from apps.authentication.permissions import IsAdmin


class ComplaintListCreateView(generics.ListCreateAPIView):
    """
    GET: List complaints (filtered by user role)
    POST: Create new complaint
    """
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'priority', 'category', 'assigned_to']
    search_fields = ['ticket_number', 'title', 'description']
    ordering_fields = ['created_at', 'priority', 'status']
    ordering = ['-created_at']

    def get_queryset(self):
        user = self.request.user
        
        # Admins see all complaints
        if user.role in ['ADMIN', 'SUPER_ADMIN']:
            return Complaint.objects.all()
        
        # Teachers see assigned complaints
        elif user.role == 'TEACHER':
            return Complaint.objects.filter(
                Q(assigned_to=user) | Q(filed_by=user)
            )
        
        # Students see only their complaints
        else:
            return Complaint.objects.filter(filed_by=user)

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return ComplaintCreateSerializer
        return ComplaintSerializer


class ComplaintDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    GET: Retrieve complaint details
    PUT/PATCH: Update complaint
    DELETE: Delete complaint
    """
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        
        if user.role in ['ADMIN', 'SUPER_ADMIN']:
            return Complaint.objects.all()
        
        return Complaint.objects.filter(
            Q(filed_by=user) | Q(assigned_to=user)
        )

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return ComplaintUpdateSerializer
        return ComplaintDetailSerializer


class ComplaintAssignView(APIView):
    """Assign complaint to staff member"""
    permission_classes = [IsAuthenticated, IsAdmin]

    def post(self, request, pk):
        try:
            complaint = Complaint.objects.get(pk=pk)
            assigned_to_id = request.data.get('assigned_to')
            
            from apps.authentication.models import User
            assigned_user = User.objects.get(pk=assigned_to_id)
            
            complaint.assigned_to = assigned_user
            complaint.status = 'IN_PROGRESS'
            complaint.save()
            
            # Create notification
            from apps.notifications.models import Notification
            Notification.objects.create(
                recipient=assigned_user,
                type='IN_APP',
                title='New Complaint Assigned',
                message=f'Complaint #{complaint.ticket_number} has been assigned to you.',
                metadata={'complaint_id': complaint.id}
            )
            
            return Response(
                ComplaintSerializer(complaint).data,
                status=status.HTTP_200_OK
            )
            
        except Complaint.DoesNotExist:
            return Response(
                {'error': 'Complaint not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        except User.DoesNotExist:
            return Response(
                {'error': 'User not found'},
                status=status.HTTP_404_NOT_FOUND
            )


class ComplaintStatsView(APIView):
    """Get complaint statistics"""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        
        # Base queryset based on role
        if user.role in ['ADMIN', 'SUPER_ADMIN']:
            queryset = Complaint.objects.all()
        else:
            queryset = Complaint.objects.filter(
                Q(filed_by=user) | Q(assigned_to=user)
            )
        
        # Status distribution
        status_counts = queryset.values('status').annotate(count=Count('id'))
        
        # Priority distribution
        priority_counts = queryset.values('priority').annotate(count=Count('id'))
        
        # Category distribution
        category_counts = queryset.values('category').annotate(count=Count('id'))
        
        # Recent complaints (last 7 days)
        from datetime import timedelta
        from django.utils import timezone
        
        last_7_days = timezone.now() - timedelta(days=7)
        recent_count = queryset.filter(created_at__gte=last_7_days).count()
        
        # Average resolution time
        resolved_complaints = queryset.filter(
            status__in=['RESOLVED', 'CLOSED'],
            resolved_at__isnull=False
        )
        
        avg_resolution_time = None
        if resolved_complaints.exists():
            from django.db.models import Avg, F, ExpressionWrapper, fields
            
            avg_seconds = resolved_complaints.annotate(
                resolution_time=ExpressionWrapper(
                    F('resolved_at') - F('created_at'),
                    output_field=fields.DurationField()
                )
            ).aggregate(avg=Avg('resolution_time'))['avg']
            
            if avg_seconds:
                avg_resolution_time = avg_seconds.total_seconds() / 3600  # Convert to hours
        
        return Response({
            'total_complaints': queryset.count(),
            'status_distribution': list(status_counts),
            'priority_distribution': list(priority_counts),
            'category_distribution': list(category_counts),
            'recent_complaints_7days': recent_count,
            'average_resolution_time_hours': avg_resolution_time,
            'pending_count': queryset.filter(status='PENDING').count(),
            'in_progress_count': queryset.filter(status='IN_PROGRESS').count(),
            'resolved_count': queryset.filter(status__in=['RESOLVED', 'CLOSED']).count(),
        })


class MyComplaintsView(generics.ListAPIView):
    """Get current user's complaints"""
    serializer_class = ComplaintSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Complaint.objects.filter(filed_by=self.request.user)