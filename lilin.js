let audioContext;
let analyser;
let microphone;
let dataArray;

let blownOut = false;
let flameOpacity = 1;

const flame = document.getElementById("flame");
const title1 = document.getElementById("title1");
const title2 = document.getElementById("title2");
const cake = document.getElementById("cake");

async function startMic() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;

    microphone = audioContext.createMediaStreamSource(stream);
    microphone.connect(analyser);

    dataArray = new Uint8Array(analyser.frequencyBinCount);

    detectBlow();
    title1.textContent = "YUKK TIUPPP";
  } catch (err) {
    alert("Microphone tidak diizinkan");
  }
}

function rainbowText(elementId) {
  const el = document.getElementById(elementId);
  const text = el.innerHTML.replace(/<br\s*\/?>/gi, "\n");

  const colors = [
    "#ff4d4d",
    "#ff9f43",
    "#feca57",
    "#1dd1a1",
    "#48dbfb",
    "#5f27cd",
  ];

  el.innerHTML = "";
  el.classList.add("rainbow");

  let colorIndex = 0;
  let delay = 0;

  text.split("").forEach((char) => {
    const span = document.createElement("span");
    span.textContent = char;
    span.style.color = colors[colorIndex % colors.length];
    span.style.animationDelay = `${delay}s`;
    span.classList.add("inline-block");

    delay += 0.05;
    colorIndex++;
    el.appendChild(span);
  });
}

function updateFlameMotion(volume) {
  const intensity = Math.min(volume / 200, 20);

  const rotate = (Math.random() * 30 - 10) * intensity;
  const scaleY = 1 - intensity * 0.5;
  const scaleX = 1 + intensity * 0.2;

  flame.style.animation = "none";
  flame.style.transform = `
    translateX(-50%)
    rotate(${rotate}deg)
    scale(${scaleX}, ${scaleY})
  `;
}

function detectBlow() {
  if (blownOut) return;
  analyser.getByteFrequencyData(dataArray);

  const volume = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;

  if (volume > 50) {
    flameOpacity -= 0.01;
    flameOpacity = Math.max(flameOpacity, 0);

    flame.style.opacity = flameOpacity;
    updateFlameMotion(volume);
  } else {
    flame.style.animation = "flame-idle 1.2s infinite ease-in-out";
    flame.style.transform = "translateX(-50%)";
  }

  if (flameOpacity <= 0) {
    blownOut = true;
    flame.style.setProperty("--blow-rotate", "0deg");
    flame.style.setProperty("--blow-scale", "0");
    flame.classList.add("off");
    nextBtn.classList.remove("hidden");
    title1.classList.add("hidden");

    title2.classList.remove("hidden");
    rainbowText("title2");
    title2.classList.add("title-pop");

    title3.classList.remove("hidden");
    rainbowText("title3");
    title3.classList.add("title-pop");

    cake.style.transition = "transform 0.8s ease";
    cake.style.transform = "scale(1)";

    createConfetti();
    return;
  }

  requestAnimationFrame(detectBlow);
}