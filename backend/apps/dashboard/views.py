# from rest_framework.views import APIView
# from rest_framework.response import Response
# from django.db.models import Count, Avg, Q
# from apps.students.models import StudentProfile, Course, Enrollment
# from apps.attendance.models import AttendanceRecord
# from apps.complaints.models import Complaint
# from apps.notifications.models import Notification

# class DashboardStatsView(APIView):
#     def get(self, request):
#         total_students = StudentProfile.objects.count()
#         total_courses = Course.objects.filter(is_active=True).count()
#         total_complaints = Complaint.objects.count()
#         pending_complaints = Complaint.objects.filter(status='PENDING').count()
        
#         attendance_today = AttendanceRecord.objects.filter(
#             date=timezone.now().date()
#         ).aggregate(
#             present=Count('id', filter=Q(status='PRESENT')),
#             absent=Count('id', filter=Q(status='ABSENT'))
#         )
        
#         unread_notifications = Notification.objects.filter(
#             recipient=request.user,
#             is_read=False
#         ).count()
        
#         return Response({
#             'total_students': total_students,
#             'total_courses': total_courses,
#             'total_complaints': total_complaints,
#             'pending_complaints': pending_complaints,
#             'attendance_today': attendance_today,
#             'unread_notifications': unread_notifications,
#         })





from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Count, Avg, Q, F
from django.utils import timezone
from datetime import timedelta

from apps.students.models import StudentProfile, Course, Enrollment, Department
from apps.attendance.models import AttendanceRecord
from apps.complaints.models import Complaint
from apps.notifications.models import Notification
from apps.automation.models import AutomationRule, AutomationLog


class DashboardStatsView(APIView):
    """Get dashboard statistics"""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        
        # Base statistics
        stats = {
            'total_students': StudentProfile.objects.count(),
            'total_courses': Course.objects.filter(is_active=True).count(),
            'total_departments': Department.objects.count(),
            'total_enrollments': Enrollment.objects.filter(is_active=True).count(),
        }
        
        # Attendance statistics (today)
        today = timezone.now().date()
        attendance_today = AttendanceRecord.objects.filter(date=today).aggregate(
            total=Count('id'),
            present=Count('id', filter=Q(status='PRESENT')),
            absent=Count('id', filter=Q(status='ABSENT')),
            late=Count('id', filter=Q(status='LATE'))
        )
        stats['attendance_today'] = attendance_today
        
        # Complaints statistics
        complaints_stats = {
            'total': Complaint.objects.count(),
            'pending': Complaint.objects.filter(status='PENDING').count(),
            'in_progress': Complaint.objects.filter(status='IN_PROGRESS').count(),
            'resolved': Complaint.objects.filter(status__in=['RESOLVED', 'CLOSED']).count(),
        }
        stats['complaints'] = complaints_stats
        
        # User-specific stats
        if user.role == 'STUDENT':
            try:
                student_profile = user.student_profile
                stats['my_courses'] = student_profile.enrollments.filter(is_active=True).count()
                stats['my_cgpa'] = float(student_profile.cgpa)
                
                # My attendance percentage
                my_attendance = AttendanceRecord.objects.filter(
                    student=student_profile
                ).aggregate(
                    total=Count('id'),
                    present=Count('id', filter=Q(status='PRESENT'))
                )
                
                if my_attendance['total'] > 0:
                    stats['my_attendance_percentage'] = round(
                        (my_attendance['present'] / my_attendance['total']) * 100, 2
                    )
                else:
                    stats['my_attendance_percentage'] = 0
                    
            except:
                pass
        
        # Notifications
        stats['unread_notifications'] = Notification.objects.filter(
            recipient=user,
            is_read=False
        ).count()
        
        # Automation (for admins)
        if user.role in ['ADMIN', 'SUPER_ADMIN']:
            stats['active_automation_rules'] = AutomationRule.objects.filter(
                is_active=True
            ).count()
            
            # Last 24 hours automation executions
            last_24h = timezone.now() - timedelta(hours=24)
            stats['automation_executions_24h'] = AutomationLog.objects.filter(
                triggered_at__gte=last_24h
            ).count()
        
        return Response(stats)


class DashboardChartsView(APIView):
    """Get dashboard chart data"""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        
        charts = {}
        
        # Enrollment trend (last 6 months)
        from django.db.models.functions import TruncMonth
        
        six_months_ago = timezone.now() - timedelta(days=180)
        enrollment_trend = Enrollment.objects.filter(
            enrolled_at__gte=six_months_ago
        ).annotate(
            month=TruncMonth('enrolled_at')
        ).values('month').annotate(
            count=Count('id')
        ).order_by('month')
        
        charts['enrollment_trend'] = list(enrollment_trend)
        
        # Attendance trend (last 30 days)
        thirty_days_ago = timezone.now().date() - timedelta(days=30)
        attendance_trend = AttendanceRecord.objects.filter(
            date__gte=thirty_days_ago
        ).values('date').annotate(
            present=Count('id', filter=Q(status='PRESENT')),
            absent=Count('id', filter=Q(status='ABSENT'))
        ).order_by('date')
        
        charts['attendance_trend'] = list(attendance_trend)
        
        # Students by department
        students_by_dept = StudentProfile.objects.values(
            'department__name'
        ).annotate(
            count=Count('id')
        ).order_by('-count')
        
        charts['students_by_department'] = list(students_by_dept)
        
        # Courses by semester
        courses_by_semester = Course.objects.filter(
            is_active=True
        ).values('semester').annotate(
            count=Count('id')
        )
        
        charts['courses_by_semester'] = list(courses_by_semester)
        
        # Complaints trend (last 30 days)
        complaints_trend = Complaint.objects.filter(
            created_at__gte=timezone.now() - timedelta(days=30)
        ).extra(
            select={'day': 'date(created_at)'}
        ).values('day').annotate(
            count=Count('id')
        ).order_by('day')
        
        charts['complaints_trend'] = list(complaints_trend)
        
        # Complaint status distribution
        complaint_status = Complaint.objects.values('status').annotate(
            count=Count('id')
        )
        
        charts['complaint_status_distribution'] = list(complaint_status)
        
        return Response(charts)


class RecentActivitiesView(APIView):
    """Get recent activities"""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        limit = int(request.query_params.get('limit', 10))
        
        activities = []
        
        # Recent enrollments
        recent_enrollments = Enrollment.objects.select_related(
            'student__user', 'course'
        ).order_by('-enrolled_at')[:limit]
        
        for enrollment in recent_enrollments:
            activities.append({
                'type': 'enrollment',
                'title': 'New Enrollment',
                'description': f"{enrollment.student.user.get_full_name()} enrolled in {enrollment.course.name}",
                'timestamp': enrollment.enrolled_at,
                'icon': 'school'
            })
        
        # Recent complaints
        if user.role in ['ADMIN', 'SUPER_ADMIN']:
            recent_complaints = Complaint.objects.select_related(
                'filed_by'
            ).order_by('-created_at')[:limit]
            
            for complaint in recent_complaints:
                activities.append({
                    'type': 'complaint',
                    'title': 'New Complaint',
                    'description': f"{complaint.filed_by.get_full_name()}: {complaint.title}",
                    'timestamp': complaint.created_at,
                    'icon': 'report',
                    'priority': complaint.priority
                })
        
        # Recent automation executions (for admins)
        if user.role in ['ADMIN', 'SUPER_ADMIN']:
            recent_automations = AutomationLog.objects.select_related(
                'rule'
            ).order_by('-triggered_at')[:limit]
            
            for log in recent_automations:
                activities.append({
                    'type': 'automation',
                    'title': 'Automation Executed',
                    'description': f"{log.rule.name} - {log.status}",
                    'timestamp': log.triggered_at,
                    'icon': 'psychology',
                    'status': log.status
                })
        
        # Sort all activities by timestamp
        activities.sort(key=lambda x: x['timestamp'], reverse=True)
        
        return Response(activities[:limit])