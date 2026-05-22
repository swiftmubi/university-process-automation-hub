# from django.contrib import admin
# from django.urls import path, include
# from django.conf import settings
# from django.conf.urls.static import static
# from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

# urlpatterns = [
#     path('admin/', admin.site.urls),
    
#     # API Documentation
#     path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
#     path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    
#     # API Endpoints
#     path('api/auth/', include('apps.authentication.urls')),
#     path('api/students/', include('apps.students.urls')),
#     path('api/attendance/', include('apps.attendance.urls')),
#     path('api/automation/', include('apps.automation.urls')),
#     path('api/complaints/', include('apps.complaints.urls')),
#     path('api/notifications/', include('apps.notifications.urls')),
#     path('api/dashboard/', include('apps.dashboard.urls')),
# ]

# if settings.DEBUG:
#     urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
#     urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

# # Admin Site Customization
# admin.site.site_header = "University Automation Hub Admin"
# admin.site.site_title = "UAH Admin Portal"
# admin.site.index_title = "Welcome to University Automation Hub"



from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import HttpResponse
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

# ✅ HOME PAGE (FIX for 404 error)
def home(request):
    return HttpResponse("University Automation Hub API is running 🚀")

urlpatterns = [
    path('', home),  # 👈 FIXED: root URL added

    path('admin/', admin.site.urls),

    # API Documentation
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),

    # API Endpoints
    path('api/auth/', include('apps.authentication.urls')),
    path('api/students/', include('apps.students.urls')),
    path('api/attendance/', include('apps.attendance.urls')),
    path('api/automation/', include('apps.automation.urls')),
    path('api/complaints/', include('apps.complaints.urls')),
    path('api/notifications/', include('apps.notifications.urls')),
    path('api/dashboard/', include('apps.dashboard.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

# Admin Site Customization
admin.site.site_header = "University Automation Hub Admin"
admin.site.site_title = "UAH Admin Portal"
admin.site.index_title = "Welcome to University Automation Hub"