from django.db import models

class AutomationRule(models.Model):
    TRIGGER_CHOICES = [
        ('ATTENDANCE_LOW', 'Low Attendance'),
        ('GRADE_LOW', 'Low Grade'),
        ('DEADLINE_APPROACHING', 'Deadline Approaching'),
        ('NEW_ENROLLMENT', 'New Enrollment'),
        ('COMPLAINT_FILED', 'Complaint Filed'),
    ]
    
    ACTION_CHOICES = [
        ('SEND_EMAIL', 'Send Email'),
        ('SEND_SMS', 'Send SMS'),
        ('SEND_NOTIFICATION', 'Send Notification'),
        ('CREATE_ALERT', 'Create Alert'),
    ]
    
    name = models.CharField(max_length=200)
    description = models.TextField()
    trigger_type = models.CharField(max_length=30, choices=TRIGGER_CHOICES)
    trigger_condition = models.JSONField()
    action_type = models.CharField(max_length=30, choices=ACTION_CHOICES)
    action_config = models.JSONField()
    is_active = models.BooleanField(default=True)
    created_by = models.ForeignKey('authentication.User', on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'automation_rules'
        ordering = ['-created_at']

    def __str__(self):
        return self.name

class AutomationLog(models.Model):
    rule = models.ForeignKey(AutomationRule, on_delete=models.CASCADE, related_name='logs')
    triggered_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=[('SUCCESS', 'Success'), ('FAILED', 'Failed')])
    target_user = models.ForeignKey('authentication.User', on_delete=models.SET_NULL, null=True)
    result = models.JSONField()

    class Meta:
        db_table = 'automation_logs'
        ordering = ['-triggered_at']

    def __str__(self):
        return f"{self.rule.name} - {self.status}"