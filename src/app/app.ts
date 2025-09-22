import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GarageComponent } from './garage/garage.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, GarageComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('garage-virtual');
}
