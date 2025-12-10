import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CreatureService } from '../../services/creature.service';
import { Category, Ability, Creature } from '../../models/creature.model';

@Component({
  selector: 'app-creature-edit',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './creature-edit.component.html',
  styleUrl: './creature-edit.component.scss'
})
export class CreatureEditComponent implements OnInit {
  creatureForm: FormGroup;
  categories: Category[] = [];
  abilities: Ability[] = [];
  selectedAbilities: number[] = [];
  creatureId: number = 0;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private creatureService: CreatureService,
    private router: Router
  ) {
    this.creatureForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      category_id: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.creatureId = +id;
      this.loadCategories();
      this.loadAbilities();
      this.loadCreature();
    }
  }

  loadCreature(): void {
    this.loading = true;
    this.creatureService.getCreature(this.creatureId).subscribe({
      next: (creature) => {
        // Form kitöltése a lény adataival
        this.creatureForm.patchValue({
          name: creature.name,
          description: creature.description,
          category_id: creature.category_id
        });
        
        // Képességek beállítása
        if (creature.abilities) {
          this.selectedAbilities = creature.abilities.map(a => a.id);
        }
        
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Hiba történt a lény betöltésekor!';
        this.loading = false;
        console.error('Error loading creature:', error);
      }
    });
  }

  loadCategories(): void {
    this.creatureService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  loadAbilities(): void {
    this.creatureService.getAbilities().subscribe({
      next: (data) => {
        this.abilities = data;
      },
      error: (error) => {
        console.error('Error loading abilities:', error);
      }
    });
  }

  toggleAbility(abilityId: number): void {
    const index = this.selectedAbilities.indexOf(abilityId);
    if (index > -1) {
      this.selectedAbilities.splice(index, 1);
    } else {
      this.selectedAbilities.push(abilityId);
    }
  }

  isAbilitySelected(abilityId: number): boolean {
    return this.selectedAbilities.includes(abilityId);
  }

  onSubmit(): void {
    if (this.creatureForm.invalid) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const creatureData = {
      ...this.creatureForm.value,
      abilities: this.selectedAbilities
    };

    this.creatureService.updateCreature(this.creatureId, creatureData).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/creatures', this.creatureId]);
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Hiba történt a lény módosítása során!';
        console.error('Error updating creature:', error);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/creatures', this.creatureId]);
  }
}
