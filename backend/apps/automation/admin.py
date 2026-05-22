from django.contrib import admin
from .models import AutomationRule, AutomationLog

@admin.register(AutomationRule)
class AutomationRuleAdmin(admin.ModelAdmin):
    list_display = ['name', 'trigger_type', 'action_type', 'is_active', 'created_by', 'created_at']
    list_filter = ['trigger_type', 'action_type', 'is_active']
    search_fields = ['name', 'description']
    ordering = ['-created_at']

@admin.register(AutomationLog)
class AutomationLogAdmin(admin.ModelAdmin):
    list_display = ['rule', 'status', 'target_user', 'triggered_at']
    list_filter = ['status', 'triggered_at']
    search_fields = ['rule__name']
    ordering = ['-triggered_at']
    readonly_fields = ['triggered_at']