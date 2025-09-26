import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // recomendado para *ngIf, *ngFor, etc.
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule], // importa lo necesari
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  loginError: string = '';

  constructor(private fb: FormBuilder,private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
  if (this.loginForm.valid) {
    const { username, password } = this.loginForm.value;

    if (username === 'juan' && password === '1234') {
      this.loginError = '';
      alert("sasass")
      
      this.router.navigate(['/home']); // Navegación correcta aquí

    } else {
      this.loginError = 'Usuario o contraseña incorrectos';
    }
  }
}

}
