Link Figma: https://www.figma.com/design/daf7Zr4vnLJfVDjFwJ6jz6/PAP-PRAKTIKUM?node-id=40-2&t=Q9VyywwndzVyovWF-1

Dashboard berbasis web responsif untuk penjual/mitra order.in. 
Aplikasi ini dirancang menggunakan HTML, CSS, dan JavaScript 
dengan pendekatan Mobile-First Design untuk memastikan fungsionalitas 
laci/drawer menu yang optimal di perangkat layar kecil.

------------------------------------------------------------------------
1. CARA MENJALANKAN PROYEK
------------------------------------------------------------------------
Langkah-langkah untuk membuka dan menguji halaman dashboard:

Cara A (Menggunakan Ekstensi VS Code - Direkomendasikan):
1. Buka folder proyek 'TUGASAKHIR' menggunakan kode editor VS Code.
2. Pastikan Anda telah menginstal ekstensi "Live Server".
3. Klik kanan pada file HTML proyek (misal: 'index.html' atau file terkait),
   lalu pilih "Open with Live Server".
4. Halaman akan otomatis terbuka di browser default Anda (biasanya pada 
   alamat http://127.0.0.1:5500/).

Cara B (Membuka Langsung di Browser):
1. Buka file manager pada komputer Anda.
2. Masuk ke dalam folder proyek dan cari file HTML dashboard.
3. Klik dua kali (double click) pada file HTML tersebut untuk membukanya 
   langsung di browser pilihan Anda (Chrome, Edge, Firefox, atau Safari).

*Catatan: Pastikan struktur folder 'style/' dan 'assets/' tidak diubah 
agar file CSS global, CSS lokal (style3.css), dan gambar dapat termuat 
dengan sempurna.

------------------------------------------------------------------------
2. DAFTAR FITUR UI YANG TELAH SELESAI
------------------------------------------------------------------------
Berikut adalah komponen dan fitur antarmuka (UI) yang berhasil selesai 
dibuat dan berfungsi secara responsif:

A. Fitur UI Mobile & Tablet (< 1024px)
   - Sticky Mobile Header: Bar atas yang tetap melayang saat di-scroll, 
     berisi logo order.in dan tombol menu hambuger.
   - Hamburger Menu Toggle: Animasi tombol hamburger 3 baris yang 
     berubah mulus menjadi simbol silang (X) ketika diklik.
   - Sidebar Drawer (Laci): Menu navigasi tersembunyi di luar layar 
     kiri yang akan bergeser masuk (slide-in) saat tombol menu ditekan.
   - Sidebar User Profile: Komponen kartu informasi profil pengguna 
     (foto, nama, username) khusus yang muncul di bagian atas laci menu.
   - Dark Overlay Background: Lapisan latar belakang transparan hitam 
     yang otomatis muncul untuk memfokuskan mata pengguna pada sidebar 
     saat aktif, dan dapat diklik untuk menutup kembali laci menu.

B. Fitur UI Desktop (>= 1024px)
   - Permanent Static Sidebar: Laci menu bertransformasi menjadi 
     sidebar permanen yang kokoh di sisi kiri layar tanpa menutup konten.
   - Efek Hover Interaktif: Transisi visual halus pada item navigasi 
     dan tombol aksi cepat saat disorot oleh kursor.
   - Layout Grid 2 Kolom: Pembagian tata letak otomatis yang memisahkan 
     area "Pesanan Masuk" dengan "Aksi Cepat & Menu Favorit" secara 
     proporsional dan seimbang.

C. Komponen Konten Utama (Berlaku untuk Semua Perangkat)
   - Ringkasan Statistik Kartu (Stat Cards): 4 blok ringkasan informasi 
     (Total Penjualan, Total Pesanan, Proses, Selesai) yang fleksibel.
   - Pesanan Masuk dengan Scroll Container: Daftar pesanan dengan batas 
     area vertikal yang rapi, lengkap dengan label status (Badge) dan 
     tombol aksi.
   - Grid Menu Favorit: Komponen tampilan katalog mini produk terlaris, 
     lengkap dengan pembungkus gambar (aspect-ratio), nama, dan harga.