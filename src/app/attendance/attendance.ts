import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface AttendanceRecord {
  studentId: string;
  subject: string;
  date: string;
  status: string;
}

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './attendance.html',
  styleUrls: ['./attendance.css']
})
export class AttendanceComponent implements OnInit {
  attendanceForm: FormGroup;
  attendanceRecords: AttendanceRecord[] = [];
  filteredRecords: AttendanceRecord[] = [];
  subjects = ['Angular', 'C++', 'ASP.NET', 'C#', 'JavaScript', 'Python'];

  constructor(private fb: FormBuilder) {
    this.attendanceForm = this.fb.group({
      studentId: ['', [Validators.required, Validators.minLength(3)]],
      subject: ['', Validators.required],
      date: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadRecords();
    this.filteredRecords = [...this.attendanceRecords];
  }

  onSubmit() {
    if (this.attendanceForm.valid) {
      const record: AttendanceRecord = this.attendanceForm.value;
      this.attendanceRecords.push(record);
      this.saveRecords();
      this.attendanceForm.reset();
      this.filteredRecords = [...this.attendanceRecords];
    }
  }

  onFilterChange(event: any, type: string) {
    const value = event.target.value;
    if (!value) {
      this.filteredRecords = [...this.attendanceRecords];
      return;
    }

    this.filteredRecords = this.attendanceRecords.filter(record => 
      record[type as keyof AttendanceRecord] === value
    );
  }

  deleteRecord(record: AttendanceRecord) {
    this.attendanceRecords = this.attendanceRecords.filter(r => 
      !(r.studentId === record.studentId && r.date === record.date && r.subject === record.subject)
    );
    this.saveRecords();
    this.filteredRecords = [...this.attendanceRecords];
  }

  getSummary() {
    return {
      present: this.attendanceRecords.filter(r => r.status === 'Present').length,
      absent: this.attendanceRecords.filter(r => r.status === 'Absent').length
    };
  }

  private saveRecords() {
    localStorage.setItem('attendanceRecords', JSON.stringify(this.attendanceRecords));
  }

  private loadRecords() {
    const saved = localStorage.getItem('attendanceRecords');
    if (saved) {
      this.attendanceRecords = JSON.parse(saved);
    }
  }
}