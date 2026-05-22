from django.urls import path
from .views import (
    ComplaintListCreateView,
    ComplaintDetailView,
    ComplaintAssignView,
    ComplaintStatsView,
    MyComplaintsView,
)

urlpatterns = [
    path('', ComplaintListCreateView.as_view(), name='complaint-list'),
    path('<int:pk>/', ComplaintDetailView.as_view(), name='complaint-detail'),
    path('<int:pk>/assign/', ComplaintAssignView.as_view(), name='complaint-assign'),
    path('stats/', ComplaintStatsView.as_view(), name='complaint-stats'),
    path('my-complaints/', MyComplaintsView.as_view(), name='my-complaints'),
]