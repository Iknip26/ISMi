const correctPassword = "292625";
const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const lockScreen = document.getElementById("lockScreen");
const errorMessage = document.getElementById("errorMessage");

// Variable untuk track status unlock
let isUnlocked = false;

// Fungsi untuk memeriksa password
function checkPassword() {
  const enteredPassword = passwordInput.value;

  if (enteredPassword === correctPassword) {
    // Password benar
    lockScreen.classList.add("unlocked");

    // Set status unlocked
    isUnlocked = true;

    // Hapus lock screen setelah animasi selesai
    setTimeout(() => {
      lockScreen.style.display = "none";

      // BARU TAMBAHKAN EVENT LISTENER UNTUK MIC SETELAH UNLOCK
      window.addEventListener("click", startMic, { once: true });
    }, 500);
  } else {
    // Password salah
    passwordInput.classList.add("error");
    errorMessage.classList.add("show");
    errorMessage.textContent = "❌ Password salah! Coba lagi.";

    // Reset setelah animasi shake selesai
    setTimeout(() => {
      passwordInput.classList.remove("error");
      passwordInput.value = "";
    }, 500);

    // Sembunyikan error message setelah 3 detik
    setTimeout(() => {
      errorMessage.classList.remove("show");
    }, 3000);
  }
}

// Event listener untuk tombol unlock
unlockBtn.addEventListener("click", checkPassword);

// Event listener untuk Enter key
passwordInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    checkPassword();
  }
});

// Fokus otomatis ke input saat halaman dimuat
window.addEventListener("load", function () {
  passwordInput.focus();
});
