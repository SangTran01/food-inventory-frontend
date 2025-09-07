import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactform',
  templateUrl: './reactform.component.html',
  styleUrls: ['./reactform.component.css'],
})
export class ReactformComponent implements OnInit {
  reactiveForm!: FormGroup;

  countries = [
    'Canada',
    'Japan',
    'Brazil',
    'Australia',
    'Germany',
    'Mexico',
    'South Africa',
    'Thailand',
    'Norway',
    'Argentina',
  ];

  ngOnInit() {
    this.reactiveForm = new FormGroup({
      firstname: new FormControl('', Validators.required),
      lastname: new FormControl('', [Validators.required]),
      email: new FormControl('', Validators.email),
      gender: new FormControl('female'),
      country: new FormControl('Canada'),
    });
  }

  onSubmit() {
    console.log(this.reactiveForm);
  }
}
