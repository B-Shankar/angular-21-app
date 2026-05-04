import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-computed-signals',
  imports: [],
  templateUrl: './computed-signals.html',
  styleUrl: './computed-signals.css',
})
export class ComputedSignals {
  // height = 25;
  // width = 50;

  // area = this.height * this.width;

  // updatedArea() {
  //   this.height = this.height + 10;
  //   // this.area = this.height * this.width;
  // }

  // With Computed Signals
  height = signal(10);
  width = signal(10);
  area = computed(() => this.height() * this.width())

  constructor() {

    effect(() => {
      // console.log("Area: ", this.area());
      console.log("Test Computed Signals")
    })

  }

  updatedArea() {
    this.height.set(this.height() + 10);
  }

}
