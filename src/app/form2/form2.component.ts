import { Component, OnInit, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  customValidator,
  passwordValidator,
} from '../validators/check.validator';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form2',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form2.component.html',
  styleUrls: ['./form2.component.css'],
})
export class Form2Component {
  // public regForm: FormGroup = new FormGroup({
  //   name: new FormControl('Nam Anh'),
  //   email: new FormControl('test@gmail.com'),
  //   password: new FormControl('123'),
  //   confirmPass: new FormControl('123'),
  // });

  private fb = inject(FormBuilder);

  public regForm = this.fb.group(
    {
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          customValidator(/\@|\#|\$|\%|\^|\&/g),
        ],
      ],
      email: ['test@gmail.com'],
      password: [''],
      confirmPass: [''],
    },
    { validators: [passwordValidator] },
  );

  setDefaultValues() {
    this.regForm.patchValue({
      name: 'Huỳnh Giao',
      email: 'test@gmail.com',
      password: '',
      // confirmPass: ""
    });
  }

  get name() {
    return this.regForm.controls['name'];
  }
}
