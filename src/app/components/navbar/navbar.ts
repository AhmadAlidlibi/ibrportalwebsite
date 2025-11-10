import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements AfterViewInit {
  menuOpen = false;

  ngAfterViewInit() {
    this.setupSmoothScroll();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  private setupSmoothScroll() {
    const links = document.querySelectorAll('.navbar a[href^="#"]');
    links.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href !== '#') {
          const targetId = href.substring(1);
          const targetElement =
            document.getElementById(targetId) || document.querySelector(`[id="${targetId}"]`);

          if (targetElement) {
            e.preventDefault();
            const navbar = document.querySelector('.navbar') as HTMLElement;
            const navbarHeight = navbar ? navbar.offsetHeight : 100;
            const targetPosition =
              targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth',
            });
            this.closeMenu();
          }
        }
      });
    });
  }
}
