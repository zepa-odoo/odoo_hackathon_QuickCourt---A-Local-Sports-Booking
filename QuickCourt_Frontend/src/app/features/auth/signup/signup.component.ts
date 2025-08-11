import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Role } from '../../../models/user.model';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  signupForm: FormGroup;
  isLoading = false;
  roles = [
    { name: 'I am a player', value: Role.User },
    { name: 'I am a facility owner', value: Role.FacilityOwner }
  ];
  avatars = [
    'https://api.dicebear.com/8.x/avataaars/svg?seed=Pepper',
    'https://api.dicebear.com/8.x/avataaars/svg?seed=Misty',
    'https://api.dicebear.com/8.x/avataaars/svg?seed=Coco',
    'https://api.dicebear.com/8.x/avataaars/svg?seed=Midnight',
    'https://api.dicebear.com/8.x/avataaars/svg?seed=Leo'
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {
    const e164Pattern = /^\+[1-9]\d{1,14}$/;

    this.signupForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phoneNumber: ['', [Validators.required, Validators.pattern(e164Pattern)]],
      email: ['', [Validators.required, Validators.email]],
      role: [Role.User, Validators.required],
      avatarUrl: [this.avatars[0], Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {}

  selectAvatar(avatarUrl: string): void {
    this.signupForm.patchValue({ avatarUrl: avatarUrl });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

  onSubmit(): void {
    if (this.signupForm.invalid) {
      if(this.signupForm.get('phoneNumber')?.errors?.['pattern']){
        this.notificationService.showWarning('Please enter a valid phone number in E.164 format (e.g., +919876543210).');
      } else {
        this.notificationService.showWarning('Please fill in all fields correctly.');
      }
      return;
    }

    this.isLoading = true;
    const { confirmPassword, ...signupData } = this.signupForm.value;

    this.authService.signup(signupData).subscribe({
      next: () => {
        this.router.navigate(['/auth/verify-email']);
        this.notificationService.showSuccess('Signup successful! Please verify your email.');
      },
      error: (err: any) => {
        this.isLoading = false;
        this.notificationService.showError('An account with this email already exists.');
        console.error(err);
      }
    });
  }
}