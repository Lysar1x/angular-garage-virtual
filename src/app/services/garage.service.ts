import { Injectable } from '@angular/core';
import { Vehiculo, Coche, Motocicleta } from '../models/vehiculo';

@Injectable({
  providedIn: 'root',
})
export class GarageService {
  public vehiculos: Vehiculo[] = [];

  constructor() {
    this.vehiculos.push(new Coche('Ford', 'Mustang', 'Rojo', 2));
    this.vehiculos.push(new Motocicleta('Kawasaki', 'Ninja', 'Verde', 'deportiva'));
  }

  agregarVehiculo(vehiculo: Vehiculo): void {
    this.vehiculos.push(vehiculo);
  }

  obtenerVehiculos(): Vehiculo[] {
    return this.vehiculos;
  }
}
