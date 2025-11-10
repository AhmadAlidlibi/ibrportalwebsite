import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements AfterViewInit {
  ngAfterViewInit() {
    this.forceVideoPlay();
  }

  scrollToSystems() {
    const targetElement = document.getElementById('systems');
    if (targetElement) {
      const navbar = document.querySelector('.navbar') as HTMLElement;
      const navbarHeight = navbar ? navbar.offsetHeight : 100;
      const targetPosition =
        targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  }

  forceVideoPlay() {
    const video = document.querySelector('.video-background video') as HTMLVideoElement;
    if (video) {
      video.muted = true;

      const playPromise = video.play();

      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log('Video play failed:', error);

          this.fallbackVideoPlay(video);
        });
      }
    }
  }

  private fallbackVideoPlay(video: HTMLVideoElement) {
    setTimeout(() => {
      video.play().catch((e) => {
        console.log('First fallback failed:', e);

        video.load();
        setTimeout(() => {
          video.play().catch((e) => {
            console.log('Second fallback failed:', e);
            this.showStaticFallback();
          });
        }, 500);
      });
    }, 1000);
  }

  private showStaticFallback() {
    const videoContainer = document.querySelector('.video-background') as HTMLElement;
    if (videoContainer) {
      videoContainer.innerHTML = `
        <div style="width:100%;height:100%;background:linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
        <div class="video-overlay"></div>
      `;
    }
  }
}
