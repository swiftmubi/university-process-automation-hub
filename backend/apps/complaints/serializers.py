from rest_framework import serializers
from .models import Complaint
from apps.authentication.serializers import UserSerializer


class ComplaintSerializer(serializers.ModelSerializer):
    filed_by_name = serializers.CharField(source='filed_by.get_full_name', read_only=True)
    assigned_to_name = serializers.CharField(source='assigned_to.get_full_name', read_only=True)
    
    class Meta:
        model = Complaint
        fields = [
            'id', 'ticket_number', 'title', 'description', 'category',
            'priority', 'status', 'filed_by', 'filed_by_name',
            'assigned_to', 'assigned_to_name', 'resolution', 'attachments',
            'created_at', 'updated_at', 'resolved_at'
        ]
        read_only_fields = ['id', 'ticket_number', 'created_at', 'updated_at', 'resolved_at']


class ComplaintCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Complaint
        fields = ['title', 'description', 'category', 'priority', 'attachments']

    def create(self, validated_data):
        validated_data['filed_by'] = self.context['request'].user
        return super().create(validated_data)


class ComplaintUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Complaint
        fields = ['status', 'assigned_to', 'resolution', 'priority']

    def update(self, instance, validated_data):
        from django.utils import timezone
        
        # If status changed to RESOLVED or CLOSED, set resolved_at
        new_status = validated_data.get('status')
        if new_status in ['RESOLVED', 'CLOSED'] and instance.status not in ['RESOLVED', 'CLOSED']:
            validated_data['resolved_at'] = timezone.now()
        
        return super().update(instance, validated_data)


class ComplaintDetailSerializer(serializers.ModelSerializer):
    filed_by = UserSerializer(read_only=True)
    assigned_to = UserSerializer(read_only=True)
    
    class Meta:
        model = Complaint
        fields = '__all__'