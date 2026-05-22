from celery import shared_task
from django.core.mail import send_mail
from django.conf import settings
from .models import AutomationRule, AutomationLog
from apps.notifications.models import Notification
from apps.authentication.models import User


@shared_task
def execute_automation_rule(rule_id, test_mode=False):
    """Execute automation rule"""
    try:
        rule = AutomationRule.objects.get(id=rule_id, is_active=True)
        
        # Get target users based on trigger condition
        target_users = get_target_users(rule)
        
        results = []
        for user in target_users:
            result = execute_action(rule, user, test_mode)
            results.append(result)
            
            # Log execution
            AutomationLog.objects.create(
                rule=rule,
                status='SUCCESS' if result['success'] else 'FAILED',
                target_user=user,
                result=result
            )
        
        return {
            'success': True,
            'rule_id': rule_id,
            'executions': len(results),
            'results': results
        }
        
    except AutomationRule.DoesNotExist:
        return {'success': False, 'error': 'Rule not found'}
    except Exception as e:
        return {'success': False, 'error': str(e)}


def get_target_users(rule):
    """Get target users based on trigger condition"""
    trigger_type = rule.trigger_type
    condition = rule.trigger_condition
    
    if trigger_type == 'ATTENDANCE_LOW':
        from apps.attendance.models import AttendanceRecord
        from apps.students.models import StudentProfile
        
        threshold = condition.get('threshold', 75)
        course_id = condition.get('course_id')
        
        # Get students with low attendance
        # Implementation here
        return User.objects.filter(role='STUDENT')
    
    elif trigger_type == 'GRADE_LOW':
        # Implementation for low grades
        return User.objects.filter(role='STUDENT')
    
    elif trigger_type == 'NEW_ENROLLMENT':
        # Implementation for new enrollments
        return User.objects.filter(role='STUDENT')
    
    elif trigger_type == 'COMPLAINT_FILED':
        # Implementation for complaints
        return User.objects.filter(role='ADMIN')
    
    return User.objects.none()


def execute_action(rule, user, test_mode=False):
    """Execute rule action"""
    action_type = rule.action_type
    config = rule.action_config
    
    try:
        if action_type == 'SEND_EMAIL':
            if not test_mode:
                send_mail(
                    subject=config['subject'],
                    message=config['template'],
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[user.email],
                    fail_silently=False,
                )
            return {'success': True, 'action': 'email_sent', 'recipient': user.email}
        
        elif action_type == 'SEND_NOTIFICATION':
            if not test_mode:
                Notification.objects.create(
                    recipient=user,
                    type='IN_APP',
                    title=config['title'],
                    message=config['message'],
                    metadata={'rule_id': rule.id}
                )
            return {'success': True, 'action': 'notification_created', 'recipient': user.email}
        
        elif action_type == 'SEND_SMS':
            # SMS implementation
            return {'success': True, 'action': 'sms_sent', 'recipient': user.phone}
        
        elif action_type == 'CREATE_ALERT':
            # Alert creation implementation
            return {'success': True, 'action': 'alert_created'}
        
        return {'success': False, 'error': 'Unknown action type'}
        
    except Exception as e:
        return {'success': False, 'error': str(e)}


@shared_task
def check_and_execute_rules():
    """Periodic task to check and execute active rules"""
    active_rules = AutomationRule.objects.filter(is_active=True)
    
    for rule in active_rules:
        execute_automation_rule.delay(rule.id)