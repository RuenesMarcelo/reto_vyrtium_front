// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { User } from '../models/User';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSubject = new BehaviorSubject<User | null>(null);
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(id: string, password: string) {
    return this.http.post<User>('http://localhost:3200/api/login', { id, password })
      .pipe(tap(user => {
        this.userSubject.next(user);
        localStorage.setItem('token', user.token);
      }));
  }

  logout() {
    this.userSubject.next(null);
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getCurrentUser(): User | null {
    return this.userSubject.value;
  }

  hasRole(roles: string[]): boolean {
    const user = this.getCurrentUser();
    return user ? roles.includes(user.role) : false;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}