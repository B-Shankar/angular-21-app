import { Component } from '@angular/core';

@Component({
  selector: 'app-sign-up',
  imports: [],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {

  disableBtn = false;
  readonlyProp = true;
  url = "";// "https://cdn.pixabay.com/photo/2015/04/19/08/32/flower-729510_1280.jpg";

  handleClick() {
    // this.diableBtn = !this.diableBtn;
    console.log(this.disableBtn);
  }

  toggle() {
    this.disableBtn = !this.disableBtn;
    this.readonlyProp = !this.readonlyProp;
  }
}
