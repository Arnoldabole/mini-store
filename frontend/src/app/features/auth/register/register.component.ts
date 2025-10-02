import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-50">
      <div class="max-w-md w-full space-y-8">
        <div>
          <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Créer un compte
          </h2>
        </div>
        <form class="mt-8 space-y-6" [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <div class="space-y-4">
            <div>
              <input
                type="text"
                formControlName="username"
                placeholder="Nom d'utilisateur"
                class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
              <div *ngIf="registerForm.get('username')?.invalid && registerForm.get('username')?.touched" 
                   class="text-red-600 text-sm mt-1">
                Le nom d'utilisateur est requis
              </div>
            </div>
            
            <div>
              <input
                type="text"
                formControlName="full_name"
                placeholder="Nom complet"
                class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
            </div>

            <div>
              <input
                type="email"
                formControlName="email"
                placeholder="Email"
                class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
              <div *ngIf="registerForm.get('email')?.invalid && registerForm.get('email')?.touched" 
                   class="text-red-600 text-sm mt-1">
                Email valide requis
              </div>
            </div>

            <div>
              <input
                type="password"
                formControlName="password"
                placeholder="Mot de passe"
                class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
              <div *ngIf="registerForm.get('password')?.invalid && registerForm.get('password')?.touched" 
                   class="text-red-600 text-sm mt-1">
                Le mot de passe doit contenir au moins 6 caractères
              </div>
            </div>

            <div>
              <input
                type="password"
                formControlName="confirmPassword"
                placeholder="Confirmer le mot de passe"
                class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
              <div *ngIf="passwordMismatch" class="text-red-600 text-sm mt-1">
                Les mots de passe ne correspondent pas
              </div>
            </div>
          </div>

          <div *ngIf="error" class="text-red-600 text-sm">
            {{ error }}
          </div>

          <div>
            <button
              type="submit"
              [disabled]="registerForm.invalid || loading || passwordMismatch"
              class="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50">
              <span *ngIf="loading">Création...</span>
              <span *ngIf="!loading">Créer le compte</span>
            </button>
          </div>

          <div class="text-center">
            <a routerLink="/auth/login" class="text-indigo-600 hover:text-indigo-500">
              Déjà inscrit ? Se connecter
            </a>
          </div>
        </form>
      </div>
    </div>
  `
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      full_name: [''],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    });
  }

  get passwordMismatch(): boolean {
    const password = this.registerForm.get('password')?.value;
    const confirmPassword = this.registerForm.get('confirmPassword')?.value;
    return password !== confirmPassword && confirmPassword !== '';
  }

  onSubmit(): void {
    if (this.registerForm.valid && !this.passwordMismatch) {
      this.loading = true;
      this.error = '';

      const { confirmPassword, ...userData } = this.registerForm.value;
      
      this.authService.register(userData).subscribe({
        next: () => {
          this.router.navigate(['/auth/login']);
        },
        error: (error) => {
          if (error.error?.detail) {
            this.error = error.error.detail;
          } else {
            this.error = 'Erreur lors de la création du compte';
          }
          this.loading = false;
        }
      });
    }
  }
}