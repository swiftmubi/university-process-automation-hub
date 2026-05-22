from celery import shared_task
from django.core.mail import send_mail
from django.conf import settings
from django.utils import timezone
from datetime import timedelta


@shared_task
def send_daily_reports():
    """Send daily reports to admins"""
    from apps.authentication.models import User
    from apps.students.models import StudentProfile
    from apps.attendance.models import AttendanceRecord
    from apps.complaints.models import Complaint
    
    admins = User.objects.filter(role__in=['ADMIN', 'SUPER_ADMIN'])
    
    # Calculate statistics
    today = timezone.now().date()
    
    total_students = StudentProfile.objects.count()
    attendance_today = AttendanceRecord.objects.filter(date=today).count()
    pending_complaints = Complaint.objects.filter(status='PENDING').count()
    
    message = f"""
    Daily Report - {today}
    
    Total Students: {total_students}
    Attendance Marked Today: {attendance_today}
    Pending Complaints: {pending_complaints}
    
    This is an automated report from University Automation Hub.
    """
    
    for admin in admins:
        send_mail(
            subject=f'Daily Report - {today}',
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[admin.email],
            fail_silently=True,
        )
    
    return f"Daily reports sent to {admins.count()} admins"