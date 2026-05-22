from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django_filters.rest_framework import DjangoFilterBackend
from .models import AttendanceRecord, DataImportLog
from .serializers import AttendanceRecordSerializer, DataImportLogSerializer
from .utils import process_attendance_import

class AttendanceRecordListCreateView(generics.ListCreateAPIView):
    queryset = AttendanceRecord.objects.all()
    serializer_class = AttendanceRecordSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['course', 'student', 'date', 'status']

class AttendanceRecordDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = AttendanceRecord.objects.all()
    serializer_class = AttendanceRecordSerializer

class BulkAttendanceUploadView(APIView):
    def post(self, request):
        file = request.FILES.get('file')
        import_type = request.data.get('import_type', 'attendance')
        
        if not file:
            return Response({'error': 'No file provided'}, status=status.HTTP_400_BAD_REQUEST)
        
        import_log = DataImportLog.objects.create(
            file_name=file.name,
            file_path=file,
            import_type=import_type,
            imported_by=request.user
        )
        
        # Process async with Celery in production
        process_attendance_import(import_log.id)
        
        return Response(DataImportLogSerializer(import_log).data, status=status.HTTP_201_CREATED)

class DataImportLogListView(generics.ListAPIView):
    queryset = DataImportLog.objects.all()
    serializer_class = DataImportLogSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['status', 'import_type']