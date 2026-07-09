document.addEventListener('DOMContentLoaded', function () {
  const btnTogglePassword = document.getElementById('btnTogglePassword');
  const passwordInput = document.getElementById('password');
  const eyeIcon = document.getElementById('eye-icon');

  if (btnTogglePassword && passwordInput && eyeIcon) {
    btnTogglePassword.addEventListener('click', function () {
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.src = '/TUGASAKHIR/assets/eye-invisible.png';
        eyeIcon.alt = 'Sembunyikan Password';
      } else {
        passwordInput.type = 'password';
        eyeIcon.src = '/TUGASAKHIR/assets/eye-visible.png';
        eyeIcon.alt = 'Tampilkan Password';
      }
    });
  }

  const registerForm = document.getElementById('registerForm');
  const namaInput = document.getElementById('nama');
  const emailInput = document.getElementById('email');
  const termsCheckbox = document.getElementById('terms');

  if (registerForm) {
    registerForm.addEventListener('submit', function (event) {
      event.preventDefault(); 

      if (namaInput.value.trim() === '' || emailInput.value.trim() === '' || passwordInput.value.trim() === '') {
        alert('Mohon isi semua data formulir registrasi terlebih dahulu!');
        return;
      }

      if (!termsCheckbox.checked) {
        alert('Anda harus menyetujui Terms & Conditions untuk melanjutkan.');
        return;
      }

      alert(`Registrasi Berhasil!\nSelamat datang, ${namaInput.value}. Akun Anda telah terdaftar.`);
      
      window.location.href = '/TUGASAKHIR/pages/login/login.html';
    });
  }
});