import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'pedidos-login',
  imports: [CommonModule, ReactiveFormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})

export class LoginComponent {
  loginForm: FormGroup
  isLoading = false
  errorMessage = ''

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ){
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })
  }

  onSubmit(): void {
    if(this.loginForm.valid){
      this.isLoading = true
      this.errorMessage = ''

      this.auth.login(this.loginForm.value).subscribe({
        next: () => {
          this.isLoading = false
          this.router.navigate(['/productos'])
        },
        error: (err) => {
          this.isLoading = false
          console.error(err)
          this.errorMessage = err?.error?.errors?.join(', ') || 'Credenciales incorrectas'
        }
      })
    }
  }
}
