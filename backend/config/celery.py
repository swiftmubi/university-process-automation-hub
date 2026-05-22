import os
from celery import Celery
from celery.schedules import crontab

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')

app = Celery('university_automation_hub')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks()


# Periodic Tasks
app.conf.beat_schedule = {
    'check-automation-rules-every-hour': {
        'task': 'apps.automation.tasks.check_and_execute_rules',
        'schedule': crontab(minute=0),  # Every hour
    },
    'send-daily-reports': {
        'task': 'apps.dashboard.tasks.send_daily_reports',
        'schedule': crontab(hour=8, minute=0),  # Daily at 8 AM
    },
}

app.conf.timezone = 'Asia/Karachi'