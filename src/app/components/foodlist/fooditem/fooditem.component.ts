import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FoodItem } from 'src/app/models/food-item';

@Component({
  selector: '[app-fooditem]',
  templateUrl: './fooditem.component.html',
  styleUrls: ['./fooditem.component.css'],
})
export class FooditemComponent {
  @Input() food: FoodItem | undefined;

  //Emit events to parent component
  @Output() edit = new EventEmitter<FoodItem>();
  @Output() delete = new EventEmitter<FoodItem>();

  onDelete() {
    this.delete.emit(this.food);
  }
  onEdit() {
    this.edit.emit(this.food);
  }
}
