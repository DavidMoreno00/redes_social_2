import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; //  necesario para ngModel
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,   //  asegúrate de marcar el componente como standalone
  imports: [CommonModule, FormsModule], //  agregamos FormsModule
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  username: string = 'Usuario';
  profileImage: string = 'https://via.placeholder.com/40';

  publicaciones = [
    {
      autor: 'Andre Ramirez',
      fecha: '20 de oct 2025',
      comentarios: [] as string[],
      nuevoComentario: ''
    },
    {
      autor: 'Nombre de usuario',
      fecha: 'Fecha y hora de publicación',
      comentarios: [] as string[],
      nuevoComentario: ''
    }
  ];

  publicarComentario(pub: any) {
    if (pub.nuevoComentario.trim() !== '') {
      pub.comentarios.push(pub.nuevoComentario);
      pub.nuevoComentario = '';
    }
  }
}
