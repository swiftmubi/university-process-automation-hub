from rest_framework import serializers
from .models import Notification


class NotificationSerializer(serializers.ModelSerializer):
    recipient_name = serializers.CharField(source='recipient.get_full_name', read_only=True)
    
    class Meta:
        model = Notification
        fields = [
            'id', 'recipient', 'recipient_name', 'type', 'title',
            'message', 'is_read', 'sent_at', 'read_at', 'metadata'
        ]
        read_only_fields = ['id', 'sent_at', 'read_at']


class NotificationCreateSerializer(serializers.ModelSerializer):
    recipients = serializers.ListField(
        child=serializers.IntegerField(),
        write_only=True,
        required=False
    )
    
    class Meta:
        model = Notification
        fields = ['type', 'title', 'message', 'recipients', 'metadata']

    def create(self, validated_data):
        recipients = validated_data.pop('recipients', [])
        
        from apps.authentication.models import User
        
        notifications = []
        for user_id in recipients:
            try:
                user = User.objects.get(id=user_id)
                notification = Notification.objects.create(
                    recipient=user,
                    **validated_data
                )
                notifications.append(notification)
            except User.DoesNotExist:
                continue
        
        return notifications[0] if notifications else None


class BulkNotificationSerializer(serializers.Serializer):
    type = serializers.ChoiceField(choices=Notification.TYPE_CHOICES)
    title = serializers.CharField(max_length=200)
    # message = serializers.TextField()
    message = serializers.CharField()
    recipient_role = serializers.ChoiceField(
        choices=['ALL', 'ADMIN', 'TEACHER', 'STUDENT', 'STAFF'],
        required=False
    )
    recipient_ids = serializers.ListField(
        child=serializers.IntegerField(),
        required=False
    )
    metadata = serializers.JSONField(required=False, default=dict)

    def create(self, validated_data):
        from apps.authentication.models import User
        
        recipient_role = validated_data.get('recipient_role')
        recipient_ids = validated_data.get('recipient_ids')
        
        # Get recipients
        if recipient_ids:
            recipients = User.objects.filter(id__in=recipient_ids)
        elif recipient_role == 'ALL':
            recipients = User.objects.filter(is_active=True)
        else:
            recipients = User.objects.filter(role=recipient_role, is_active=True)
        
        # Create notifications
        notifications = []
        for user in recipients:
            notification = Notification.objects.create(
                recipient=user,
                type=validated_data['type'],
                title=validated_data['title'],
                message=validated_data['message'],
                metadata=validated_data.get('metadata', {})
            )
            notifications.append(notification)
        
        return notifications