from django.contrib import admin
from .models import Notification

@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ['recipient', 'type', 'title', 'is_read', 'sent_at']
    list_filter = ['type', 'is_read', 'sent_at']
    search_fields = ['recipient__email', 'title', 'message']
    ordering = ['-sent_at']
    readonly_fields = ['sent_at', 'read_at']