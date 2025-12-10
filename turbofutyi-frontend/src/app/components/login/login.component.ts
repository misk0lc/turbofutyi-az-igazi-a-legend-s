import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // Form inicializálása validációkkal
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  // Bejelentkezés
  onSubmit(): void {
    // Ha a form nem valid, ne csináljunk semmit
    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const { email, password } = this.loginForm.value;

    this.authService.login(email, password).subscribe({
      next: (response) => {
        // Sikeres bejelentkezés
        this.loading = false;
        this.router.navigate(['/creatures']);
      },
      error: (error) => {
        // Hiba esetén
        this.loading = false;
        this.errorMessage = 'Hibás email vagy jelszó!';
        console.error('Login error:', error);
      }
    });
  }

  // Form mező hibájának lekérése
  getErrorMessage(fieldName: string): string {
    const field = this.loginForm.get(fieldName);
    
    if (field?.hasError('required')) {
      return 'Ez a mező kötelező!';
    }
    
    if (field?.hasError('email')) {
      return 'Érvényes email címet adj meg!';
    }
    
    if (field?.hasError('minlength')) {
      return 'Minimum 6 karakter szükséges!';
    }
    
    return '';
  }
}
