import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CreatureService } from '../../services/creature.service';
import { Category, Ability } from '../../models/creature.model';

@Component({
  selector: 'app-creature-create',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './creature-create.component.html',
  styleUrl: './creature-create.component.scss'
})
export class CreatureCreateComponent implements OnInit {
  creatureForm: FormGroup;
  categories: Category[] = [];
  abilities: Ability[] = [];
  selectedAbilities: number[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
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
    this.loadCategories();
    this.loadAbilities();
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

  // Képesség ki/bejelölése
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

    this.creatureService.createCreature(creatureData).subscribe({
      next: (response) => {
        this.loading = false;
        // Sikeres létrehozás után irányítsunk a lények listájára
        this.router.navigate(['/creatures']);
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Hiba történt a lény létrehozása során!';
        console.error('Error creating creature:', error);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/creatures']);
  }
}
