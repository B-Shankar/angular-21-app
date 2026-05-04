import { Component } from '@angular/core';

@Component({
  selector: 'app-datatype',
  imports: [],
  templateUrl: './datatype.html',
  styleUrl: './datatype.css',
})
export class Datatype {
  data: number | string | null = 'Angular Framework'; // If there are many data type, then use 'any', BUT using any is not good

  name: any = 'Angular'; // number, string, boolean, null, undefined, object
  test: object = {};

  updateData() {
    this.data = 100;
  }

  editData() {
    this.data = null;
  }

  resetData() {
    this.data = 'Angular Framework';
  }

  sum(a: number, b: number): number {
    return a + b;
  }
}
