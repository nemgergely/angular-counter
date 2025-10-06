import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Counter],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'First Angular Application';
}
