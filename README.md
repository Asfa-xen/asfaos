# AsfaOS

Installer desktop grafis berbasis VNC untuk lingkungan hosting panel Linux tanpa akses root host. AsfaOS menjalankan Debian Bookworm Slim melalui PRoot, dengan Openbox sebagai window manager dan TigerVNC sebagai server desktop jarak jauh.

AsfaOS dirancang untuk dipasang dari folder utama panel. Jalankan installer satu kali; proses berikutnya menggunakan konfigurasi dan instalasi yang sudah tersimpan.

## Fitur

- Desktop grafis jarak jauh melalui TigerVNC.
- Debian Bookworm Slim berjalan di dalam PRoot, tanpa memerlukan root host.
- Openbox, panel Tint2, file manager PCManFM, dan terminal LXTerminal.
- Panel informasi CPU/RAM serta widget waktu dan uptime.
- Pengelola jendela dan empat workspace virtual melalui Openbox.
- Live wallpaper video melalui xwinwrap dan mpv jika xwinwrap berhasil dibangun.
- Helper `inroot.sh` untuk menjalankan perintah di dalam lingkungan Debian.

## Aplikasi dan komponen

Komponen desktop:

- Openbox — window manager.
- Tint2 — panel/taskbar.
- PCManFM — file manager dan desktop.
- LXTerminal — terminal.
- TigerVNC — server VNC.
- Conky — widget informasi sistem.

Aplikasi desktop yang dipasang oleh installer:

- Chromium dan Firefox ESR.
- LibreOffice Writer, Calc, dan Impress.
- GIMP dan mpv.
- Mousepad, Xarchiver, Galculator, Evince, dan Viewnior.
- XFCE Screenshooter, Htop, dan Neofetch.

Komponen pendukung yang turut dipasang mencakup DBus X11, curl, wget, Git, nano, Python 3, utilitas X11, tema Arc, ikon Papirus, dan sejumlah font.

## Kebutuhan

- Linux x86_64.
- Koneksi internet selama proses instalasi.
- Ruang disk kosong beberapa GB untuk rootfs Debian dan aplikasi desktop.
- Satu port TCP yang dialokasikan/dibuka oleh panel hosting.
- Panel hosting yang mengizinkan proses Linux berjalan cukup lama.

## Instalasi

Letakkan `asfaos.sh` di folder utama panel, lalu jalankan:

```bash
bash asfaos.sh
```

Pada proses pertama, installer menanyakan tiga pengaturan:

1. **Nama user** — bawaan `asfa`. Ini hanya label yang ditampilkan di taskbar, bukan akun login Linux atau nama pengguna VNC.
2. **Password VNC** — panjang 6–8 karakter. Tekan Enter untuk memakai password lama dari `.vncpass`; bila belum ada password lama, installer membuat password acak.
3. **Port** — bawaan nilai `SERVER_PORT` jika tersedia, atau `10050`. Gunakan port yang memang dialokasikan untuk panel ini.

Jawaban nama user dan port disimpan di `.asfaos.conf`. Password VNC disimpan terpisah di `.vncpass`. Kedua file tersebut bersifat lokal dan tidak boleh diunggah ke repository publik. Contoh password yang disamarkan: `@@@@` (hanya placeholder dokumentasi, bukan password valid untuk dipakai).

Untuk mengubah pengaturan setelah instalasi:

```bash
bash asfaos.sh setup
```

Installer mengunduh proot, rootfs Debian Bookworm Slim, lalu memasang paket aplikasi. Installer juga mencoba mengambil source xwinwrap dari GitHub dan membangunnya; kegagalan xwinwrap tidak menghentikan instalasi, tetapi live wallpaper tidak tersedia.

## Variabel lingkungan

Variabel berikut dibaca oleh skrip desktop `start.sh`:

| Variabel | Fungsi | Nilai bawaan |
|---|---|---|
| `VNC_PASS` | Password VNC; bila tidak diisi, skrip membaca `.vncpass` dan membuat password acak jika file belum berisi nilai. | Dibaca dari `.vncpass` atau dibuat acak |
| `VNC_FPS` | Batas frame rate VNC. | `60` |
| `VNC_GEOMETRY` | Resolusi desktop VNC. | `1280x720` |

Port awal konfigurasi diambil dari `SERVER_PORT` jika variabel itu tersedia; jika tidak, installer menggunakan `10050`.

## Pintasan keyboard

Tombol **Super** adalah tombol Windows/Meta pada keyboard.

| Pintasan | Fungsi |
|---|---|
| `Super + T` | Membuka LXTerminal. |
| `Super + E` | Membuka PCManFM. |
| `Super + D` | Menampilkan/menyembunyikan desktop. |
| `Super + ↑` | Maksimalkan atau pulihkan jendela. |
| `Super + ↓` | Minimalkan jendela. |
| `Super + ←` / `Super + →` | Tempatkan jendela pada setengah kiri/kanan layar. |
| `Alt + Tab` | Berpindah ke jendela berikutnya. |
| `Alt + Shift + Tab` | Berpindah ke jendela sebelumnya. |
| `Alt + F4` | Menutup jendela aktif. |
| `Alt + Space` | Membuka menu jendela. |
| `Ctrl + Alt + tombol panah` | Berpindah workspace. |
| `Shift + Alt + tombol panah` | Memindahkan jendela aktif ke workspace di arah tersebut. |
| `Super + F1` sampai `Super + F4` | Berpindah ke workspace 1–4. |
| `Print` | Membuka XFCE Screenshooter. |

## Helper perintah Debian

Untuk menjalankan perintah di dalam Debian PRoot tanpa membuka terminal desktop, gunakan:

```bash
./inroot.sh 'apt-get install nama-paket'
```

Ganti `nama-paket` dengan nama paket Debian yang ingin dipasang.

## Troubleshooting

- **VNC tidak bisa terhubung:** pastikan port yang dimasukkan sama dengan port yang dialokasikan panel, port TCP tersebut sudah dibuka, dan alamat/port yang digunakan di aplikasi VNC benar.
- **Port bentrok atau server VNC gagal start:** jalankan `bash asfaos.sh setup`, lalu pilih port panel lain yang memang tersedia.
- **Unduhan atau instalasi paket gagal:** periksa koneksi internet dan ruang disk, lalu jalankan kembali `bash asfaos.sh` setelah masalah jaringan atau penyimpanan diperbaiki.
- **Live wallpaper tidak tersedia:** periksa pesan `[WARN] xwinwrap gagal`; fitur ini bergantung pada keberhasilan pengambilan source dan proses build xwinwrap.
- **Lupa password VNC:** jalankan `bash asfaos.sh setup` dan masukkan password baru 6–8 karakter.
- **Desktop terasa berat atau browser menutup sendiri:** kurangi jumlah tab/aplikasi yang dibuka atau sesuaikan `VNC_GEOMETRY` dan `VNC_FPS` dengan sumber daya panel.

## Keamanan dan batasan

- Server VNC dijalankan dengan `-localhost no`, sehingga port VNC menerima koneksi jaringan dan dapat terekspos ke internet jika port panel dibuka. Batasi akses jaringan bila panel menyediakan pengaturan tersebut.
- Password VNC yang diminta installer hanya 6–8 karakter (maksimal 8 karakter pada autentikasi VNC yang digunakan). Ini bukan pengganti perlindungan jaringan.
- Input password dibaca dengan `read` biasa, bukan input tersembunyi; karakter yang diketik dapat terlihat di console.
- Chromium dikonfigurasi dengan opsi `--no-sandbox`. Menjalankan browser tanpa sandbox meningkatkan risiko keamanan, terutama saat membuka situs yang tidak tepercaya.
- Proses di dalam Debian berjalan sebagai `root` semu melalui PRoot (`-0`), bukan sebagai root dengan hak istimewa pada host. Namun, lingkungan tersebut tetap memiliki akses ke resource host yang di-bind ke PRoot, seperti `/dev`, `/proc`, dan `/sys`.
- Konfigurasi audio tidak disediakan. Skrip live wallpaper secara eksplisit menjalankan mpv dengan `--no-audio`.
- Installer mengunduh proot dari `proot.gitlab.io`, rootfs Debian Bookworm Slim dari repository `debuerreotype/docker-debian-artifacts` di GitHub, dan source xwinwrap dari `ujjwal96/xwinwrap` di GitHub. Paket desktop lainnya diunduh melalui repositori APT Debian. Tinjau sumber-sumber tersebut sebelum menjalankan installer.
- Jangan unggah `.vncpass`, `.asfaos.conf`, file `.env`, token, atau kredensial lain ke repository publik.

## Lisensi

Skrip installer dan konfigurasi AsfaOS dalam repository ini dilisensikan di bawah MIT. Lisensi repository ini **tidak** memberikan lisensi atas Debian, PRoot, xwinwrap, TigerVNC, aplikasi desktop, paket Debian, atau software pihak ketiga lainnya; komponen tersebut tetap mengikuti lisensi masing-masing.

## Credit

Dibuat oleh **asfa.dev**.
