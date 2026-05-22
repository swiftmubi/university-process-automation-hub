from django.contrib import admin
from .models import Department, Course, StudentProfile, Enrollment

@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ['code', 'name', 'head', 'created_at']
    search_fields = ['name', 'code']
    list_filter = ['created_at']

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ['code', 'name', 'department', 'teacher', 'semester', 'year', 'is_active']
    list_filter = ['department', 'semester', 'year', 'is_active']
    search_fields = ['code', 'name']
    ordering = ['-year', 'semester']

@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = ['registration_number', 'user', 'department', 'batch', 'current_semester', 'cgpa']
    list_filter = ['department', 'batch', 'current_semester']
    search_fields = ['registration_number', 'user__first_name', 'user__last_name']
    ordering = ['registration_number']

@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ['student', 'course', 'grade', 'enrolled_at', 'is_active']
    list_filter = ['course__semester', 'course__year', 'is_active']
    search_fields = ['student__registration_number', 'course__code']
    ordering = ['-enrolled_at']