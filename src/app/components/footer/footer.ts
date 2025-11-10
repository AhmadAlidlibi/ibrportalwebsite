import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements AfterViewInit {
  ngAfterViewInit() {
    this.setupSmoothScroll();
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  private setupSmoothScroll() {
    setTimeout(() => {
      const links = document.querySelectorAll('.footer a[href^="#"]');
      links.forEach((link) => {
        link.addEventListener(
          'click',
          (e) => {
            const href = link.getAttribute('href');
            if (href && href !== '#') {
              const targetId = href.substring(1);
              const targetElement =
                document.getElementById(targetId) || document.querySelector(`[id="${targetId}"]`);

              if (targetElement) {
                e.preventDefault();
                e.stopPropagation();

                const navbar = document.querySelector('.navbar') as HTMLElement;
                const navbarHeight = navbar ? navbar.offsetHeight : 100;
                const targetPosition =
                  targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                  top: Math.max(0, targetPosition),
                  behavior: 'smooth',
                });
              }
            }
          },
          { passive: false }
        );
      });
    }, 100);
  }
}
