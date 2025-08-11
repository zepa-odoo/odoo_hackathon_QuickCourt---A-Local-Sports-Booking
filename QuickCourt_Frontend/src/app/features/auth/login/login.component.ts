import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Role } from '../../../models/user.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  isLoading = false;
  returnUrl: string;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  ngOnInit(): void { }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.notificationService.showWarning('Please fill in all fields correctly.');
      return;
    }

    this.isLoading = true;
    const { email, password } = this.loginForm.value;

    // **** START: ADMIN LOGIN MOCK ****
    if (email === 'admin@quickcourt.com' && password === 'admin123') {
      const adminUser = {
        id: 'admin01',
        email: 'admin@quickcourt.com',
        firstName: 'Admin',
        lastName: 'User',
        phoneNumber: '+910000000000',
        role: Role.Admin
      };
      
      // Manually set auth state using a mock response structure
      this.authService['setAuth']({
        accessToken: 'mock-admin-token',
        user: adminUser
      });

      this.notificationService.showSuccess('Admin login successful!');
      this.router.navigate(['/admin/dashboard']); // Redirect to admin dashboard
      this.isLoading = false;
      return; // Stop execution here
    }
    // **** END: ADMIN LOGIN MOCK ****


    // Regular user login
    this.authService.login({ email, password }).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate([this.returnUrl]);
        this.notificationService.showSuccess('Login successful!');
      },
      error: (err) => {
        this.isLoading = false;
        this.notificationService.showError('Invalid credentials. Please try again.');
        console.error(err);
      }
    });
  }
}