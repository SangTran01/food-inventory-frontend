import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  FormBuilder,
} from '@angular/forms';

@Component({
  selector: 'app-builderform',
  templateUrl: './builderform.component.html',
  styleUrls: ['./builderform.component.css'],
})
export class BuilderformComponent {
  constructor(private fb: FormBuilder) {}

  myForm = this.fb.group({
    firstname: ['', Validators.required],
    lastname: ['LastName'],
    address: this.fb.group({
      country: [''],
    }),
  });

  // myForm: FormGroup = new FormGroup({
  //   firstname: new FormControl('test'),
  // });

  onSubmit() {
    console.log(this.myForm);
  }
}
