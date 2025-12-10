import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CreatureService } from '../../services/creature.service';
import { AuthService } from '../../services/auth.service';
import { Creature } from '../../models/creature.model';

@Component({
  selector: 'app-creatures-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './creatures-list.component.html',
  styleUrl: './creatures-list.component.scss'
})
export class CreaturesListComponent implements OnInit {
  creatures: Creature[] = [];
  loading: boolean = true;
  errorMessage: string = '';

  constructor(
    private creatureService: CreatureService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCreatures();
  }

  // Lények betöltése
  loadCreatures(): void {
    this.loading = true;
    this.creatureService.getCreatures().subscribe({
      next: (data) => {
        this.creatures = data;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Hiba történt a lények betöltésekor!';
        this.loading = false;
        console.error('Error loading creatures:', error);
      }
    });
  }

  // Lény törlése
  deleteCreature(id: number): void {
    if (confirm('Biztosan törölni szeretnéd ezt a lényt?')) {
      this.creatureService.deleteCreature(id).subscribe({
        next: () => {
          // Frissítjük a listát
          this.creatures = this.creatures.filter(c => c.id !== id);
        },
        error: (error) => {
          alert('Hiba történt a törlés során!');
          console.error('Error deleting creature:', error);
        }
      });
    }
  }

  // Kijelentkezés
  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Logout error:', error);
        // Akkor is navigáljunk, ha hiba van
        this.router.navigate(['/login']);
      }
    });
  }
}
