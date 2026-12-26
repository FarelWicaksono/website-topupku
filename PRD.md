# Product Requirements Document (PRD) — SBEGAMERS

## 1. Ringkasan Produk
- **Nama Produk**: SBEGAMERS
- **Deskripsi Singkat**: Website top-up game yang melayani **2 tipe/kategori game**, yaitu **Game Play Store** (mobile) dan **Game Steam** (PC), dilengkapi sistem **login via Email dan Google**, pembatasan akses halaman **Pencari ID Pesanan** khusus pengguna yang sudah login, serta pembedaan penyimpanan **riwayat pesanan** antara tamu (belum login) dan pengguna terdaftar (sudah login).
- **Status Proyek**: Tahap pengembangan lanjutan (sebagian tampilan frontend sudah dikerjakan, belum selesai).
- **Masalah yang Ingin Diselesaikan**: [Masalah spesifik belum ditentukan — misalnya: mempermudah pemain membeli top-up game mobile dan PC dalam satu tempat dengan pencatatan transaksi yang terikat akun]

## 2. Target Pengguna
- **Pengguna Tamu (Belum Login)**: Pemain Game Play Store atau Game Steam yang ingin melakukan top-up cepat tanpa membuat akun (hanya melihat bukti/ringkasan pesanan satu kali setelah pembayaran selesai).
- **Pengguna Terdaftar (Sudah Login)**: Pemain yang masuk menggunakan Email atau Google untuk mendapatkan pencatatan riwayat pesanan di database serta akses ke halaman Pencari ID Pesanan.
- **Tim Pengembang**:
  - **Frontend** (dikerjakan pada branch `frontend`): fokus penuh pada tampilan antarmuka, interaksi halaman, dan penyambungan ke API.
  - **Backend** (dikerjakan pada branch `backend` oleh rekan tim): fokus penuh pada server, database, autentikasi, dan pemrosesan transaksi.

## 3. Identitas Visual (Palet Warna SBEGAMERS)
- **Background Utama**: `#60241E` (merah marun gelap)
- **Warna Permukaan / Sekunder**: `#95271D` (merah tua)
- **Warna Pendukung / Elemen UI**: `#B34A44` (merah bata hangat)
- **Warna Aksen / Highlight / Tombol Utama**: `#E77B49` (oranye hangat)
- **Tipografi & Gaya Visual**: [Jenis font dan detail gaya ikon/banner belum ditentukan]

## 4. User Flow (Alur Penggunaan)

### Alur 1: Mencari & Memilih Game Berdasarkan Tipe
1. Pengguna membuka halaman **Beranda** (`index.html`).
2. Pengguna melihat banner promo (jika ada), kolom pencarian, serta **filter/tab 2 kategori game**: **Game Play Store** dan **Game Steam**.
3. Pengguna memilih kategori yang diinginkan (atau mencari nama game langsung), lalu mengklik salah satu logo game.
4. Sistem membuka satu halaman khusus top-up (`order.html`) yang otomatis menampilkan judul, gambar, kolom input data akun, daftar nominal item, dan pilihan pembayaran sesuai game serta tipenya.

### Alur 2: Melakukan Top-Up (Tamu vs Sudah Login)
1. Di halaman top-up, sistem menyesuaikan kolom input sesuai tipe game:
   - **Game Play Store**: Pengguna memasukkan data akun game seperti User ID (dan Zone/Server ID jika game membutuhkannya).
   - **Game Steam**: [Format data akun Steam belum ditentukan — misalnya: Steam ID, username, atau email penerima].
2. Pengguna memilih salah satu nominal item/produk ([Daftar produk per kategori belum ditentukan]).
3. Pengguna memilih metode pembayaran yang tersedia ([Daftar metode pembayaran belum ditentukan]).
4. Pengguna menekan tombol beli/bayar untuk membuat pesanan.
5. Setelah pembayaran selesai, perilaku sistem terbagi menjadi dua:
   - **Jika belum login (Tamu)**: Bukti/ringkasan pesanan beserta ID Pesanan **hanya ditampilkan satu kali** pada layar selesai pembayaran (tidak disimpan sebagai riwayat akun).
   - **Jika sudah login**: Pesanan beserta ID Pesanan **otomatis disimpan ke database** oleh backend dan terhubung ke akun pengguna, sehingga bisa dibuka kembali kapan saja.

### Alur 3: Login (Email / Google), Akses Pencari ID Pesanan & Riwayat
1. Pengguna mencoba mengakses menu **Pencari ID Pesanan**.
   - **Jika belum login**: Halaman tidak dapat dibuka; sistem mengarahkan pengguna ke halaman/pop-up **Login** (atau menampilkan pesan bahwa fitur ini khusus pengguna yang sudah masuk).
2. Di halaman/pop-up Login, pengguna memilih salah satu metode masuk:
   - **Login via Email**: Memasukkan alamat email dan kata sandi (atau mendaftar akun baru — [alur verifikasi email belum ditentukan]).
   - **Login via Google**: Menekan tombol "Masuk dengan Google", lalu memilih akun Google miliknya.
3. Setelah sistem autentikasi (proses verifikasi identitas akun) menyatakan login berhasil, pengguna dapat membuka halaman **Pencari ID Pesanan** serta melihat **riwayat pesanan** miliknya yang tersimpan di database.

## 5. Fitur MVP (Minimum Viable Product)

Fitur inti yang **wajib** ada pada versi rilis pertama (khususnya fokus branch `frontend` yang terintegrasi ke branch `backend`):
- **Bilah Navigasi Sederhana (Navbar)**: Menampilkan dua menu utama, yaitu **Beranda** (untuk mencari game) dan **Pencari ID Pesanan** (terkunci jika belum login), ditambah tombol **Login / Keluar (Logout)**.
- **Sistem Login & Autentikasi**:
  - Tampilan Login menggunakan **Email & Kata Sandi** (beserta pendaftaran akun baru).
  - Tombol Login menggunakan **Akun Google**.
  - Tombol Keluar (Logout).
- **Halaman Beranda dengan 2 Kategori**:
  - Tab/filter pemisah antara **Game Play Store** dan **Game Steam**.
  - Kolom pencarian game dan grid kartu/logo game.
- **Halaman Top-Up Dinamis (1 File untuk Semua Game)**: Satu kerangka halaman khusus (`order.html`) yang isinya otomatis berubah mengikuti game yang diklik pengguna. Di dalamnya terdapat:
  - Formulir input data akun yang menyesuaikan tipe game (Play Store atau Steam).
  - Pilihan nominal item/top-up.
  - Pilihan metode pembayaran.
  - Tombol konfirmasi pembelian.
- **Layar Konfirmasi Pembayaran Sekali Lihat (Pengguna Tamu)**: Menampilkan rincian dan ID Pesanan satu kali setelah transaksi selesai bagi pembeli yang belum login.
- **Halaman Pencari ID Pesanan & Riwayat Akun (Khusus Login)**:
  - Diblokir total bagi pengguna yang belum login.
  - Menampilkan kolom pencarian ID Pesanan dan daftar riwayat transaksi yang tersimpan di database milik akun yang sedang login.
- **Kesiapan Integrasi API**: Menyiapkan struktur pemanggilan data di sisi frontend agar mudah disambungkan dengan endpoint API (jembatan komunikasi data) dari branch `backend` rekan tim.

### Fitur Masa Depan (Ditunda untuk Versi Berikutnya)
- Fitur kode promo/voucher diskon.
- Pengecekan otomatis nickname/username pemain langsung dari ID game.
- Fitur lupa/reset kata sandi otomatis melalui email.
- Halaman panel admin visual khusus untuk mengubah harga, kategori, dan promo tanpa menyentuh database.
- Sistem notifikasi otomatis lewat WhatsApp atau email.
- [Tambahkan fitur lanjutan lainnya jika ada]

## 6. Panduan Logika Aplikasi & Kolaborasi Branch
- **Pembagian Branch GitHub**:
  - Seluruh pekerjaan tampilan antarmuka (HTML, CSS, JavaScript biasa) dikerjakan di branch **`frontend`** dan **tidak mengubah file backend**.
  - Seluruh urusan server, database, autentikasi backend, dan logika penyimpanan transaksi dikerjakan oleh rekan tim di branch **`backend`**.
  - Kedua pihak cukup menyepakati alamat endpoint serta format data (kontrak API) agar saat branch digabungkan (merge), keduanya langsung nyambung tanpa bentrok.
- **Proteksi Halaman Pencari ID Pesanan**: Setiap kali halaman Pencari ID Pesanan dibuka (baik lewat klik navbar maupun mengetik alamat halaman secara langsung), frontend memeriksa status login pengguna. Jika belum login, halaman wajib menolak akses dan mengalihkan pengguna ke tampilan Login.
- **Perbedaan Penyimpanan Pesanan (Tamu vs Login)**:
  - **Saat belum login**: Setelah pembayaran selesai, detail pesanan hanya ditampilkan satu kali di layar browser sebagai bukti transaksi dan tidak disimpan ke riwayat akun.
  - **Saat sudah login**: Frontend mengirim penanda akun pengguna bersama data pesanan ke backend agar transaksi tersimpan di database dan bisa dilihat lagi lewat Pencari ID Pesanan.
- **Pengelompokan 2 Tipe Game**: Setiap data game memiliki penanda kategori (`playstore` atau `steam`). Di Beranda, JavaScript menyaring kartu game sesuai tab kategori yang dipilih.
- **Satu Template Halaman Top-Up**: Saat kartu game diklik di Beranda, browser membawa penanda nama/kode game di alamat halaman (query parameter, yaitu informasi tambahan di belakang alamat URL). Halaman top-up membaca penanda tersebut lalu menampilkan rincian game yang sesuai.
- **Penyesuaian Formulir per Game & Tipe**: Jika game bertipe Play Store dan membutuhkan Server/Zone ID, kolom tambahan ditampilkan; jika tidak, disembunyikan. Jika bertipe Steam, kolom input menyesuaikan kebutuhan transaksi Steam ([rincian field Steam belum ditentukan]).
- **Data Sementara Selama Pengembangan**: Sambil menunggu endpoint dari branch `backend` selesai, branch `frontend` menggunakan data contoh (dummy) agar seluruh tampilan SBEGAMERS bisa diselesaikan lebih dulu.

## 7. Rekomendasi Tech-Stack Gratis (Rp0)
- **Frontend (Branch `frontend`)**: HTML, CSS, dan JavaScript murni — sepenuhnya gratis dan ringan.
- **Hosting Frontend**: Vercel atau GitHub Pages (free tier Rp0 untuk menyajikan halaman HTML/CSS/JS statis secara online).
- **Backend, Database & Auth (Branch `backend`)**: Dikelola penuh oleh rekan tim ([teknologi backend rekan tim belum ditentukan — opsi gratis antara lain Supabase, Firebase, atau serverless function di Vercel]).
- **Manajemen Kode Bersama**: GitHub (paket gratis dengan pemisahan branch `frontend` dan `backend`).
- **Layanan Pembayaran (Payment Gateway)**: [Penyedia pembayaran belum ditentukan — pada tahap uji coba disarankan menggunakan mode sandbox/simulasi gratis]
