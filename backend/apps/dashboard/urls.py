from django.urls import path
from .views import (
    DashboardStatsView,
    DashboardChartsView,
    RecentActivitiesView,
)

urlpatterns = [
    path('stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    path('charts/', DashboardChartsView.as_view(), name='dashboard-charts'),
    path('activities/', RecentActivitiesView.as_view(), name='recent-activities'),
]