import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationService } from '../../../core/services/notification.service';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-verify-email',
  templateUrl: './verify-email.component.html',
  styleUrls: ['./verify-email.component.css']
})
export class VerifyEmailComponent implements OnInit {
  verifyForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private router: Router
  ) {
    this.verifyForm = this.fb.group({
      otp: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
    });
  }

  ngOnInit(): void { }

  onSubmit(): void {
    if (this.verifyForm.invalid) {
      this.notificationService.showWarning('Please enter a valid 6-digit OTP.');
      return;
    }

    this.isLoading = true;
    const { otp } = this.verifyForm.value;

    this.apiService.post('/auth/verify-otp/', { otp }).subscribe({
      next: () => {
        this.isLoading = false;
        this.notificationService.showSuccess('Email verified successfully! Please log in.');
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.isLoading = false;
        this.notificationService.showError('Invalid OTP. Please try again.');
        console.error(err);
      }
    });
  }

  resendOtp(): void {
    this.notificationService.showInfo('A new OTP has been sent to your email.');
    this.apiService.post('/auth/resend-otp/', {}).subscribe();
  }
}