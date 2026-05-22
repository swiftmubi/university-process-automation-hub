from django.contrib import admin
from .models import AttendanceRecord, DataImportLog

@admin.register(AttendanceRecord)
class AttendanceRecordAdmin(admin.ModelAdmin):
    list_display = ['student', 'course', 'date', 'status', 'marked_by', 'created_at']
    list_filter = ['status', 'date', 'course']
    search_fields = ['student__registration_number', 'course__code']
    ordering = ['-date']
    date_hierarchy = 'date'

@admin.register(DataImportLog)
class DataImportLogAdmin(admin.ModelAdmin):
    list_display = ['file_name', 'import_type', 'status', 'total_records', 'successful_records', 'failed_records', 'created_at']
    list_filter = ['status', 'import_type', 'created_at']
    search_fields = ['file_name']
    ordering = ['-created_at']
    readonly_fields = ['created_at', 'completed_at']