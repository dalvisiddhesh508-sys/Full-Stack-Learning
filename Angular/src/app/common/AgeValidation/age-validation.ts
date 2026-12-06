import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-age-validation',
  styleUrl: './age-validation.css',
  templateUrl: './age-validation.html',
})
export class AgeValidation {
  age = signal(16);
  AnimalList = signal(['dog' ,' cat ','zebra','panther','lion']);
  increase(){
    this.age.set(this.age() + 1)
  }
  decrease(){
    this.age.set(this.age() - 1)
  }
}
