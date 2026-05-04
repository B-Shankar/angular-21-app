import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  handleEvent(event: any) {
    console.log(event.target.value);
  }

  handleEventName(eventName: string) {
    console.log(eventName);
  }

}
