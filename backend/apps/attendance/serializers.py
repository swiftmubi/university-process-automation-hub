from rest_framework import serializers
from .models import AttendanceRecord, DataImportLog

class AttendanceRecordSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.user.get_full_name', read_only=True)
    course_name = serializers.CharField(source='course.name', read_only=True)
    
    class Meta:
        model = AttendanceRecord
        fields = '__all__'

class DataImportLogSerializer(serializers.ModelSerializer):
    imported_by_name = serializers.CharField(source='imported_by.get_full_name', read_only=True)
    
    class Meta:
        model = DataImportLog
        fields = '__all__'
        read_only_fields = ['status', 'total_records', 'successful_records', 'failed_records', 'error_log', 'completed_at']