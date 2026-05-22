from django.urls import path
from .views import (
    NotificationListView,
    NotificationDetailView,
    NotificationMarkReadView,
    NotificationMarkAllReadView,
    NotificationDeleteView,
    NotificationCreateView,
    BulkNotificationCreateView,
    NotificationStatsView,
)

urlpatterns = [
    path('', NotificationListView.as_view(), name='notification-list'),
    path('<int:pk>/', NotificationDetailView.as_view(), name='notification-detail'),
    path('<int:pk>/read/', NotificationMarkReadView.as_view(), name='notification-mark-read'),
    path('mark-all-read/', NotificationMarkAllReadView.as_view(), name='notification-mark-all-read'),
    path('<int:pk>/delete/', NotificationDeleteView.as_view(), name='notification-delete'),
    path('create/', NotificationCreateView.as_view(), name='notification-create'),
    path('bulk-create/', BulkNotificationCreateView.as_view(), name='notification-bulk-create'),
    path('stats/', NotificationStatsView.as_view(), name='notification-stats'),
]