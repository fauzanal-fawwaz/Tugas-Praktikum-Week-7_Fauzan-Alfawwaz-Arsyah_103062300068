let angkaRahasia = Math.floor(Math.random() * 10) + 1;
const gameContainer = document.querySelector('.game-container');
const form = document.getElementById('tebakForm');
const input = document.getElementById('tebakan');
const feedback = document.getElementById('feedback');

// Simpan referensi ke elemen yang perlu disembunyikan/munculkan
const cekButton = form.querySelector('button[type="submit"]');

function tampilkanMainLagi() {
    // Sembunyikan form
    form.style.display = 'none';
  
    // Tampilkan meme (sudah dilakukan sebelumnya di event submit)
  
    let mainLagiBtn = document.getElementById('main-lagi-btn');
    if (!mainLagiBtn) {
      mainLagiBtn = document.createElement('button');
      mainLagiBtn.id = 'main-lagi-btn';
      mainLagiBtn.textContent = '🔁 Main Lagi';
      mainLagiBtn.style.marginTop = '20px';
      mainLagiBtn.style.padding = '12px 24px';
      mainLagiBtn.style.backgroundColor = '#0d47a1';
      mainLagiBtn.style.color = 'white';
      mainLagiBtn.style.border = 'none';
      mainLagiBtn.style.borderRadius = '10px';
      mainLagiBtn.style.cursor = 'pointer';
      mainLagiBtn.style.fontSize = '1.1rem';
  
      mainLagiBtn.onclick = function () {
        // 🔁 Reset SEMUA elemen UI
        angkaRahasia = Math.floor(Math.random() * 10) + 1;
        feedback.textContent = '';
        feedback.style.color = '';
  
        // ✅ Sembunyikan meme
        const memeImg = document.getElementById('meme');
        memeImg.style.display = 'none';
        // Opsional: kosongkan src agar tidak cache gambar lama
        memeImg.src = '';
  
        // Tampilkan kembali form
        form.style.display = 'block';
        input.value = '';
        input.focus();
  
        // Hapus tombol "Main Lagi"
        if (mainLagiBtn.parentNode) {
          mainLagiBtn.parentNode.removeChild(mainLagiBtn);
        }
      };
  
      gameContainer.appendChild(mainLagiBtn);
    }
  }

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const input = document.getElementById('tebakan');
  const tebakan = parseInt(input.value);
  const feedback = document.getElementById('feedback');
  const memeImg = document.getElementById('meme');

  feedback.textContent = '';
  feedback.style.color = '';
  memeImg.style.display = 'block';

  if (isNaN(tebakan) || tebakan < 1 || tebakan > 10) {
    feedback.textContent = '⚠️ Masukkan angka antara 1–10!';
    feedback.style.color = '#d32f2f';
    return;
  }

  if (tebakan === angkaRahasia) {
    feedback.textContent = '🎉 Selamat! Tebakan kamu benar!';
    feedback.style.color = '#388e3c';
    memeImg.src = 'MGimages/kucingbener.jpg';
  } else {
    feedback.textContent = `❌ Salah! Jawabannya adalah ${angkaRahasia}.`;
    feedback.style.color = '#d32f2f';
    memeImg.src = 'MGImages/kucingmelet.jpg';
  }

  // Setelah cek, sembunyikan form & tampilkan "Main Lagi"
  tampilkanMainLagi();
});