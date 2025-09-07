import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, JsonPipe } from '@angular/common';
import { Actor } from 'src/app/models/actor';

@Component({
  selector: 'app-actorform',
  templateUrl: './actorform.component.html',
  styleUrls: ['./actorform.component.css'],
  standalone: true,
  imports: [FormsModule, JsonPipe, CommonModule],
})
export class ActorformComponent {
  skills = ['Method Acting', 'Singing', 'Dancing', 'Swordfighting'];
  model = new Actor(18, 'Tom Cruise', this.skills[3], 'CW Productions');

  items = [
    { id: 1, name: 'Item A' },
    { id: 2, name: 'Item B' },
    { id: 3, name: 'Item C' },
  ];
  selectedValue: number | undefined; // To store the selected value
  submitted = false;

  onSubmit() {
    this.submitted = true;
    console.log(this.model);
  }

  newActor() {
    this.model = new Actor(18, '', '');
    console.log(this.model);
  }
}
