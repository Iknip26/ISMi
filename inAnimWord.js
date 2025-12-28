// function animateWords(element, delayBetweenWords = 80) {
//   const text = element.innerText;
//   element.innerHTML = ""; // kosongkan dulu

//   const words = text.split(" ");
//   let delay = 0;

//   words.forEach((word, index) => {
//     const span = document.createElement("span");
//     span.className = "word";
//     span.style.animationDelay = `${delay}ms`;
//     span.innerText = word + " ";

//     element.appendChild(span);
//     delay += delayBetweenWords;
//   });
// }

// function animateSlide2Text() {
//   if (slide2Animated) return;
//   slide2Animated = true;

//   const texts = document.querySelectorAll(
//     '.slide[data-slide="1"] .montserrat-title'
//   );

//   texts.forEach((el, i) => {
//     setTimeout(() => {
//       animateWords(el, 70);
//     }, i * 800);
//   });
// }
