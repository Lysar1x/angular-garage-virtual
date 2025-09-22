import { Component, OnInit } from '@angular/core';
import { GarageService } from '../services/garage.service';

@Component({
  selector: 'app-garage',
  templateUrl: './garage.component.html',
  styleUrls: ['./garage.component.scss'],
})
export class GarageComponent implements OnInit {
  vehiculos: any[] = [];

  constructor(private garageService: GarageService) {}

  ngOnInit(): void {
    this.vehiculos = this.garageService.obtenerVehiculos();
  }
}
