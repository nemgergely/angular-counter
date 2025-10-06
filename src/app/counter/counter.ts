import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss'
})
export class Counter {
  @Input() aim = 10;

  @Input({required: false}) counter?: {name: string, id: number};
  count = 0;

  @Output() countChange = new EventEmitter<number>();

  incrementCounter() {
    this.count = this.count + 1;
    this.countChange.emit(this.count);
  }
}
