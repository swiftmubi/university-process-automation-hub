from django.urls import path
from .views import *

urlpatterns = [
    path('departments/', DepartmentListCreateView.as_view(), name='department-list'),
    path('departments/<int:pk>/', DepartmentDetailView.as_view(), name='department-detail'),
    
    path('courses/', CourseListCreateView.as_view(), name='course-list'),
    path('courses/<int:pk>/', CourseDetailView.as_view(), name='course-detail'),
    
    path('profiles/', StudentProfileListCreateView.as_view(), name='student-profile-list'),
    path('profiles/<int:pk>/', StudentProfileDetailView.as_view(), name='student-profile-detail'),
    
    path('enrollments/', EnrollmentListCreateView.as_view(), name='enrollment-list'),
    path('enrollments/<int:pk>/', EnrollmentDetailView.as_view(), name='enrollment-detail'),
]