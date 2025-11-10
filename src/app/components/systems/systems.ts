import { Component } from '@angular/core';

@Component({
  selector: 'app-systems',
  templateUrl: './systems.html',
  styleUrls: ['./systems.css']
})
export class Systems {

  flipCard(event: Event) {
    const button = event.target as HTMLElement;
    const flipCard = button.closest('.flip-card');
    if (flipCard) {
      flipCard.classList.add('flipped');
    }
  }

  flipCardBack(event: Event) {
    const button = event.target as HTMLElement;
    const flipCard = button.closest('.flip-card');
    if (flipCard) {
      flipCard.classList.remove('flipped');
    }
  }
}