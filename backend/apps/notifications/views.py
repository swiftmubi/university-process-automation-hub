from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters
from django.utils import timezone

from .models import Notification
from .serializers import (
    NotificationSerializer,
    NotificationCreateSerializer,
    BulkNotificationSerializer
)
from apps.authentication.permissions import IsAdmin


class NotificationListView(generics.ListAPIView):
    """Get user's notifications"""
    serializer_class = NotificationSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['type', 'is_read']
    ordering_fields = ['sent_at']
    ordering = ['-sent_at']

    def get_queryset(self):
        return Notification.objects.filter(recipient=self.request.user)


class NotificationDetailView(generics.RetrieveAPIView):
    """Get notification detail"""
    serializer_class = NotificationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(recipient=self.request.user)


class NotificationMarkReadView(APIView):
    """Mark notification as read"""
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        try:
            notification = Notification.objects.get(
                pk=pk,
                recipient=request.user
            )
            
            if not notification.is_read:
                notification.is_read = True
                notification.read_at = timezone.now()
                notification.save()
            
            return Response(
                NotificationSerializer(notification).data,
                status=status.HTTP_200_OK
            )
            
        except Notification.DoesNotExist:
            return Response(
                {'error': 'Notification not found'},
                status=status.HTTP_404_NOT_FOUND
            )


class NotificationMarkAllReadView(APIView):
    """Mark all notifications as read"""
    permission_classes = [IsAuthenticated]

    def post(self, request):
        updated = Notification.objects.filter(
            recipient=request.user,
            is_read=False
        ).update(
            is_read=True,
            read_at=timezone.now()
        )
        
        return Response({
            'message': f'{updated} notifications marked as read',
            'count': updated
        })


class NotificationDeleteView(generics.DestroyAPIView):
    """Delete notification"""
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(recipient=self.request.user)


class NotificationCreateView(generics.CreateAPIView):
    """Create notification (Admin only)"""
    serializer_class = NotificationCreateSerializer
    permission_classes = [IsAuthenticated, IsAdmin]


class BulkNotificationCreateView(APIView):
    """Send bulk notifications (Admin only)"""
    permission_classes = [IsAuthenticated, IsAdmin]

    def post(self, request):
        serializer = BulkNotificationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        notifications = serializer.save()
        
        return Response({
            'message': f'{len(notifications)} notifications created successfully',
            'count': len(notifications)
        }, status=status.HTTP_201_CREATED)


class NotificationStatsView(APIView):
    """Get notification statistics"""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user_notifications = Notification.objects.filter(recipient=request.user)
        
        total = user_notifications.count()
        unread = user_notifications.filter(is_read=False).count()
        read = user_notifications.filter(is_read=True).count()
        
        # Last 7 days
        from datetime import timedelta
        last_7_days = timezone.now() - timedelta(days=7)
        recent = user_notifications.filter(sent_at__gte=last_7_days).count()
        
        # By type
        from django.db.models import Count
        by_type = user_notifications.values('type').annotate(count=Count('id'))
        
        return Response({
            'total_notifications': total,
            'unread_count': unread,
            'read_count': read,
            'recent_7days': recent,
            'by_type': list(by_type)
        })