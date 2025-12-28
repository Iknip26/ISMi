const slider = document.getElementById("slider");
const nextBtn = document.getElementById("nextBtn");

const totalSlides = 4;
let currentSlide = 0;
let isAnimating = false;

function animateText(element) {
  const originalText = element.textContent;
  const words = originalText.split(" ");
  element.textContent = "";
  element.style.opacity = "1";

  isAnimating = true;

  words.forEach((word, index) => {
    setTimeout(() => {
      element.textContent += (index === 0 ? "" : " ") + word;

      if (index === words.length - 1) {
        isAnimating = false;
      }
    }, index * 100); // 100ms delay per kata
  });
}

function animateAllTextInSlide(slideElement) {
  const textElements = slideElement.querySelectorAll("h1");
  let totalDelay = 0;

  textElements.forEach((element, index) => {
    const words = element.textContent.split(" ");

    setTimeout(() => {
      animateText(element);
    }, totalDelay);

    totalDelay += words.length * 100 + 500; // tambah delay antar paragraf
  });
}

function updateUI() {
  slider.style.transform = `translateX(-${currentSlide * 100}%)`;

  // Animasi text untuk slide 1
  if (currentSlide === 1) {
    const slide1 = document.querySelector('[data-slide="1"]');
    if (slide1) {
      // Reset text visibility
      const textElements = slide1.querySelectorAll("h1");
      textElements.forEach((el) => {
        el.setAttribute("data-original-text", el.textContent);
        el.style.opacity = "0";
      });

      // Start animation after small delay
      setTimeout(() => {
        animateAllTextInSlide(slide1);
      }, 300);
    }
  }

  if (currentSlide === 0) {
  } else if (currentSlide === 3) {
    nextBtn.disabled = true;
    nextBtn.classList.add("opacity-50", "cursor-not-allowed");
  } else {
    nextBtn.disabled = false;
    nextBtn.classList.remove("opacity-50", "cursor-not-allowed");
  }
}

function nextSlide() {
  if (currentSlide < totalSlides - 1 && !isAnimating) {
    currentSlide++;
    console.log(currentSlide);
    updateUI();
    if (currentSlide === 1) {
      nextBtn.classList.add("hidden");
      stopConfetti();
    }
  }
}

function prevSlide() {
  if (currentSlide > 0 && !isAnimating) {
    currentSlide--;
    updateUI();
  }
}

updateUI();
