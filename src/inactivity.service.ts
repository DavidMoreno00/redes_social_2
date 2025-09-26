import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class InactivityService {
  private timeoutId: any;
  private readonly inactivityTime = 1 * 60 * 1000; //  1 minuto para prueba

  constructor(private router: Router, private ngZone: NgZone) {
    this.initListener();
    this.resetTimer();
  }

  // Escucha eventos de usuario
  private initListener() {
    ['click', 'mousemove', 'keydown', 'scroll', 'touchstart'].forEach(event => {
      window.addEventListener(event, () => this.resetTimer());
    });
  }

  // Reinicia el temporizador
  private resetTimer() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    this.ngZone.runOutsideAngular(() => {
      this.timeoutId = setTimeout(() => {
        this.ngZone.run(() => {
          //  Acción al expirar
          alert('Sesión cerrada por inactividad ');
          localStorage.removeItem('token'); // si usas un token
          this.router.navigate(['/login']);
        });
      }, this.inactivityTime);
    });
  }
}
