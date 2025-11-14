const slides = document.querySelectorAll('.banner-slide') || [];
let index = 0;
if (slides.length) {
  setInterval(() => {
    slides[index].classList.remove('active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('active');
  }, 6000);
}