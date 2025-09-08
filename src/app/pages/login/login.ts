import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  errorMsg = '';
  form;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
    // DummyJSON requiere username + password (no email)
    username: ['kminchelle', [Validators.required]],
    password: ['0lelplR', [Validators.required, Validators.minLength(6)]],
  });
  }

  submit() {
    if (this.form.invalid) return;

    // Credenciales DEMO válidas de FakeStoreAPI
    const username = 'mor_2314';
    const password = '83r5^_';

    this.errorMsg = '';
    this.auth.login({ username, password }).subscribe({
      next: (res) => {
        // res = { token: '...' }
        localStorage.setItem('token', res.token);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('[Login] HTTP error', err);
        this.errorMsg = err?.error?.message || err?.error?.error || err?.message || 'Error al iniciar sesión';
      },
  });
}

}
