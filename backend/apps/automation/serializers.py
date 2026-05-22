from rest_framework import serializers
from .models import AutomationRule, AutomationLog

class AutomationRuleSerializer(serializers.ModelSerializer):
    created_by_name = serializers.CharField(source='created_by.get_full_name', read_only=True)
    
    class Meta:
        model = AutomationRule
        fields = [
            'id', 'name', 'description', 'trigger_type', 'trigger_condition',
            'action_type', 'action_config', 'is_active', 'created_by',
            'created_by_name', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate_trigger_condition(self, value):
        """Validate trigger condition JSON structure"""
        required_keys = {
            'ATTENDANCE_LOW': ['threshold', 'course_id'],
            'GRADE_LOW': ['threshold', 'course_id'],
            'DEADLINE_APPROACHING': ['days_before', 'task_type'],
            'NEW_ENROLLMENT': ['course_id'],
            'COMPLAINT_FILED': ['category', 'priority'],
        }
        
        trigger_type = self.initial_data.get('trigger_type')
        if trigger_type in required_keys:
            for key in required_keys[trigger_type]:
                if key not in value:
                    raise serializers.ValidationError(
                        f"Missing required key '{key}' for trigger type '{trigger_type}'"
                    )
        return value

    def validate_action_config(self, value):
        """Validate action configuration"""
        required_keys = {
            'SEND_EMAIL': ['subject', 'template', 'recipients'],
            'SEND_SMS': ['message', 'recipients'],
            'SEND_NOTIFICATION': ['title', 'message', 'recipients'],
            'CREATE_ALERT': ['title', 'severity', 'recipients'],
        }
        
        action_type = self.initial_data.get('action_type')
        if action_type in required_keys:
            for key in required_keys[action_type]:
                if key not in value:
                    raise serializers.ValidationError(
                        f"Missing required key '{key}' for action type '{action_type}'"
                    )
        return value


class AutomationLogSerializer(serializers.ModelSerializer):
    rule_name = serializers.CharField(source='rule.name', read_only=True)
    target_user_name = serializers.CharField(source='target_user.get_full_name', read_only=True)
    
    class Meta:
        model = AutomationLog
        fields = [
            'id', 'rule', 'rule_name', 'triggered_at', 'status',
            'target_user', 'target_user_name', 'result'
        ]
        read_only_fields = ['id', 'triggered_at']


class AutomationRuleCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = AutomationRule
        fields = [
            'name', 'description', 'trigger_type', 'trigger_condition',
            'action_type', 'action_config', 'is_active'
        ]

    def create(self, validated_data):
        validated_data['created_by'] = self.context['request'].user
        return super().create(validated_data)