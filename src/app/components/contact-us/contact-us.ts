import { Component, AfterViewInit, HostListener } from '@angular/core';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.html',
  styleUrls: ['./contact-us.css']
})
export class ContactUs implements AfterViewInit {
  
  ngAfterViewInit() {
    this.checkScroll();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkScroll();
  }

  checkScroll() {
    const contactSection = document.querySelector('.contact-section');
    if (!contactSection) return;

    const sectionTop = contactSection.getBoundingClientRect().top;
    const sectionBottom = contactSection.getBoundingClientRect().bottom;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 100 && sectionBottom > 100) {
      contactSection.classList.add('animate');
    } 
    else if (sectionBottom < 0 || sectionTop > windowHeight) {
      contactSection.classList.remove('animate');
    }
  }

  onSubmit(event: Event) {
    event.preventDefault();
    console.log('Form submitted');
  }
}