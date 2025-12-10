import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Backend API URL - ezt állítsd be a Laravel backend címére!
  private apiUrl = 'http://localhost:8000/api';
  
  // Bejelentkezett felhasználó tárolása
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    // Ellenőrizzük, van-e mentett token
    this.checkToken();
  }

  // Bejelentkezés
  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { email, password })
      .pipe(
        tap(response => {
          // Token mentése localStorage-ba
          if (response.token) {
            localStorage.setItem('token', response.token);
            if (response.user) {
              this.currentUserSubject.next(response.user);
            }
          }
        })
      );
  }

  // Kijelentkezés
  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {})
      .pipe(
        tap(() => {
          localStorage.removeItem('token');
          this.currentUserSubject.next(null);
        })
      );
  }

  // Token lekérése
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Van-e bejelentkezve a felhasználó?
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // Token ellenőrzése induláskor
  private checkToken(): void {
    const token = this.getToken();
    if (token) {
      // Itt lehetne lekérni a user adatokat is a szerverről
      // Egyszerűsített verzióban csak jelezzük, hogy be van jelentkezve
      this.currentUserSubject.next({ id: 0, name: 'User', email: '' });
    }
  }
}
