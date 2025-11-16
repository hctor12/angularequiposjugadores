import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Equipo } from '../../models/equipo';
import { Router } from '@angular/router';
import { ServiceFutbol } from '../../services/service-futbol';

@Component({
  selector: 'app-menu',
  imports: [FormsModule, RouterLink],
  standalone: true,
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnInit {
  public equipos!: Array<Equipo>;
  public delay: boolean;
  @ViewChild('cajanombre') cajaNombre!: ElementRef;
  constructor(private _service: ServiceFutbol, private _router: Router) {
    this.delay = false;
  }

  ngOnInit(): void {
    this._service.getEquipos().subscribe((response) => {
      this.equipos = response;
    });
  }

  setDelayServices(): void {
    this._service.changeDelayTime().subscribe((response) => {
      this.delay = response;
    });
  }

  buscarJugadores(): void {
    let search = this.cajaNombre.nativeElement.value;
    console.log('Antes de navegar...' + search);
    this._router.navigate(['/jugadores', search]);
  }
}
