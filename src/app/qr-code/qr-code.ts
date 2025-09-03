import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-qrcode',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './qr-code.html',
  styleUrls: ['./qr-code.css']
})
export class QrcodeComponent implements OnInit {
  // QR Code Data
  qrData: string = '';
  sessionUrl: string = '';
  sessionId: string = '';
  
  // Session Management
  selectedClass: string = '';
  sessionDuration: number = 15;
  expirationTime: Date = new Date();
  
  // Statistics
  attendanceCount: number = 0;
  totalStudents: number = 35;
  attendancePercentage: number = 0;

  ngOnInit() {
    this.generateNewQR();
    this.startSessionTimer();
  }

  generateNewQR() {
    // Generate unique session ID
    const timestamp = new Date().getTime();
    this.sessionId = `sess_${timestamp}`;
    
    // Create session data
    const sessionData = {
      sessionId: this.sessionId,
      class: this.selectedClass,
      expires: new Date(Date.now() + this.sessionDuration * 60000).toISOString()
    };
    
    this.qrData = JSON.stringify(sessionData);
    this.sessionUrl = `${window.location.origin}/attendance/${this.sessionId}`;
    
    // Set expiration time
    this.expirationTime = new Date(Date.now() + this.sessionDuration * 60000);
    
    // Reset attendance count for new session
    this.attendanceCount = 0;
    this.calculateAttendancePercentage();
  }

  onClassChange(event: any) {
    this.selectedClass = event.target.value;
    if (this.selectedClass) {
      this.generateNewQR();
    }
  }

  onDurationChange(event: any) {
    this.sessionDuration = parseInt(event.target.value);
    this.generateNewQR();
  }

  copyToClipboard(inputElement: HTMLInputElement) {
    inputElement.select();
    navigator.clipboard.writeText(inputElement.value).then(() => {
      // Show success feedback
      const originalText = inputElement.nextElementSibling?.querySelector('i')?.parentElement?.textContent;
      if (inputElement.nextElementSibling) {
        inputElement.nextElementSibling.innerHTML = '<i class="fas fa-check"></i> Copied!';
        setTimeout(() => {
          if (inputElement.nextElementSibling) {
            inputElement.nextElementSibling.innerHTML = '<i class="fas fa-copy me-1"></i> Copy';
          }
        }, 2000);
      }
    });
  }

  downloadQRCode() {
    // This would typically involve capturing the QR code canvas
    // For now, we'll provide a basic implementation
    const link = document.createElement('a');
    link.href = this.sessionUrl;
    link.download = `attendance-qr-${this.sessionId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  endSession() {
    if (confirm('Are you sure you want to end this session? Attendance will no longer be accepted.')) {
      this.qrData = '';
      this.sessionUrl = '';
      this.sessionId = '';
      this.attendanceCount = 0;
      this.calculateAttendancePercentage();
    }
  }

  startSessionTimer() {
    // Simulate attendance updates (in real app, this would come from backend)
    setInterval(() => {
      if (this.sessionId && this.attendanceCount < this.totalStudents) {
        this.attendanceCount += Math.floor(Math.random() * 3);
        this.calculateAttendancePercentage();
      }
    }, 5000);
  }

  calculateAttendancePercentage() {
    this.attendancePercentage = Math.round((this.attendanceCount / this.totalStudents) * 100);
  }

  getTimeRemaining(): string {
    const now = new Date();
    const diff = this.expirationTime.getTime() - now.getTime();
    
    if (diff <= 0) return 'Expired';
    
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    
    return `${minutes}m ${seconds}s`;
  }
}