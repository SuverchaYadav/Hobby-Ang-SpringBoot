import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'MENTOR' | 'ADMIN';
}

export interface AuthResponse {
  user: User;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl; // Use environment configuration
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    // Check for existing token on service initialization
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      this.currentUserSubject.next(JSON.parse(userData));
    }
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  get isAuthenticated(): boolean {
    return !!this.currentUser;
  }

  get userRole(): 'USER' | 'MENTOR' | 'ADMIN' | null {
    return this.currentUser?.role || null;
  }

  login(email: string, password: string): Observable<AuthResponse> {
    // Mock login credentials for testing different roles
    
    // Admin user
    if (email === 'admin@hobby.com' && password === 'admin123') {
      const adminUser: User = {
        id: 'admin-1',
        name: 'Admin User',
        email: email,
        role: 'ADMIN'
      };
      const mockResponse: AuthResponse = {
        user: adminUser,
        token: 'mock-admin-jwt-token'
      };
      
      this.setAuth(mockResponse);
      return new Observable(observer => {
        observer.next(mockResponse);
        observer.complete();
      });
    }

    // Regular user (student)
    if (email === 'user@hobby.com' && password === 'user123') {
      const regularUser: User = {
        id: 'user-1',
        name: 'John Student',
        email: email,
        role: 'USER'
      };
      const mockResponse: AuthResponse = {
        user: regularUser,
        token: 'mock-user-jwt-token'
      };
      
      this.setAuth(mockResponse);
      return new Observable(observer => {
        observer.next(mockResponse);
        observer.complete();
      });
    }

    // Mentor user
    if (email === 'mentor@hobby.com' && password === 'mentor123') {
      const mentorUser: User = {
        id: 'mentor-1',
        name: 'Jane Mentor',
        email: email,
        role: 'MENTOR'
      };
      const mockResponse: AuthResponse = {
        user: mentorUser,
        token: 'mock-mentor-jwt-token'
      };
      
      this.setAuth(mockResponse);
      return new Observable(observer => {
        observer.next(mockResponse);
        observer.complete();
      });
    }

    // If none of the dummy credentials match, try real backend
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, { email, password })
      .pipe(
        tap(response => this.setAuth(response))
      );
  }

  register(name: string, email: string, password: string, role: 'USER' | 'MENTOR'): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/register`, { name, email, password, role })
      .pipe(
        tap(response => this.setAuth(response))
      );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']); // Navigate to login page after logout
  }

  private setAuth(authResponse: AuthResponse): void {
    localStorage.setItem('token', authResponse.token);
    localStorage.setItem('user', JSON.stringify(authResponse.user));
    this.currentUserSubject.next(authResponse.user);
  }
}
