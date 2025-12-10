import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { CreaturesListComponent } from './components/creatures-list/creatures-list.component';
import { CreatureCreateComponent } from './components/creature-create/creature-create.component';
import { CreatureDetailComponent } from './components/creature-detail/creature-detail.component';
import { CreatureEditComponent } from './components/creature-edit/creature-edit.component';
import { CreatureGalleryComponent } from './components/creature-gallery/creature-gallery.component';
import { ContactComponent } from './components/contact/contact.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Alapértelmezett útvonal - átirányítás a lényekhez
  { path: '', redirectTo: '/creatures', pathMatch: 'full' },
  
  // Bejelentkezés - nyilvános oldal
  { path: 'login', component: LoginComponent },
  
  // Lények kezelése - védett oldalak (auth guard)
  { path: 'creatures', component: CreaturesListComponent, canActivate: [authGuard] },
  { path: 'creatures/new', component: CreatureCreateComponent, canActivate: [authGuard] },
  { path: 'creatures/:id', component: CreatureDetailComponent, canActivate: [authGuard] },
  { path: 'creatures/:id/edit', component: CreatureEditComponent, canActivate: [authGuard] },
  { path: 'creatures/:id/gallery', component: CreatureGalleryComponent, canActivate: [authGuard] },
  
  // Kapcsolat - nyilvános oldal
  { path: 'contact', component: ContactComponent },
  
  // 404 - minden más útvonal átirányítása a főoldalra
  { path: '**', redirectTo: '/creatures' }
];
