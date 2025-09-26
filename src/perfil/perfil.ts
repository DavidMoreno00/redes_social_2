import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="perfil">
      <h2>Perfil del usuario</h2>
      <img src="https://via.placeholder.com/100" alt="Foto de perfil" class="profile-pic" />
      <p><strong>Nombre:</strong> Usuario</p>
      <p><strong>Bio:</strong> Aquí puedes poner información del usuario.</p>
    </div>
  `,
  styleUrls: ['./perfil.css']
})
export class Perfil {}
