const envelope = document.getElementById("envelope");
const envelopeContainer = document.getElementById("envelopeContainer");
const fullPaper = document.getElementById("fullPaper");
const paperContent = document.getElementById("paperContent");
let isOpen = false;
isAnimating = false;

// Event listener untuk membuka amplop
envelope.addEventListener("click", function () {
  if (!isOpen && !isAnimating) {
    isAnimating = true;
    envelope.classList.add("open");
    isOpen = true;

    // Setelah animasi amplop selesai, tampilkan kertas penuh
    setTimeout(() => {
      envelopeContainer.style.display = "none";
      fullPaper.classList.remove("hidden");

      // Mulai animasi text
      animateAllText();
      isAnimating = false;
    }, 2500);
  }
});

// Fungsi untuk menganimasi satu elemen text word by word
function animateTextLetter(element, text) {
  const words = text.split(" ");
  element.textContent = "";

  words.forEach((word, index) => {
    setTimeout(() => {
      element.textContent += (index === 0 ? "" : " ") + word;
    }, index * 100); // 100ms delay per kata
  });

  return words.length * 100;
}

// Fungsi untuk menganimasi semua paragraf secara berurutan
function animateAllText() {
  const textElements = fullPaper.querySelectorAll("h1");
  const paragraphs = [
    "Halooo holaaaa sayaangkuu yang paaling cantik dann gemashhhh. Selamat ulangg tahunn yaaa, semoga panjang umur dan sehat selalu. Semoga di tahun ini kamu bisa menjadi dirimu yang lebih baik di banding tahun kemarin, serta semua harapan dan keinginan mu yang masih belum tercapai bisa tercapai, Aaamiiin.",

    "Semangatt yaa sayaang menjalani kehidupan kuliahnyaa, menghadapi susahnya matkul matkul kimia dan semester ini sudah harus menghadapi skripsi, wowowowwww, sudah mauu luluss ajaa. kamuu pastiiii bisaa menghadapii semuaa ini ( enggak papa kokk ngeluh ngeluh dikit, wajarr aja, ehehehhe )",

    "Timaaacii yaa sayang, karena sudah mau bertahan untuk berjalan bersamaku, bahkan di saat aku sering kali menjadi orang yang neyebeliiiinn bangett. Empat bulan telah berlalu, dan tanpa terasa kita telah merajut begitu banyak cerita. Ada tawa yang membuat hari terasa ringan, ada tangis yang mengajarkan kita untuk saling menguatkan, ada rasa takut yang kita hadapi berdua, dan bahagia yang selalu menemukan jalannya sendiri di antara kebersamaan kita. Semua rasa itu menyatu, membentuk kenangan yaaang begitu indahh. Kita harus jagaa sama samaa yaa hubungan ini, love you so much sayaaaanggg🤍",

    "Maaf yaa sayaaang aku belum bisa bareng kamu saat di saat kamu ulang tahun ini, padahal kemarin saat ulang tahun aku kita makan kue bareng bareng. besokk kalau sudah ke jogja lagii yaa kita mamm kuenyaa, dan ada 1 hadiahh lagi untuk kamuu ehehehee.",
  ];

  let totalDelay = 0;

  textElements.forEach((element, index) => {
    const text = paragraphs[index];
    const words = text.split(" ");

    setTimeout(() => {
      animateTextLetter(element, text);
    }, totalDelay);

    // Hitung delay untuk paragraf berikutnya
    totalDelay += words.length * 100 + 500; // +500ms jeda antar paragraf
  });
}
