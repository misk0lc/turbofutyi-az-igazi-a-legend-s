import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CreatureService } from '../../services/creature.service';
import { Creature } from '../../models/creature.model';

@Component({
  selector: 'app-creature-detail',
  imports: [CommonModule, RouterModule],
  templateUrl: './creature-detail.component.html',
  styleUrl: './creature-detail.component.scss'
})
export class CreatureDetailComponent implements OnInit {
  creature: Creature | null = null;
  loading: boolean = true;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private creatureService: CreatureService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadCreature(+id);
    }
  }

  loadCreature(id: number): void {
    this.loading = true;
    this.creatureService.getCreature(id).subscribe({
      next: (data) => {
        this.creature = data;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Nem található a lény!';
        this.loading = false;
        console.error('Error loading creature:', error);
      }
    });
  }

  deleteCreature(): void {
    if (!this.creature) return;
    
    if (confirm('Biztosan törölni szeretnéd ezt a lényt?')) {
      this.creatureService.deleteCreature(this.creature.id).subscribe({
        next: () => {
          this.router.navigate(['/creatures']);
        },
        error: (error) => {
          alert('Hiba történt a törlés során!');
          console.error('Error deleting creature:', error);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/creatures']);
  }
}
