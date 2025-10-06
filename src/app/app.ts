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
  logoSrc = 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Angular_full_color_logo.svg';
  counter = {name: 'Dishes', id: 1};
  aim = 5;

  countChanged(count: number) {
    if (count === this.aim) {
      alert('Goal reached');
    }
  }
}
