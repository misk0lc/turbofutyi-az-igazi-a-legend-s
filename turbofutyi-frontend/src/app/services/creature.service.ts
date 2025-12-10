import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Creature, Category, Ability, GalleryImage } from '../models/creature.model';

@Injectable({
  providedIn: 'root'
})
export class CreatureService {
  // Backend API URL - ezt állítsd be a Laravel backend címére!
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) { }

  // === LÉNYEK (CREATURES) ===
  
  // Összes lény lekérése
  getCreatures(): Observable<Creature[]> {
    return this.http.get<Creature[]>(`${this.apiUrl}/creatures`);
  }

  // Egy lény lekérése ID alapján
  getCreature(id: number): Observable<Creature> {
    return this.http.get<Creature>(`${this.apiUrl}/creatures/${id}`);
  }

  // Új lény létrehozása
  createCreature(creature: Partial<Creature>): Observable<Creature> {
    return this.http.post<Creature>(`${this.apiUrl}/creatures`, creature);
  }

  // Lény módosítása
  updateCreature(id: number, creature: Partial<Creature>): Observable<Creature> {
    return this.http.put<Creature>(`${this.apiUrl}/creatures/${id}`, creature);
  }

  // Lény törlése
  deleteCreature(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/creatures/${id}`);
  }

  // === KATEGÓRIÁK ===
  
  // Összes kategória lekérése
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  // === KÉPESSÉGEK ===
  
  // Összes képesség lekérése
  getAbilities(): Observable<Ability[]> {
    return this.http.get<Ability[]>(`${this.apiUrl}/abilities`);
  }

  // Képesség hozzáadása lényhez
  addAbilityToCreature(creatureId: number, abilityId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/creatures/${creatureId}/abilities`, { ability_id: abilityId });
  }

  // Képesség eltávolítása lénytől
  removeAbilityFromCreature(creatureId: number, abilityId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/creatures/${creatureId}/abilities/${abilityId}`);
  }

  // === GALÉRIA ===
  
  // Lény galériájának lekérése
  getGallery(creatureId: number): Observable<GalleryImage[]> {
    return this.http.get<GalleryImage[]>(`${this.apiUrl}/creatures/${creatureId}/gallery`);
  }

  // Kép feltöltése galériába
  uploadImage(creatureId: number, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.post(`${this.apiUrl}/creatures/${creatureId}/gallery`, formData);
  }
}
