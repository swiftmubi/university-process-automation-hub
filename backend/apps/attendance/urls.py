from django.urls import path
from .views import *

urlpatterns = [
    path('records/', AttendanceRecordListCreateView.as_view(), name='attendance-list'),
    path('records/<int:pk>/', AttendanceRecordDetailView.as_view(), name='attendance-detail'),
    path('upload/', BulkAttendanceUploadView.as_view(), name='attendance-upload'),
    path('import-logs/', DataImportLogListView.as_view(), name='import-logs'),
]