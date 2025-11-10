import { Component, AfterViewInit, HostListener } from '@angular/core';
import Swal from 'sweetalert2';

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
    } else if (sectionBottom < 0 || sectionTop > windowHeight) {
      contactSection.classList.remove('animate');
    }
  }

  onSubmit(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    // ✅ Your real Web3Forms access key
    formData.append('access_key', 'bc6de535-1c7b-441a-a3ef-029d29e5fcec');

    Swal.fire({
      title: 'جارٍ الإرسال...',
      text: 'الرجاء الانتظار قليلاً.',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    })
      .then(async (response) => {
        const json = await response.json();

        if (response.ok) {
          Swal.fire({
            icon: 'success',
            title: 'تم الإرسال بنجاح!',
            text: 'تم استلام رسالتك، وسنقوم بالرد عليك قريباً.',
            confirmButtonText: 'حسنًا'
          });
          form.reset();
        } else {
          Swal.fire({
            icon: 'error',
            title: 'حدث خطأ!',
            text: json.message || 'تعذر إرسال الرسالة. حاول مرة أخرى لاحقاً.',
            confirmButtonText: 'موافق'
          });
        }
      })
      .catch((error) => {
        Swal.fire({
          icon: 'error',
          title: 'فشل الاتصال!',
          text: 'حدث خطأ في الاتصال بالخادم. حاول لاحقاً.',
          confirmButtonText: 'موافق'
        });
        console.error(error);
      });
  }
}