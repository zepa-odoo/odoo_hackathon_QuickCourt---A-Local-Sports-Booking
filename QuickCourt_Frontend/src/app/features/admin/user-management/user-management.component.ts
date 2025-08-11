import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit {
  users: any[] = [];
  isLoading = true;

  constructor(
    private apiService: ApiService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.apiService.get('/admin/users/').subscribe({
      next: (data) => {
        this.users = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.users = [
          { id: 1, name: 'Rohan Sharma', email: 'rohan@example.com', role: 'USER', status: 'Active' },
          { id: 2, name: 'Vikram Singh', email: 'vikram@example.com', role: 'FACILITY_OWNER', status: 'Active' },
          { id: 3, name: 'Aditi Rao', email: 'aditi@example.com', role: 'FACILITY_OWNER', status: 'Pending Approval' },
          { id: 4, name: 'Priya Mehta', email: 'priya@example.com', role: 'USER', status: 'Banned' }
        ];
      }
    });
  }

  toggleUserBan(userId: number, isBanned: boolean): void {
    const action = isBanned ? 'unban' : 'ban';
    this.apiService.post(`/admin/users/${userId}/${action}/`, {}).subscribe({
      next: () => {
        const user = this.users.find(u => u.id === userId);
        if (user) {
          user.status = isBanned ? 'Active' : 'Banned';
        }
        this.notificationService.showSuccess(`User has been successfully ${action}ned.`);
      },
      error: (err) => {
        this.notificationService.showError(`Failed to ${action} the user.`);
        console.error(err);
      }
    });
  }
}