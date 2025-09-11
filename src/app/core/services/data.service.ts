import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface HobbyClass {
  id: string;
  name: string;
  image: string;
  enrolledCount: number;
  description: string;
  mentorId?: string;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  rating: number;
  enrolledCount: number;
  classesCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = environment.apiUrl; // Use environment configuration

  constructor(private http: HttpClient) {}

  // Classes
  getClasses(filter?: string): Observable<HobbyClass[]> {
    const url = filter ? `${this.apiUrl}/classes?filter=${filter}` : `${this.apiUrl}/classes`;
    return this.http.get<HobbyClass[]>(url);
  }

  getClass(id: string): Observable<HobbyClass> {
    return this.http.get<HobbyClass>(`${this.apiUrl}/classes/${id}`);
  }

  // Mentors
  getMentors(): Observable<Mentor[]> {
    return this.http.get<Mentor[]>(`${this.apiUrl}/mentors`);
  }

  getMentor(id: string): Observable<Mentor> {
    return this.http.get<Mentor>(`${this.apiUrl}/mentors/${id}`);
  }

  // Booking
  bookSession(mentorId: string, classId: string, dateTime: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/sessions/book`, {
      mentorId,
      classId,
      dateTime
    });
  }

  // User Management (Admin only)
  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/users`);
  }

  createUser(userData: { name: string; email: string; password: string; role: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/admin/users`, userData);
  }

  updateUser(userId: string, userData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/admin/users/${userId}`, userData);
  }

  deleteUser(userId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/admin/users/${userId}`);
  }
}
