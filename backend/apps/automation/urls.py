from django.urls import path
from .views import (
    AutomationRuleListCreateView,
    AutomationRuleDetailView,
    AutomationRuleToggleView,
    AutomationRuleTestView,
    AutomationLogListView,
    AutomationLogDetailView,
    AutomationStatsView,
)

urlpatterns = [
    # Automation Rules
    path('rules/', AutomationRuleListCreateView.as_view(), name='automation-rule-list'),
    path('rules/<int:pk>/', AutomationRuleDetailView.as_view(), name='automation-rule-detail'),
    path('rules/<int:pk>/toggle/', AutomationRuleToggleView.as_view(), name='automation-rule-toggle'),
    path('rules/<int:pk>/test/', AutomationRuleTestView.as_view(), name='automation-rule-test'),
    
    # Automation Logs
    path('logs/', AutomationLogListView.as_view(), name='automation-log-list'),
    path('logs/<int:pk>/', AutomationLogDetailView.as_view(), name='automation-log-detail'),
    
    # Stats
    path('stats/', AutomationStatsView.as_view(), name='automation-stats'),
]