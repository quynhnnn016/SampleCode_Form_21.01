import { Component, OnInit } from '@angular/core';
import { Student } from '../models/student';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form1',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './form1.component.html',
  styleUrl: './form1.component.css',
})
export class Form1Component implements OnInit {
  courses = ['Golang', 'Ruby', 'Python', 'Perl'];
  errFlag: boolean = false;

  studentModel = new Student('', 'anh@gmail.com', '0909090909', 'none', 'toi');

  constructor() {}

  ngOnInit(): void {}

  validateCourse(value: any): void {
    // if (value === 'none') this.errFlag = true;
    // else this.errFlag = false;

    this.errFlag = value === 'none' ? true : false;
  }

  submitFormData() {
    console.log(this.studentModel);
  }
}
