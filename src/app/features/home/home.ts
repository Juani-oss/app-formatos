import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cards } from "../../shared/cards/cards";

@Component({
  selector: 'app-home',
  imports: [ Cards],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
