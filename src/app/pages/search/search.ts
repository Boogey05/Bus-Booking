import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  departurePoint: string = '';

  destinationPoint: string = '';

  searchBuses() {
    // Implement the logic to search for buses based on departure and destination points
    console.log('Searching for buses from', this.departurePoint, 'to', this.destinationPoint);
  }

}
