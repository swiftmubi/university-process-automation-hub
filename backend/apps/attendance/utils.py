import pandas as pd
from datetime import datetime
from .models import AttendanceRecord, DataImportLog
from apps.students.models import StudentProfile, Course

def process_attendance_import(import_log_id):
    try:
        import_log = DataImportLog.objects.get(id=import_log_id)
        import_log.status = 'PROCESSING'
        import_log.save()
        
        df = pd.read_excel(import_log.file_path.path)
        total = len(df)
        successful = 0
        failed = 0
        errors = []
        
        for index, row in df.iterrows():
            try:
                student = StudentProfile.objects.get(registration_number=row['registration_number'])
                course = Course.objects.get(code=row['course_code'])
                
                AttendanceRecord.objects.update_or_create(
                    student=student,
                    course=course,
                    date=pd.to_datetime(row['date']).date(),
                    defaults={
                        'status': row['status'],
                        'remarks': row.get('remarks', ''),
                        'marked_by': import_log.imported_by
                    }
                )
                successful += 1
            except Exception as e:
                failed += 1
                errors.append(f"Row {index + 2}: {str(e)}")
        
        import_log.total_records = total
        import_log.successful_records = successful
        import_log.failed_records = failed
        import_log.error_log = '\n'.join(errors)
        import_log.status = 'COMPLETED'
        import_log.completed_at = datetime.now()
        import_log.save()
        
    except Exception as e:
        import_log.status = 'FAILED'
        import_log.error_log = str(e)
        import_log.save()