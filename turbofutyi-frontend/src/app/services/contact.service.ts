import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContactMessage } from '../models/creature.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  // Backend API URL
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) { }

  // Kapcsolati üzenet küldése
  sendMessage(message: ContactMessage): Observable<any> {
    return this.http.post(`${this.apiUrl}/contact`, message);
  }
}
