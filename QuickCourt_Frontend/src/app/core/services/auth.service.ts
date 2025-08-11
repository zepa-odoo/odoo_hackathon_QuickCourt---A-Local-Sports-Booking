import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiService } from './api.service';
import { AuthResponse } from '../../models/auth.model';
import { User, Role } from '../../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  constructor(private apiService: ApiService, private router: Router) {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    this.currentUserSubject = new BehaviorSubject<User | null>(user);
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get isAuthenticated(): boolean {
    return !!this.currentUserSubject.value;
  }

  login(credentials: { email: string, password: string }): Observable<User> {
    return this.apiService.post('/auth/login/', credentials)
      .pipe(map((response: AuthResponse) => {
        this.setAuth(response);
        return response.user;
      }));
  }

  signup(userData: any): Observable<User> {
    return this.apiService.post('/auth/signup/', userData)
      .pipe(map((response: AuthResponse) => {
        this.setAuth(response);
        return response.user;
      }));
  }

  private setAuth(response: AuthResponse) {
    localStorage.setItem('accessToken', response.accessToken);
    localStorage.setItem('currentUser', JSON.stringify(response.user));
    this.currentUserSubject.next(response.user);
  }

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.router.navigate(['/']);
  }
}