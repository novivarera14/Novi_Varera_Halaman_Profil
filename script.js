// bagian fitur 1
const tombol = document.getElementById('toggleMode');

// cek saat pertama load
if (localStorage.getItem('tema') === 'dark') {
  document.body.classList.add('dark');
  tombol.textContent = '☀️ Light Mode';
}

tombol.addEventListener('click', function () {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    tombol.textContent = '☀️ Light Mode';
    localStorage.setItem('tema', 'dark');
  } else {
    tombol.textContent = '🌙 Dark Mode';
    localStorage.setItem('tema', 'light');
  }
});

// bagian fitur 2
const tombolHobi = document.getElementById('toggleHobi');
const hobiContent = document.getElementById('hobiContent');

tombolHobi.addEventListener('click', function () {
  hobiContent.classList.toggle('show');

  if (hobiContent.classList.contains('hidden')) {
    tombolHobi.textContent = 'Lihat Hobi 👀';
  } else {
    tombolHobi.textContent = 'Sembunyikan Hobi';
  }
});

// bagian fitur 3
const form = document.getElementById('formKontak');
const message = document.getElementById('message');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const nama = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const pesan = document.getElementById('pesan').value.trim();
  if (nama === '' || email === '' || pesan === '') {
    message.textContent = 'Semua field harus diisi!';
    message.style.color = 'red';
    return;
}

// validasi email 
if (!email.includes('@')) {
    message.textContent = 'Email tidak valid!';
    message.style.color = 'red';
    return;
}

// kalau berhasil
  message.textContent = 'Pesan berhasil dikirim!';
  message.style.color = 'green';
  form.reset();
});
