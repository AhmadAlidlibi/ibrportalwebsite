import { Component, AfterViewInit, HostListener } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About implements AfterViewInit {
  
  ngAfterViewInit() {
    this.checkScroll();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkScroll();
  }

  checkScroll() {
    const aboutSection = document.querySelector('.about-us');
    if (!aboutSection) return;

    const sectionTop = aboutSection.getBoundingClientRect().top;
    const sectionBottom = aboutSection.getBoundingClientRect().bottom;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 100 && sectionBottom > 100) {
      aboutSection.classList.add('animate');
    } 
    else if (sectionBottom < 0 || sectionTop > windowHeight) {
      aboutSection.classList.remove('animate');
    }
  }
}