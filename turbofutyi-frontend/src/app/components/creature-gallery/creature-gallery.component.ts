import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CreatureService } from '../../services/creature.service';
import { GalleryImage } from '../../models/creature.model';

@Component({
  selector: 'app-creature-gallery',
  imports: [CommonModule],
  templateUrl: './creature-gallery.component.html',
  styleUrl: './creature-gallery.component.scss'
})
export class CreatureGalleryComponent implements OnInit {
  creatureId: number = 0;
  creatureName: string = '';
  images: GalleryImage[] = [];
  loading: boolean = true;
  uploading: boolean = false;
  errorMessage: string = '';
  selectedFile: File | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private creatureService: CreatureService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.creatureId = +id;
      this.loadCreatureAndGallery();
    }
  }

  loadCreatureAndGallery(): void {
    // Először betöltjük a lény adatait a név miatt
    this.creatureService.getCreature(this.creatureId).subscribe({
      next: (creature) => {
        this.creatureName = creature.name;
        this.loadGallery();
      },
      error: (error) => {
        console.error('Error loading creature:', error);
        this.loadGallery();
      }
    });
  }

  loadGallery(): void {
    this.loading = true;
    this.creatureService.getGallery(this.creatureId).subscribe({
      next: (data) => {
        this.images = data;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Hiba történt a galéria betöltésekor!';
        this.loading = false;
        console.error('Error loading gallery:', error);
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.uploadImage();
    }
  }

  uploadImage(): void {
    if (!this.selectedFile) return;

    this.uploading = true;
    this.errorMessage = '';

    this.creatureService.uploadImage(this.creatureId, this.selectedFile).subscribe({
      next: () => {
        this.uploading = false;
        this.selectedFile = null;
        // Újratöltjük a galériát
        this.loadGallery();
      },
      error: (error) => {
        this.uploading = false;
        this.errorMessage = 'Hiba történt a kép feltöltésekor!';
        console.error('Error uploading image:', error);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/creatures', this.creatureId]);
  }
}
