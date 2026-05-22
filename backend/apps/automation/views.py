from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters
from django.utils import timezone

from .models import AutomationRule, AutomationLog
from .serializers import (
    AutomationRuleSerializer, 
    AutomationLogSerializer,
    AutomationRuleCreateSerializer
)
from apps.authentication.permissions import IsAdmin
from .tasks import execute_automation_rule


class AutomationRuleListCreateView(generics.ListCreateAPIView):
    """
    GET: List all automation rules
    POST: Create new automation rule
    """
    queryset = AutomationRule.objects.all()
    permission_classes = [IsAuthenticated, IsAdmin]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['trigger_type', 'action_type', 'is_active', 'created_by']
    search_fields = ['name', 'description']
    ordering_fields = ['created_at', 'updated_at', 'name']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return AutomationRuleCreateSerializer
        return AutomationRuleSerializer


class AutomationRuleDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    GET: Retrieve automation rule details
    PUT/PATCH: Update automation rule
    DELETE: Delete automation rule
    """
    queryset = AutomationRule.objects.all()
    serializer_class = AutomationRuleSerializer
    permission_classes = [IsAuthenticated, IsAdmin]


class AutomationRuleToggleView(APIView):
    """Toggle automation rule active status"""
    permission_classes = [IsAuthenticated, IsAdmin]

    def post(self, request, pk):
        try:
            rule = AutomationRule.objects.get(pk=pk)
            rule.is_active = not rule.is_active
            rule.save()
            
            return Response({
                'id': rule.id,
                'is_active': rule.is_active,
                'message': f"Rule {'activated' if rule.is_active else 'deactivated'} successfully"
            })
        except AutomationRule.DoesNotExist:
            return Response(
                {'error': 'Automation rule not found'},
                status=status.HTTP_404_NOT_FOUND
            )


class AutomationRuleTestView(APIView):
    """Test automation rule execution"""
    permission_classes = [IsAuthenticated, IsAdmin]

    def post(self, request, pk):
        try:
            rule = AutomationRule.objects.get(pk=pk)
            
            # Execute rule in test mode
            result = execute_automation_rule(rule.id, test_mode=True)
            
            return Response({
                'message': 'Test execution completed',
                'result': result
            })
        except AutomationRule.DoesNotExist:
            return Response(
                {'error': 'Automation rule not found'},
                status=status.HTTP_404_NOT_FOUND
            )


class AutomationLogListView(generics.ListAPIView):
    """List automation execution logs"""
    queryset = AutomationLog.objects.all()
    serializer_class = AutomationLogSerializer
    permission_classes = [IsAuthenticated, IsAdmin]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['rule', 'status', 'target_user']
    ordering_fields = ['triggered_at']
    ordering = ['-triggered_at']


class AutomationLogDetailView(generics.RetrieveAPIView):
    """Retrieve automation log details"""
    queryset = AutomationLog.objects.all()
    serializer_class = AutomationLogSerializer
    permission_classes = [IsAuthenticated, IsAdmin]


class AutomationStatsView(APIView):
    """Get automation statistics"""
    permission_classes = [IsAuthenticated, IsAdmin]

    def get(self, request):
        from django.db.models import Count, Q
        
        total_rules = AutomationRule.objects.count()
        active_rules = AutomationRule.objects.filter(is_active=True).count()
        
        logs_stats = AutomationLog.objects.aggregate(
            total_executions=Count('id'),
            successful=Count('id', filter=Q(status='SUCCESS')),
            failed=Count('id', filter=Q(status='FAILED'))
        )
        
        # Last 24 hours execution
        from datetime import timedelta
        last_24h = timezone.now() - timedelta(hours=24)
        recent_executions = AutomationLog.objects.filter(
            triggered_at__gte=last_24h
        ).count()
        
        # Rules by trigger type
        rules_by_trigger = AutomationRule.objects.values('trigger_type').annotate(
            count=Count('id')
        )
        
        # Rules by action type
        rules_by_action = AutomationRule.objects.values('action_type').annotate(
            count=Count('id')
        )
        
        return Response({
            'total_rules': total_rules,
            'active_rules': active_rules,
            'inactive_rules': total_rules - active_rules,
            'total_executions': logs_stats['total_executions'],
            'successful_executions': logs_stats['successful'],
            'failed_executions': logs_stats['failed'],
            'recent_executions_24h': recent_executions,
            'rules_by_trigger': list(rules_by_trigger),
            'rules_by_action': list(rules_by_action)
        })