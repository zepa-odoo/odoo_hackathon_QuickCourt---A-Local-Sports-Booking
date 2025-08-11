import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { AuthResponse } from '../../models/auth.model';
import { User, Role } from '../../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  constructor(private router: Router) {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    this.currentUserSubject = new BehaviorSubject<User | null>(user);
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get isAuthenticated(): boolean {
    return !!this.currentUserSubject.value;
  }

  public get userRole(): Role | undefined {
    const user = this.currentUserSubject.value;
    return user?.role;
  }

  signup(userData: any): Observable<AuthResponse> {
    const usersDB = JSON.parse(localStorage.getItem('usersDB') || '[]');
    const emailExists = usersDB.some((user: User) => user.email === userData.email);

    if (emailExists) {
      return throwError(() => new Error('An account with this email already exists.'));
    }

    const newUser: User = {
      id: `user_${new Date().getTime()}`,
      ...userData
    };

    usersDB.push(newUser);
    localStorage.setItem('usersDB', JSON.stringify(usersDB));

    const mockResponse: AuthResponse = {
      accessToken: `mock-token-${newUser.id}`,
      user: newUser
    };

    return of(mockResponse).pipe(delay(500));
  }

  login(credentials: { email: string; password: string }): Observable<AuthResponse> {
    const usersDB = JSON.parse(localStorage.getItem('usersDB') || '[]');
    const foundUser = usersDB.find((user: User) => user.email === credentials.email);

    if (foundUser) {
      const mockResponse: AuthResponse = {
        accessToken: `mock-token-${foundUser.id}`,
        user: foundUser
      };
      this.setAuth(mockResponse);
      return of(mockResponse).pipe(delay(500));
    }

    return throwError(() => new Error('Invalid credentials.'));
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('accessToken');
    this.currentUserSubject.next(null);
    this.router.navigate(['/']);
  }

  setAuth(response: AuthResponse): void {
    localStorage.setItem('accessToken', response.accessToken);
    localStorage.setItem('currentUser', JSON.stringify(response.user));
    this.currentUserSubject.next(response.user);
  }
}