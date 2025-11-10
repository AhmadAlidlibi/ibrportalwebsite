import { Component, AfterViewInit, HostListener } from '@angular/core';

@Component({
  selector: 'app-overview',
  imports: [],
  templateUrl: './overview.html',
  styleUrl: './overview.css',
})
export class Overview implements AfterViewInit {
  ngAfterViewInit() {
    this.checkScroll();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkScroll();
  }

  checkScroll() {
    const overviewSection = document.querySelector('.overview');
    if (!overviewSection) return;

    const sectionTop = overviewSection.getBoundingClientRect().top;
    const sectionBottom = overviewSection.getBoundingClientRect().bottom;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 100) {
      overviewSection.classList.add('animate');
    }
    else if (sectionBottom > 0 || sectionTop > windowHeight) {
      overviewSection.classList.remove('animate');
    }
  }
}
