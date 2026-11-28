/**
 * Satu-satunya sumber data changelog — dipakai oleh halaman /changelog dan
 * oleh `npm run changelog:generate` untuk menulis ulang CHANGELOG.md.
 * Versi aplikasi (dipakai VersionBadge) selalu mengikuti entri paling atas.
 */

export type ChangeType = "added" | "changed" | "fixed";

export interface ChangeGroup {
  type: ChangeType;
  items: string[];
}

export interface Release {
  version: string;
  date: string; // YYYY-MM-DD
  title: string;
  changes: ChangeGroup[];
}

export const CHANGE_TYPE_LABEL: Record<ChangeType, string> = {
  added: "Ditambahkan",
  changed: "Diubah",
  fixed: "Diperbaiki",
};

/** Terbaru di paling atas. */
export const CHANGELOG: Release[] = [
  {
    version: "1.76.1",
    date: "2026-11-28",
    title: "Halaman Login Hotspot: gambar latar mengecil mengikuti layar HP",
    changes: [
      {
        type: "fixed",
        items: [
          "Mode latar \"Utuh + kabur\" kini juga berlaku di HP tegak: gambar latar mengecil mengikuti lebar layar dan tetap utuh, sisa layar diisi gambar yang sama dalam keadaan kabur. Sebelumnya di HP gambar dipaksa memenuhi layar sehingga terlihat membesar dan terpotong (desain Minimal dan Poster).",
        ],
      },
      {
        type: "changed",
        items: [
          "Halaman login baru memakai \"Utuh + kabur\" sebagai pilihan latar bawaan. Halaman yang sudah tersimpan tetap memakai pilihan lamanya; pilih \"Utuh + kabur\" di bagian Latar agar gambar mengikuti ukuran layar.",
        ],
      },
    ],
  },
  {
    version: "1.76.0",
    date: "2026-11-24",
    title: "Halaman Login Hotspot: tombol Coba gratis",
    changes: [
      {
        type: "added",
        items: [
          "Bagian baru Coba gratis di editor Halaman Login Hotspot. Bisa dinyalakan dan dimatikan, bawaannya mati. Pengunjung bisa internetan sebentar tanpa voucher lewat login trial RouterOS, satu kali per perangkat dalam jeda yang ditentukan.",
          "Tulisan tombol dan keterangannya bisa diganti. Lama coba gratis (mis. 30 menit) dan jeda sebelum boleh mencoba lagi (mis. 1 hari) bisa dipilih, dan keterangan seperti \"Gratis 30 menit, sekali per hari\" dibuat otomatis bila dikosongkan.",
          "Perintah untuk mengaktifkan login trial di profil hotspot router disediakan siap salin, dan ikut tercantum di PETUNJUK-UPLOAD.txt di dalam hotspot.zip.",
        ],
      },
      {
        type: "changed",
        items: [
          "Tautan kecil \"Coba gratis klik di sini\" diganti tombol yang jelas di bawah tombol Login, di desain Minimal maupun Poster. Pindah dari bagian Mode login ke bagian Coba gratis sendiri.",
        ],
      },
    ],
  },
  {
    version: "1.75.0",
    date: "2026-11-18",
    title: "Halaman Login Hotspot: banner",
    changes: [
      {
        type: "added",
        items: [
          "Bagian baru Banner di editor Halaman Login Hotspot. Unggah satu gambar untuk promo, info paket, atau pengumuman (ideal 1200 × 400 px, maksimal 300 KB), dan gambarnya ikut masuk ke hotspot.zip sebagai banner.jpg/png.",
          "Letak banner bisa dipilih: di atas form, di bawah nama, atau di bawah tombol Login. Berlaku untuk desain Minimal dan Poster.",
          "Ukuran banner bisa diatur: lebar 30–100% dari kartu form, tinggi otomatis mengikuti gambar atau tetap 40–400 px (penuh atau utuh), serta kelengkungan sudut. Di HP, tinggi banner dibatasi agar form login tetap terlihat.",
        ],
      },
    ],
  },
  {
    version: "1.74.0",
    date: "2026-11-18",
    title: "Form Setting Mikrotik: link form untuk pelanggan",
    changes: [
      {
        type: "added",
        items: [
          "Menu baru Form Setting Mikrotik (/form-setting). Admin membuat link pribadi lalu mengirimnya ke pelanggan, langsung dari tombol Salin atau WhatsApp.",
          "Pelanggan mengisi form tanpa login. Peruntukan Hotspot, PPPoE, atau Hotspot + PPPoE: type MikroTik (bisa dicari), nama usaha/voucher, email aktif, nomor telepon admin, dan template login page. Peruntukan Kantor: type MikroTik, email aktif, dan penjelasan kebutuhan. Isian bisa diubah selama belum ditandai selesai.",
          "Dari isian pelanggan, script Setup Mikrotik Baru dibuat otomatis sesuai port perangkatnya, lengkap dengan password admin router acak. Admin tinggal menyalin script, mengunduh .rsc, atau menyesuaikannya dulu di Setup Mikrotik Baru.",
          "Login page hotspot memakai template pilihan pelanggan, dengan nama usaha dan tombol WhatsApp yang sudah terpasang. Bisa langsung diunduh sebagai hotspot.zip atau disesuaikan dulu di Halaman Login Hotspot.",
        ],
      },
    ],
  },
  {
    version: "1.73.1",
    date: "2026-11-14",
    title: "Network Monitoring: port API bebas (port forwarding)",
    changes: [
      {
        type: "fixed",
        items: [
          "Perangkat dengan port API hasil port forwarding (mis. 6006) kini bisa ditambahkan. Sebelumnya collector hanya menerima 8728 dan 8729. Port bisa dibatasi lagi bila perlu lewat NM_ALLOWED_PORTS di server; pembatasan alamat (IP publik atau NM_ALLOWED_NETWORKS) tetap berlaku.",
        ],
      },
    ],
  },
  {
    version: "1.73.0",
    date: "2026-11-14",
    title: "Network Monitoring: collector, Analisa MikroTik, tampilan Perangkat",
    changes: [
      {
        type: "added",
        items: [
          "Tab Monitoring di Network Engineer menjadi Network Monitoring, dengan menu Ringkasan, Perangkat, Gangguan, dan Konfigurasi. Halaman Perangkat punya pencarian, filter site, chip status (Online, Peringatan, Down, Data Tidak Tersedia), dan tab jenis yang bisa dipakai bersamaan, gangguan aktif di atas daftar, List View di desktop, serta kartu ringkas di HP.",
          "Collector terpisah dari web (scripts/nm-collector.mts, PM2 generator-mikrotik-nm). Collector memeriksa MikroTik tiap 60 detik lewat RouterOS API read-only: keterjangkauan, uptime, CPU, RAM, status dan trafik WAN dari selisih counter (tahan reset dan reboot), serta jumlah sesi PPPoE dan Hotspot.",
          "Tab Analisa di detail MikroTik dengan tiga aturan yang ambangnya bisa diatur: CPU tinggi, WAN link down, dan sesi PPPoE turun. Setiap temuan menampilkan nilai pemicu, sampel pendukung, grafik, langkah pengecekan, dan waktu pulih.",
          "Status router tidak terjangkau, gagal mengambil metrik, dan data kedaluwarsa (termasuk saat collector berhenti) dibedakan. Status WAN ditulis \"belum terverifikasi\" selama router tidak terjangkau.",
          "Mode demo berisi data simulasi yang diberi label jelas.",
        ],
      },
      {
        type: "changed",
        items: [
          "Grafik langsung dari browser yang lama tetap ada sebagai \"Pantau langsung\".",
          "Koneksi API-SSL collector memvalidasi sertifikat (CA tepercaya atau fingerprint SHA-256). Target dibatasi ke port dan subnet yang diizinkan (NM_ALLOWED_PORTS, NM_ALLOWED_NETWORKS).",
        ],
      },
    ],
  },
  {
    version: "1.72.0",
    date: "2026-11-14",
    title: "Dashboard Admin: pemakaian modul per hari",
    changes: [
      {
        type: "added",
        items: [
          "Pemakaian modul di Dashboard Admin: jumlah modul dibuka hari ini, 7 hari, 30 hari, dan sepanjang masa; grafik total per hari selama 30 hari; dan tabel per modul berisi hari ini, 7 hari, 30 hari, total, serta garis tren 30 hari. Tanggal memakai WIB.",
          "Hitungan harian baru (tabel menu_usage_daily) mulai tercatat setelah update ini; hitungan total yang sudah ada tetap dipakai untuk kolom Total. Tetap tanpa data pribadi.",
        ],
      },
    ],
  },
  {
    version: "1.71.1",
    date: "2026-11-12",
    title: "Simulasi Rack Server: hapus perangkat langsung di rack",
    changes: [
      {
        type: "added",
        items: [
          "Tombol hapus langsung di rack: di tampilan 2D muncul tombol merah di samping perangkat yang dipilih (juga tombol Delete di keyboard), di tampilan 3D muncul kotak nama perangkat dengan tombol Hapus di pojok kiri atas.",
          "Setelah menghapus muncul pemberitahuan dengan tombol Batalkan: perangkat kembali ke posisinya beserta kabel yang portnya masih kosong.",
        ],
      },
    ],
  },
  {
    version: "1.71.0",
    date: "2026-11-12",
    title: "Simulasi Rack Server: patch cord, patch panel, dan perangkat multi-brand",
    changes: [
      {
        type: "added",
        items: [
          "Perangkat asli multi-brand lengkap dengan port dan penamaannya: MikroTik (CCR2004, CCR2116, CCR2216, CCR1036, RB1100, RB4011, CRS326, CRS354, CRS317, CRS518), Cisco Catalyst 2960X/9200L/9300, Juniper EX2300/MX204, Huawei S5735, Ubiquiti UDM-Pro/USW-Pro, TP-Link Omada, Dell PowerEdge R650/R750, HPE ProLiant DL360/DL380, Synology RackStation, dan APC Smart-UPS. Daftar perangkat bisa difilter per merek dan dicari.",
          "Patch panel Cat6 24/48 port (termasuk 48 port HD 1U) dan ODF fiber 12/24/48/96 core dengan adaptor LC duplex.",
          "Simulasi patch cord: pilih dua port dari daftar, atau klik port di panel perangkat terpilih. Jenis kabel (UTP Cat6, fiber, DAC) dan warna dipilih otomatis atau manual; port yang tidak cocok ditolak (mis. RJ45 ke fiber, PON selain ke ODF), dan diberi catatan bila butuh modul SFP RJ45, transceiver, atau beda kecepatan.",
          "Panjang patch cord dihitung dari jalur lewat cable manager samping (termasuk ke port belakang server) dan dibulatkan ke ukuran standar 0,3–30 m; bisa dipilih sendiri, dengan peringatan bila terlalu pendek. Ringkasan kebutuhan kabel per jenis, panjang, dan warna ikut di teks yang disalin.",
          "Port tampil di muka perangkat pada 2D dan 3D (RJ45, sangkar SFP/QSFP, adaptor LC, PON), berwarna sesuai kabelnya; port server dan NAS ada di muka belakang. Kabel tampil sebagai garis di 2D dan tabung di 3D, dan bisa disembunyikan dengan tombol Kabel.",
          "Port perangkat custom bisa diatur sendiri (jenis, jumlah, awalan nama, nomor awal, letak depan/belakang).",
        ],
      },
    ],
  },
  {
    version: "1.70.0",
    date: "2026-11-12",
    title: "Simulasi Rack Server: jenis rak dan katalog ukuran",
    changes: [
      {
        type: "added",
        items: [
          "Jenis rak: rak tertutup (close rack / cabinet), rak dinding (wall mount), open rack 4 tiang, dan open rack 2 tiang, masing-masing dengan penjelasan singkat.",
          "Katalog ukuran per jenis: rak dinding 6U–20U (450/500/600 mm), rak tertutup 20U–47U (lebar 600/800, dalam 800/1000/1200 mm), open rack 4-post 15U–47U, dan 2-post 15U–45U, lengkap dengan beban maksimal. Memilih ukuran mengisi tinggi, lebar, kedalaman, dan beban; semuanya masih bisa diubah sendiri.",
          "Dimensi luar rak (lebar × dalam × tinggi dalam mm) tampil di panel Rack, di atas rak, dan di teks yang disalin.",
          "Tampilan 3D mengikuti jenisnya: rak tertutup dengan pintu depan-belakang, rak dinding tergantung di dinding dengan pintu depan, open rack 4-post tanpa pintu dan panel, open rack 2-post dengan dua tiang dan kaki. Lebar 800 mm tampil lebih lebar.",
          "Peringatan per jenis: perangkat menonjol dari rel open rack 4-post, perangkat lebih dalam dari 450 mm atau lebih berat dari 20 kg di rak 2-post tanpa shelf, dan perangkat yang mentok dinding di rak dinding.",
        ],
      },
    ],
  },
  {
    version: "1.69.2",
    date: "2026-11-12",
    title: "Perintah update satu baris di server",
    changes: [
      {
        type: "added",
        items: [
          "scripts/update_generatormikrotik.sh: update di server cukup dengan `cd /www/wwwroot/generator_mikrotik && bash scripts/update_generatormikrotik.sh` (sama seperti update.sh).",
        ],
      },
    ],
  },
  {
    version: "1.69.1",
    date: "2026-11-12",
    title: "Deploy sekali klik dari laptop",
    changes: [
      {
        type: "added",
        items: [
          "deploy.cmd / deploy.ps1: push branch aktif ke main (hanya fast-forward) lalu menjalankan update.sh di server lewat SSH. Alamat server ditanyakan sekali dan disimpan lokal; -SetupKey memasang kunci SSH supaya tidak perlu password, -NoPush hanya menjalankan update di server.",
        ],
      },
    ],
  },
  {
    version: "1.69.0",
    date: "2026-11-12",
    title: "Simulasi Rack Server: tampilan 3D dan kedalaman rack",
    changes: [
      {
        type: "added",
        items: [
          "Tampilan 3D: tombol 2D · Edit / 3D di atas rack. Rack bisa diputar, di-zoom, dan dilihat dari depan, samping, belakang, atau miring; pintu depan kaca dan pintu belakang bisa dibuka, panel samping bisa disembunyikan, dan klik perangkat untuk memilih dan mengubahnya. Tampilan bisa disimpan sebagai gambar PNG.",
          "Kedalaman rack bisa dipilih (450–1200 mm, atau ukuran lain 250–1500 mm), dan setiap perangkat punya kedalaman sendiri dengan nilai bawaan sesuai jenisnya.",
          "Peringatan bila perangkat lebih dalam dari ruang rack (pintu belakang tidak bisa ditutup) atau sisa ruang kabel di belakangnya kurang dari 100 mm. Kedalaman ikut tampil di daftar perangkat dan teks yang disalin.",
        ],
      },
    ],
  },
  {
    version: "1.68.0",
    date: "2026-11-11",
    title: "Menu baru: Simulasi Rack Server",
    changes: [
      {
        type: "added",
        items: [
          "Simulasi Rack Server (/rack-server, grup Alat): pilih tinggi rack 6U–47U, lalu tambahkan router, switch, OLT, server, storage, UPS, PDU, patch panel, cable manager, shelf, KVM, blank panel, atau perangkat custom. Klik untuk menambah atau seret ke posisi; perangkat di rack bisa digeser dengan mouse, sentuhan, atau tombol panah.",
          "Ringkasan langsung: ruang terpakai, total daya dan arus, panas (BTU/jam), berat terhadap beban maksimal rack, dan beban UPS; peringatan bila melebihi kapasitas listrik, UPS, atau beban rack, dan bila perangkat berat ada di bagian atas.",
          "Daftar perangkat dari atas ke bawah yang bisa disalin, Ekspor/Impor desain sebagai berkas .json, dan Cetak. Desain tersimpan di browser; tidak perlu login.",
        ],
      },
    ],
  },
  {
    version: "1.67.1",
    date: "2026-11-05",
    title: "Manajemen VPN jadi aplikasi sendiri",
    changes: [
      {
        type: "changed",
        items: [
          "Akun VPN, Server VPN, dan Paket dipindah dari tab di Script VPN & Mikhmon Online ke aplikasi baru Manajemen VPN (/vpn-radius) dengan menu sendiri di beranda. Script VPN & Mikhmon Online kembali seperti semula.",
          "Menu Manajemen VPN untuk sementara hanya terlihat admin; nama, grup, dan aksesnya bisa diatur di Dashboard Admin seperti menu lain.",
        ],
      },
    ],
  },
  {
    version: "1.67.0",
    date: "2026-11-05",
    title: "VPN RADIUS: server VPN, paket, dan akun VPN",
    changes: [
      {
        type: "added",
        items: [
          "Menu Script VPN mendapat tab baru untuk admin: Akun VPN, Server VPN, dan Paket. Tab Link script yang lama tidak berubah.",
          "Server VPN (Mikrotik CHR): domain, IP publik, subnet tunnel, gateway, protokol, dan kapasitas. Tombol Script CHR membuat script sekali tempel untuk mendaftarkan FreeRADIUS di CHR.",
          "Paket VPN: harga, masa aktif, batas upload/download, kuota port-forward, maksimal akun per pelanggan, dan server yang boleh dipilih.",
          "Akun VPN didaftarkan admin untuk pelanggan: IP tunnel dibagikan otomatis dan tetap, password disimpan terenkripsi beserta hash NT untuk RADIUS, status (menunggu/aktif/ditangguhkan), masa aktif, tanda online, dan script client siap tempel.",
          "Konfigurasi Docker FreeRADIUS di deploy/radius beserta panduan pemasangan dan uji tahap 1.",
        ],
      },
    ],
  },
  {
    version: "1.66.0",
    date: "2026-11-04",
    title: "Network Engineer: nama baru, skill dimuat setiap chat dibuka",
    changes: [
      {
        type: "changed",
        items: [
          "AI Mikrotik Engineer berganti nama menjadi Network Engineer (menu, judul halaman, dan sebutan AI di chat). Judul menu yang sudah diganti sendiri oleh admin tidak diubah.",
          "Setiap chat dibuka — halaman dimuat, chat baru, membuka riwayat, atau ganti Mikrotik — skill aktif dimuat ulang dari sumbernya (skills.sh/GitHub), jadi AI selalu memakai isi skill terbaru. Pesan pertama menunggu pemuatan selesai. Bila sumbernya gagal diambil, salinan tersimpan tetap dipakai dan ada pemberitahuan.",
        ],
      },
    ],
  },
  {
    version: "1.65.3",
    date: "2026-11-06",
    title: "AI Engineer: Base URL custom tahan DNS rebinding",
    changes: [
      {
        type: "fixed",
        items: [
          "Alamat IP dari Base URL custom kini diperiksa tepat saat koneksi dibuat, bukan hanya sebelumnya, sehingga domain yang mengganti jawaban DNS-nya ke alamat internal server (DNS rebinding) ditolak.",
          "Jawaban dari Base URL custom dibatasi 5 MB.",
        ],
      },
    ],
  },
  {
    version: "1.65.2",
    date: "2026-11-06",
    title: "AI Engineer: penjaga alamat dan password router diperketat",
    changes: [
      {
        type: "fixed",
        items: [
          "Pemeriksaan alamat lokal kini mengenali semua bentuk IPv6 yang membawa alamat IPv4 (mis. ::ffff:7f00:1, NAT64 64:ff9b::, 6to4 2002::) serta multicast IPv6, sehingga tidak bisa dipakai untuk menjangkau jaringan internal server.",
          "Password router tersimpan hanya dipakai ulang (isian password dikosongkan) bila alamat, port, dan username tidak berubah — saat Test koneksi maupun saat menyimpan. Bila berubah, password wajib diisi lagi.",
          "Base URL custom pada penyedia AI tidak lagi mengikuti pengalihan (redirect) ke alamat lain.",
        ],
      },
    ],
  },
  {
    version: "1.65.1",
    date: "2026-11-06",
    title: "Login Page Hotspot: khusus admin, gambar divalidasi",
    changes: [
      {
        type: "fixed",
        items: [
          "Login Page Hotspot (pesanan lisensi) kini khusus admin: daftar, simpan, terbitkan kunci, pratinjau, dan unduh menolak akun biasa di sisi server, dan akun biasa yang membuka /login-page-hotspot diarahkan ke beranda.",
          "Logo dan latar pesanan hanya diterima sebagai gambar data URI base64; isian lain dianggap kosong.",
          "Pratinjau halaman login dijalankan dalam iframe sandbox, sehingga skrip di dalamnya tidak bisa mengakses sesi situs.",
        ],
      },
    ],
  },
  {
    version: "1.65.0",
    date: "2026-11-06",
    title: "AI Engineer: API dan SSH bisa aktif bersamaan, dipilih saat chat",
    changes: [
      {
        type: "changed",
        items: [
          "Satu Mikrotik kini bisa memakai API dan SSH sekaligus, masing-masing dengan port sendiri (username dan password sama). Form menyediakan kotak API dan SSH, serta Jalur bawaan bila keduanya aktif.",
          "Di halaman Chat muncul pilihan API | SSH di samping nama Mikrotik; pilihan menentukan jalur untuk membaca dan menjalankan perintah, diingat per Mikrotik, dan AI diberi tahu jalur yang sedang dipakai.",
          "Test koneksi tersedia terpisah untuk API dan SSH. Monitoring tetap memakai API untuk grafik trafik bila API aktif.",
          "Router yang sebelumnya hanya SSH otomatis dipindah ke pengaturan baru (port SSH, API nonaktif).",
        ],
      },
    ],
  },
  {
    version: "1.64.0",
    date: "2026-11-05",
    title: "AI Engineer: koneksi Mikrotik lewat SSH",
    changes: [
      {
        type: "added",
        items: [
          "Tiap Mikrotik bisa dipilih koneksinya: API (bawaan) atau SSH (port 22). Pilihan ada di form tambah/ubah Mikrotik; Test koneksi, status, dan chat bekerja untuk keduanya.",
          "Lewat SSH, perintah dijalankan sebagai CLI RouterOS apa adanya, sehingga /export (otomatis hide-sensitive) dan filter print lengkap bisa dipakai AI.",
          "Perintah SSH dibatasi ketat: wajib diawali /, tanpa skrip (:), titik koma, $, { }, atau sub-perintah selain [find …]; perintah yang berjalan terus (follow, torch, sniffer, monitor tanpa once) ditolak; ping dibatasi 4 kali. Aturan persetujuan perubahan dan perintah berisiko sama dengan API.",
        ],
      },
      {
        type: "changed",
        items: ["Router dengan koneksi SSH di Monitoring hanya menampilkan status dan info dasar (identity, versi, CPU, uptime); grafik trafik hanya untuk koneksi API."],
      },
    ],
  },
  {
    version: "1.63.0",
    date: "2026-11-04",
    title: "AI Engineer: test API key & model, monitoring lebih ringkas",
    changes: [
      {
        type: "added",
        items: ["Koneksi AI: tombol Test API key & model mengirim satu pesan pendek ke penyedia dan menampilkan hasil serta waktunya, atau pesan galat penyedia bila key, model, atau kuota bermasalah."],
      },
      {
        type: "changed",
        items: [
          "Monitoring: ringkasan di atas daftar router (Tersambung, Download, Upload, CPU tertinggi, Perlu perhatian) dihapus.",
          "Detail Mikrotik: tabel seluruh interface dihapus; grafik trafik per interface tetap ada.",
          "Menu atas tidak lagi menampilkan angka jumlah (Monitoring, Mikrotik, Memori, Skill).",
        ],
      },
    ],
  },
  {
    version: "1.62.0",
    date: "2026-11-04",
    title: "AI Engineer: memori per Mikrotik",
    changes: [
      {
        type: "added",
        items: [
          "Menu Memori: tiap Mikrotik punya catatan dan jejak perubahan sendiri yang dikirim ke AI, sehingga AI ingat hal yang sudah dilakukan walau chat baru dibuka. Bisa dimatikan, dan catatan bisa ditambah atau dihapus manual.",
          "Setiap perintah pengubah konfigurasi yang berhasil dijalankan dicatat otomatis (waktu dan perintah); perintah baca tidak dicatat.",
          "AI bisa menyimpan fakta penting lewat blok ```memori di akhir jawabannya (mis. peran interface, keputusan desain); blok itu tidak tampil sebagai kode dan muncul sebagai pemberitahuan singkat.",
        ],
      },
    ],
  },
  {
    version: "1.61.0",
    date: "2026-11-03",
    title: "AI Engineer: penanda skill aktif di chat",
    changes: [
      {
        type: "added",
        items: [
          "Baris kontrol chat menampilkan jumlah skill aktif yang dikirim ke AI (\"Skill: 2 aktif\"); klik untuk membuka menu Skill, arahkan kursor untuk melihat namanya.",
          "Bila server membuang skill karena melewati batas jumlah atau karakter, penanda berubah kuning (\"Skill: 1/2 terkirim\") dan menyebut skill yang tidak terkirim.",
        ],
      },
    ],
  },
  {
    version: "1.60.2",
    date: "2026-11-02",
    title: "Perbaikan build produksi",
    changes: [
      {
        type: "fixed",
        items: [
          "Build di server gagal karena font Roboto dari Google (Turbopack: next/font/google queries have exactly one entry). Font itu tidak terpakai, jadi dihapus; tampilan memakai font sistem seperti sebelumnya.",
        ],
      },
    ],
  },
  {
    version: "1.60.1",
    date: "2026-11-01",
    title: "Script VPN: info login Member Area Mikrosetting di paling atas",
    changes: [
      {
        type: "added",
        items: [
          "Halaman script pelanggan menampilkan kartu Login Member Area Mikrosetting di paling atas: link app.mikrosetting.com, user sesuai email pelanggan, password sesuai password pelanggan.",
        ],
      },
    ],
  },
  {
    version: "1.60.0",
    date: "2026-10-30",
    title: "AI Engineer: tampilan lebih sederhana ala Odoo, satu chat satu Mikrotik",
    changes: [
      {
        type: "changed",
        items: [
          "Menu (Chat, Monitoring, Mikrotik, Koneksi AI, Skill) pindah ke bilah ungu di atas seperti menu bagian Odoo; baris kontrol hanya berisi tombol Tambah Mikrotik, breadcrumb dengan pilihan Mikrotik, dan Baca otomatis.",
          "Chip API key dan skill dihapus dari header; peringatan API key belum diisi tampil di halaman chat.",
          "Satu chat hanya untuk satu Mikrotik: membuka chat lama otomatis memilih routernya, perintah ditolak bila chat bukan milik router yang aktif, dan AI diinstruksikan tidak membahas atau menjalankan perintah untuk router lain.",
        ],
      },
    ],
  },
  {
    version: "1.59.0",
    date: "2026-10-30",
    title: "AI Engineer: chat per Mikrotik, Download/Upload terpisah, test koneksi API",
    changes: [
      {
        type: "added",
        items: [
          "Test koneksi API langkah demi langkah (alamat, port TCP, login, baca data) dengan waktu tiap langkah dan saran perbaikan; tersedia di tiap router dan di form tambah/ubah.",
        ],
      },
      {
        type: "changed",
        items: [
          "Tiap Mikrotik punya riwayat chat sendiri: memilih router otomatis membuka chat router itu, dan riwayat lama dipindahkan ke router aktif.",
          "Monitoring memisahkan Download (Rx) dan Upload (Tx): grafik, warna, dan skala sendiri; total ringkasan memakai interface tersibuk agar tidak terhitung dua kali.",
          "Tampilan chat mengikuti AI Network Engineer wyn: kolom tengah, status awal terpusat, dan catatan sistem di tengah.",
        ],
      },
    ],
  },
  {
    version: "1.58.1",
    date: "2026-10-30",
    title: "AI Engineer: perintah baca tidak lagi ditolak sebagai perubahan konfigurasi",
    changes: [
      {
        type: "fixed",
        items: [
          "Perintah print yang gagal diurai (mis. filter regex pada /log print) dulu dianggap perubahan konfigurasi sehingga seluruh kelompok perintah ditolak; kini tetap dianggap baca dan galatnya dilaporkan per baris.",
          "print mendukung filter regex nama~\"pola\" (mis. /log print where message~\"dhcp|keepalive\"); disaring di sisi aplikasi.",
        ],
      },
    ],
  },
  {
    version: "1.58.0",
    date: "2026-10-30",
    title: "AI Mikrotik Engineer: menu atas, tambah Mikrotik, monitoring banyak router",
    changes: [
      {
        type: "added",
        items: [
          "Menu atas di AI Mikrotik Engineer: Chat, Monitoring, Mikrotik, Koneksi AI, dan Skill, plus tombol Tambah Mikrotik yang selalu terlihat.",
          "Monitoring untuk banyak router: ringkasan (jumlah tersambung, trafik total, CPU tertinggi, perlu perhatian), kartu per router, filter Semua/Tersambung/Bermasalah, pencarian, dan rincian per router.",
        ],
      },
      {
        type: "changed",
        items: [
          "Panel Pengaturan di samping dihapus; isinya pindah ke tab Mikrotik, Koneksi AI, dan Skill. Form tambah/ubah Mikrotik tampil di atas daftar.",
          "Router dibaca bersamaan (maks. 4) sehingga monitoring puluhan router tetap cepat.",
        ],
      },
    ],
  },
  {
    version: "1.57.2",
    date: "2026-10-30",
    title: "Perbaikan AI Engineer untuk model OpenAI terbaru",
    changes: [
      {
        type: "fixed",
        items: ["AI Mikrotik Engineer: galat 400 \"max_tokens is not supported\" pada model OpenAI terbaru; kini memakai max_completion_tokens."],
      },
    ],
  },
  {
    version: "1.57.1",
    date: "2026-10-30",
    title: "Beranda lebih bersih",
    changes: [
      {
        type: "changed",
        items: ["Beranda hanya menampilkan daftar aplikasi: cuplikan script, tiga kartu keunggulan, dan footer dihapus."],
      },
    ],
  },
  {
    version: "1.57.0",
    date: "2026-10-29",
    title: "Konsep aplikasi/modul ala Odoo, Dashboard Admin tanpa sidebar, AI Engineer ala wyn",
    changes: [
      {
        type: "changed",
        items: [
          "Menu diubah menjadi konsep aplikasi/modul: tiap halaman punya pengalih aplikasi (ikon grid) di kiri bilah atas yang membawa ke peluncur, diikuti nama aplikasinya, seperti Odoo. Tombol Menu lama dihapus. Peluncur kini datar tanpa judul grup (urutan tetap mengikuti pengaturan admin), dan istilah Menu di Dashboard Admin dan pesan akses diganti Aplikasi.",
          "Dashboard Admin mengikuti aplikasi Pengaturan Odoo: sidebar kiri dihapus karena navigasi antarbagian sudah ada di bilah atas (menu bagian bisa digeser di layar kecil), isi pengaturan memakai lebar penuh, dan Situs & Menu menjadi Situs & Aplikasi.",
        ],
      },
      {
        type: "added",
        items: [
          "AI Mikrotik Engineer disamakan dengan fitur AI Network Engineer di wyn (berdasarkan CSS dan JavaScript publik wyn): perubahan konfigurasi dari AI tampil sebagai kartu Rencana perubahan dengan tingkat risiko rendah/sedang/tinggi, daftar perintah, dan tombol Setujui & terapkan atau Tolak. Saat disetujui, backup dibuat di router lebih dulu (/system backup save, bisa dimatikan) lalu perubahan diterapkan dan hasilnya dianalisis AI; rencana berisiko tinggi butuh centang pengertian.",
          "Aksi cepat Pemeriksaan lengkap router (identity, resource, interface, IP/route, DHCP, firewall/NAT, log) dan semua saran pertanyaan langsung terkirim saat diklik. Penyedia AI dipilih lewat tombol radio dan model lewat daftar pilihan dengan opsi model sendiri. Pemberitahuan toast untuk salin, penerapan, dan galat; pesan galat per kode HTTP (login berakhir, terlalu banyak pesan, server terlalu lama); indikator proses AI sedang memeriksa router.",
        ],
      },
    ],
  },
  {
    version: "1.56.0",
    date: "2026-10-29",
    title: "Tampilan seluruh aplikasi disamakan dengan wyn.mikrosetting.com",
    changes: [
      {
        type: "changed",
        items: [
          "Warna dan token mengikuti CSS wyn: ungu utama #71639e (hover #5a4f7f), latar halaman abu muda #f8f9fa dengan permukaan putih, teks #212529, abu #6c757d, garis #ced4da/#dee2e6, aksen biru #0180a5, hijau #008818, merah #d23f3a, kuning #9a6b01, sudut 4px, dan font sistem (-apple-system, Segoe UI, Roboto). Tema gelap ikut diselaraskan dengan ungu yang sama.",
          "Bilah navigasi kembali ungu #71639e setinggi 46px dengan tulisan putih seperti wyn (sebelumnya putih), berlaku di semua halaman.",
          "Beranda menjadi peluncur aplikasi wyn: latar abu muda, sapaan di tengah, dan ikon aplikasi solid 68px berpojok 16px dengan garis bawah gelap tipis serta nama di bawahnya (3 kolom di HP, otomatis di layar lebar). Lencana kunci menandai menu yang perlu login.",
        ],
      },
    ],
  },
  {
    version: "1.55.0",
    date: "2026-10-29",
    title: "AI Mikrotik Engineer: Mikrotik tersimpan di akun dan status tersambung/offline otomatis",
    changes: [
      {
        type: "added",
        items: [
          "Tambah Mikrotik disimpan di server per akun pengguna (tabel baru ai_routers): nama, IP publik atau domain, port, TLS, username, dan password. Password dienkripsi AES-256-GCM, tidak pernah dikirim kembali ke browser, dan router milik pengguna lain tidak bisa diakses. Tersedia tombol Uji koneksi sebelum menyimpan; saat mengubah, password boleh dikosongkan agar tetap memakai yang lama.",
          "Status tersambung atau tidak untuk semua Mikrotik diperiksa otomatis saat halaman dibuka dan tiap menit, juga lewat Periksa/Periksa semua. Statusnya: Tersambung (dengan waktu respons ms, identity, versi RouterOS, board, dan CPU), Offline (port ditolak atau tidak terjangkau), Tidak merespons (waktu habis), Login gagal, atau Alamat ditolak. Lencana tampil di daftar router, pilihan router aktif di atas chat, dan baris status di tab Monitoring beserta alasan kegagalannya.",
          "Tab Monitoring otomatis memantau semua router yang online tanpa perlu menekan Hubungkan. Router yang dipakai sebelumnya (disimpan di browser) diimpor otomatis ke akun satu kali.",
        ],
      },
      {
        type: "changed",
        items: [
          "Perintah dan monitoring kini memakai routerId milik pengguna; kredensial router tidak lagi dikirim dari browser pada setiap permintaan. Menambah tema warna ok (hijau) untuk lencana tersambung.",
        ],
      },
    ],
  },
  {
    version: "1.54.0",
    date: "2026-10-29",
    title: "AI Mikrotik Engineer: monitoring, banyak router, semua model; tampilan lebih rapi",
    changes: [
      {
        type: "added",
        items: [
          "Tab Monitoring di AI Mikrotik Engineer: pembacaan langsung tiap 3/5/10/30 detik untuk semua router yang tersambung. Menampilkan CPU, memori, penyimpanan, suhu dan tegangan (bila ada sensor), jumlah hotspot aktif, PPP aktif, lease DHCP, dan koneksi firewall, grafik trafik unduh/unggah per interface, serta tabel semua interface dengan Rx/Tx. Bisa dijeda.",
          "Bisa menambah beberapa Mikrotik: daftar router (nama, IP publik/domain, port, TLS, username) dengan tombol Hubungkan, Putuskan, Ubah, dan Hapus. Router bertanda aktif menjadi sasaran perintah dari chat dan bisa diganti lewat pilihan di atas chat. Password tidak disimpan kecuali dicentang Simpan password. Pengaturan satu-router versi lama dipindahkan otomatis.",
          "Tombol Muat semua model memuat seluruh model yang tersedia untuk API key pada penyedia terpilih (Anthropic, OpenAI, Gemini, OpenRouter, DeepSeek, Groq, dan penyedia kompatibel OpenAI). Daftar tersimpan di browser dan dipakai sebagai saran pada kolom model.",
        ],
      },
      {
        type: "changed",
        items: [
          "Dashboard Admin disamakan dengan aplikasi Pengaturan Odoo Enterprise: menu bagian di bilah atas, sidebar dengan ikon berwarna tiap menu dan penanda aktif, serta breadcrumb di panel kontrol.",
          "Beranda dan chat tidak lagi serba di tengah: sapaan, judul grup, ikon aplikasi, dan pesan chat kini rata kiri memakai lebar layar.",
        ],
      },
    ],
  },
  {
    version: "1.53.0",
    date: "2026-10-29",
    title: "Tampilan seluruh aplikasi disamakan dengan Odoo 17 Enterprise",
    changes: [
      {
        type: "changed",
        items: [
          "Bilah navigasi kini putih dengan garis tipis di bawah seperti Odoo Enterprise (sebelumnya ungu), lengkap dengan ikon grid aplikasi di kiri pada beranda dan Dashboard Admin. Berlaku di semua halaman, baik tema terang maupun gelap.",
          "Beranda menjadi menu aplikasi Odoo Enterprise: latar ungu bergradasi memenuhi layar, bilah navigasi transparan, dan tiap menu berupa ikon aplikasi kotak membulat berwarna dengan nama di bawahnya, tersusun di tengah per grup. Keterangan, jumlah pemakaian, dan status menu pindah ke tooltip; lencana kunci menandai menu yang perlu login. Sapaan, tombol CTA, cuplikan, dan keunggulan tetap mengikuti pengaturan admin.",
          "Kolom isian bergaya form Odoo: hanya garis bawah dengan latar transparan, garis menebal berwarna ungu saat fokus. Tombol memakai sudut kecil Odoo; tombol utama ungu solid dengan hover menggelap, tombol sekunder putih berpinggir tipis.",
        ],
      },
    ],
  },
  {
    version: "1.52.0",
    date: "2026-10-29",
    title: "AI Mikrotik Engineer: tampilan chat disamakan dengan wyn.mikrosetting.com",
    changes: [
      {
        type: "changed",
        items: [
          "Tata letak dua panel seperti wyn: riwayat percakapan di kiri (tombol Percakapan baru, daftar dengan judul dan jam, hapus per percakapan, tersimpan di browser) dan chat memenuhi layar di kanan. Di HP riwayat muncul sebagai panel geser lewat tombol Riwayat.",
          "Gelembung chat gaya wyn pada kolom tengah maksimal 860px: pesan pengguna berwarna brand di kanan, jawaban AI berlatar abu muda dengan garis tipis di kiri, blok kode gelap dengan tombol Jalankan dan Salin, serta catatan sistem berbentuk pil di tengah.",
          "Hasil perintah di router kini berupa baris yang bisa dilipat (Hasil di router · N perintah) dan terbuka otomatis bila ada yang gagal.",
          "Pengaturan Koneksi AI, Router, dan Skill pindah ke panel geser di kanan yang dibuka lewat tombol Pengaturan atau lencana di bagian atas chat (penyedia/model, status router, jumlah skill). Halaman chat memakai lebar penuh dan bar kirim di bawah dengan kolom yang membesar otomatis.",
        ],
      },
    ],
  },
  {
    version: "1.51.1",
    date: "2026-10-29",
    title: "Halaman Login Hotspot: latar menyesuaikan ukuran HP",
    changes: [
      {
        type: "fixed",
        items: [
          "Mode latar \"Utuh + kabur\" kini otomatis memenuhi layar saat HP dipegang tegak (layar lebih tinggi daripada lebar), pada desain Minimal dan Poster. Sebelumnya foto landscape hanya tampil sebagai pita kecil di tengah dengan sisa layar kabur. Laptop dan HP mendatar tetap utuh + kabur. Keterangan mode di editor diperbarui. Paket halaman login perlu diunduh ulang dan diunggah lagi ke router agar perubahan ini berlaku.",
        ],
      },
    ],
  },
  {
    version: "1.51.0",
    date: "2026-10-29",
    title: "Menu baru: AI Mikrotik Engineer",
    changes: [
      {
        type: "added",
        items: [
          "Menu AI Mikrotik Engineer (di grup Mikrotik bila ada, jika tidak di Konfigurasi): chat dengan AI untuk bertanya, menyusun script, dan memberi instruksi. Jawaban AI berisi blok perintah RouterOS yang bisa disalin atau dijalankan langsung di router.",
          "API AI bisa dipilih: Anthropic (Claude), OpenAI, Google Gemini, OpenRouter, DeepSeek, Groq, atau penyedia lain yang kompatibel dengan OpenAI (isi Base URL). Model bisa dipilih atau diketik sendiri. API key disimpan di browser pengguna dan hanya diteruskan server ke penyedia saat chat.",
          "Koneksi ke Mikrotik lewat API RouterOS (port 8728, atau 8729 dengan TLS) memakai IP publik atau domain. Klien API ditulis sendiri (tanpa pustaka tambahan) dan mendukung login RouterOS 6 dan 7. Perintah gaya CLI (print where, add, set, remove, enable, disable, [find ...]) diterjemahkan otomatis ke API.",
          "Skill dari skills.sh: tempel link skills.sh, URL GitHub, pemilik/repo, atau perintah npx skills add ... --skill nama. SKILL.md diambil dari GitHub, bisa diaktifkan atau dinonaktifkan, dan dikirim ke AI sebagai panduan tambahan. Skill disimpan di browser pengguna.",
          "Keamanan: perintah baca (print) bisa dijalankan otomatis dan hasilnya dianalisis AI; perintah yang mengubah konfigurasi selalu butuh persetujuan pengguna, perintah berisiko (reboot, user, service, paket) butuh persetujuan kedua, dan reset-configuration diblokir. Server hanya mau menyambung ke IP publik (alamat jaringan lokal ditolak), kredensial router tidak disimpan, dan jumlah permintaan per pengguna dibatasi.",
          "Menu ini wajib login dan secara bawaan hanya terlihat admin; admin bisa membukanya untuk pengguna di Dashboard Admin > Situs & Menu.",
        ],
      },
    ],
  },
  {
    version: "1.50.2",
    date: "2026-10-29",
    title: "Script VPN: section form dipertegas",
    changes: [
      {
        type: "changed",
        items: [
          "Kotak section pada form Script VPN dan kelompok nomor HP di daftar kini lebih tegas: border 2px, garis aksen tebal berwarna brand di sisi kiri, kepala section berlatar warna brand dengan garis bawah tebal, dan bayangan tipis. Garis pemisah antar baris, label (tebal dan lebih gelap), kartu rule port forward, dan hasil akses juga dipertegas agar jelas terlihat di mode terang.",
        ],
      },
    ],
  },
  {
    version: "1.50.1",
    date: "2026-10-29",
    title: "Script VPN: IP lokal (gateway tunnel) mengikuti server yang dipilih",
    changes: [
      {
        type: "fixed",
        items: [
          "Gateway tunnel yang dipantau Netwatch dan scheduler kini mengikuti server VPN: vpn-id1 memakai 10.202.0.1 dan vpn-sg1 memakai 10.102.0.1. Sebelumnya semua server memakai 10.202.0.1. Server manual tetap memakai 10.202.0.1 kecuali diisi sendiri di Pengaturan lanjutan. Contoh IP tunnel pelanggan pada port forward juga mengikuti jaringan server (10.102.0.17 untuk sg1).",
        ],
      },
    ],
  },
  {
    version: "1.50.0",
    date: "2026-10-29",
    title: "Script VPN: pilih server VPN (domain dan IP publik)",
    changes: [
      {
        type: "added",
        items: [
          "Form kini punya pilihan Server VPN: vpn-id1.mikrosetting.com (103.181.143.233) atau vpn-sg1.mikrosetting.com (103.250.11.78). Pilihan menentukan connect-to pada script, serta domain dan IP publik pada alamat akses via domain/via IP. Opsi Lainnya (isi manual) tersedia untuk server lain dengan domain dan IP sendiri.",
        ],
      },
      {
        type: "changed",
        items: [
          "Kolom Server VPN dipindah dari Pengaturan lanjutan ke bagian utama Script VPN, dan kolom IP publik server di port forward dihapus karena mengikuti server yang dipilih.",
        ],
      },
    ],
  },
  {
    version: "1.49.0",
    date: "2026-10-29",
    title: "VPN Remote: alamat akses via IP dan via domain muncul otomatis dari port forward",
    changes: [
      {
        type: "changed",
        items: [
          "Pada kategori VPN Remote, kolom Winbox/API manual diganti hasil otomatis dari rule port forward. Tiap rule kini punya Port akses (port di server VPN yang dibuka pelanggan), Port tunnel, IP tujuan LAN, dan Port tujuan. Bagian Hasil akses di form menampilkan Akses via IP (IP publik server:port) dan Akses via domain (domain server:port) langsung saat rule diisi.",
          "IP publik server bisa diisi per link; kosong = 103.181.143.233 untuk server bawaan vpn-id1.mikrosetting.com. Domain mengikuti kolom Server VPN di Pengaturan lanjutan.",
          "Halaman pelanggan menampilkan kartu Akses via IP dan Akses via domain untuk tiap rule, masing-masing dengan tombol salin. Kategori lain tetap memakai kolom Winbox/API.",
        ],
      },
    ],
  },
  {
    version: "1.48.0",
    date: "2026-10-29",
    title: "Script VPN: form menyesuaikan kategori, port forward dst-nat untuk VPN Remote",
    changes: [
      {
        type: "added",
        items: [
          "Kategori VPN Remote kini punya bagian Port forward (dst-nat): admin mengisi IP tunnel pelanggan (mis. 10.202.0.17) dan daftar rule port tunnel → IP tujuan di LAN : port tujuan. Script pelanggan otomatis ditambah rule /ip firewall nat dst-nat (dengan remove [find comment=...] sebelum add, comment tunnel-nat-<ip>-<port>) setelah bagian scheduler. Kategori Mikhmon tetap tanpa dst-nat.",
          "Kolom form menyesuaikan kategori: Mikhmon menampilkan Link Mikhmon dan menyembunyikan dst-nat; VPN Remote menampilkan dst-nat dan menyembunyikan Link Mikhmon; kategori lain menampilkan semuanya. Jenis kategori dikenali dari namanya (mengandung \"mikhmon\" atau \"remote\").",
        ],
      },
      {
        type: "changed",
        items: [
          "Alamat akses Winbox dan API boleh berupa IP publik atau domain, dengan port (mis. 103.1.2.3:8291 atau vpn.contoh.com:8291), dan kini divalidasi formatnya. Label di halaman pelanggan menjadi Alamat Winbox dan Alamat API.",
        ],
      },
    ],
  },
  {
    version: "1.47.1",
    date: "2026-10-29",
    title: "Script VPN: daftar link dikelompokkan per nomor HP",
    changes: [
      {
        type: "changed",
        items: [
          "Daftar link script kini dikelompokkan per nomor HP: tiap nomor punya kotak sendiri berisi nama pelanggan, jumlah script, dan semua link miliknya (judul, tipe VPN, kategori, tombol Link/WA/Ubah/Hapus).",
        ],
      },
    ],
  },
  {
    version: "1.47.0",
    date: "2026-10-29",
    title: "Script VPN: daftar link di samping form",
    changes: [
      {
        type: "changed",
        items: [
          "Daftar link script kini berada di sebelah kanan form Tambah/Ubah (layar lebar), bukan di bawahnya. Baris daftar berbentuk kartu ringkas: judul, tipe VPN, nomor HP, pelanggan, kategori, tanggal, dan tombol Link/WA/Ubah/Hapus. Di layar sempit daftar tetap di bawah form.",
        ],
      },
    ],
  },
  {
    version: "1.46.1",
    date: "2026-10-29",
    title: "Script VPN: form admin dirapatkan",
    changes: [
      {
        type: "changed",
        items: [
          "Form Tambah/Ubah link script dirapikan: baris lebih rapat, kolom label lebih sempit dan sejajar dengan isian, dan kotak grup dibatasi lebarnya sehingga isian tidak melebar sampai tepi layar.",
        ],
      },
    ],
  },
  {
    version: "1.46.0",
    date: "2026-10-29",
    title: "Script VPN: form admin bergaya pengaturan Mikrotik (label kiri, isian kanan)",
    changes: [
      {
        type: "changed",
        items: [
          "Form Tambah/Ubah link script kini tersusun seperti jendela pengaturan Winbox: tiap baris berisi label di kiri dan kolom isian di kanan, dikelompokkan dalam kotak Pelanggan, Script VPN, Akses router untuk pelanggan, dan Catatan. Di layar HP baris otomatis menumpuk (label di atas isian).",
        ],
      },
    ],
  },  {
    version: "1.45.0",
    date: "2026-10-29",
    title: "Static Routing: disamakan dengan script RAW acuan Buananet agar routing berlaku",
    changes: [
      {
        type: "fixed",
        items: [
          "Address-list tiap aplikasi kini diisi lebih dulu dengan rentang IP (CIDR) YouTube/Google, TikTok, Facebook/Meta, dan WhatsApp, seperti script acuan. Sebelumnya daftar hanya terisi lewat rule RAW yang membaca TLS, sehingga koneksi awal belum ter-routing. Rule RAW tetap menambah IP baru yang terbaca. Opsi baru \"Isi address-list dengan rentang IP aplikasi (CIDR)\" aktif secara bawaan; opsi domain (FQDN) kini nonaktif secara bawaan.",
          "Pola nama host mengikuti acuan: tls-host=*youtube.com*, *.youtube.*, *.googlevideo.*, *.youtu.*, *.ytimg.*, *yt3.ggpht.com*, *youtubei.googleapis.com* (dan pola setara untuk TikTok, Facebook, WhatsApp) yang cocok untuk semua TLD. Mode content memakai potongan teks dari pola yang sama (mis. .youtube., .googlevideo.). Urutan argumen rule RAW sama dengan acuan: protocol=tcp, pencocok, dst-address-list=!LOCAL-IP, src-address-list=LOCAL-IP.",
          "Script kini aman dijalankan berulang: address-list, rule RAW, rute, dan rule mangle lama dihapus dulu sebelum ditambah (seperti rem [find …] pada acuan). Rule mangle dipindah ke paling atas dengan move … destination=0 menggantikan place-before=0, yang ditolak router bila daftar mangle masih kosong sehingga rule routing tidak terpasang.",
        ],
      },
    ],
  },
  {
    version: "1.44.0",
    date: "2026-10-29",
    title: "Halaman script pelanggan: pilih SSTP/L2TP/OVPN, petunjuk laptop, dan dropdown per script",
    changes: [
      {
        type: "added",
        items: [
          "Pelanggan bisa memilih sendiri tipe VPN (SSTP, L2TP, atau OVPN) di halaman link-nya; script dibuat ulang langsung sesuai pilihan, termasuk tombol salin dan unduh .rsc dengan nama berakhiran tipe yang dipilih. Admin menentukan tipe mana yang ditawarkan lewat tombol SSTP / L2TP / OVPN di formulir (bawaan ketiganya; tipe pertama menjadi pilihan awal), dan pratinjau di formulir punya pilihan tipe yang sama. Data lama otomatis menawarkan ketiganya.",
          "Di atas setiap script tampil petunjuk: \"Silahkan copy dan paste script berikut ke New Terminal Mikrotik Anda, wajib pakai laptop.\"",
        ],
      },
      {
        type: "changed",
        items: [
          "Tiap script di halaman pelanggan kini berupa dropdown: judul, penanda VPN/Mikhmon, dan panah di kepala; klik untuk membuka atau menutup isi (Mikhmon, kredensial, IP Winbox/API, pilihan tipe, dan script). Script yang dibuka lewat link langsung terbuka, yang lain tertutup.",
        ],
      },
    ],
  },
  {
    version: "1.43.0",
    date: "2026-10-29",
    title: "Script VPN dibuat otomatis (SSTP/L2TP/OVPN), plus IP Winbox, IP API, dan link Mikhmon",
    changes: [
      {
        type: "added",
        items: [
          "Menu Script VPN & Mikhmon Online: admin memilih tipe SSTP, L2TP, atau OVPN lalu cukup mengisi username dan password VPN. Script dibuat otomatis mengikuti bentuk script standar: interface client (dengan remove berdasarkan comment agar aman diulang), Netwatch ke gateway tunnel, dan scheduler yang mematikan lalu menyalakan interface bila gateway tidak bisa di-ping. Pratinjau script yang dilihat pelanggan tampil langsung di formulir.",
          "Pengaturan lanjutan (bawaan sudah sesuai): versi RouterOS pelanggan (6/7; v7 menambah type=simple pada Netwatch dan cipher aes256-cbc untuk OVPN), server VPN (bawaan vpn-id1.mikrosetting.com), gateway tunnel (bawaan 10.202.0.1), nama tunnel (bawaan dari username), port OVPN, dan IPsec secret untuk L2TP. Username dan password otomatis di-escape agar karakter khusus (kutip, $, ?, backslash) tidak merusak script. Pilihan \"Manual / tanpa VPN\" tetap ada untuk menempel script sendiri.",
          "Kolom baru untuk pelanggan: IP Winbox, IP API (alamat:port), dan Link Mikhmon online (harus http:// atau https://; link berbahaya seperti javascript: ditolak). Di halaman pelanggan tampil dengan tombol salin, dan link Mikhmon menjadi tombol \"Buka Mikhmon Online\". Daftar link admin menampilkan penanda tipe VPN dan Mikhmon.",
        ],
      },
    ],
  },
  {
    version: "1.42.0",
    date: "2026-10-29",
    title: "Menu baru: Script VPN & Mikhmon Online (link pribadi per nomor HP)",
    changes: [
      {
        type: "added",
        items: [
          "Menu Script VPN & Mikhmon Online (/vpn, grup Alat) untuk admin menyimpan username, password, dan script dari app.mikrosetting.com, lalu membuat link pribadi untuk pelanggan. Menu ini hanya untuk admin (disembunyikan dari user dan tamu) dan juga ada di sidebar Dashboard Admin.",
          "Kategori script dikelola admin: bawaan \"Mikhmon online\" dan \"VPN Remote\", bisa ditambah, diganti nama, dan dihapus (kategori yang masih dipakai tidak bisa dihapus). Hanya admin yang bisa menambah kategori dan link.",
          "Formulir admin: nomor HP (08…, +62…, atau 62… dianggap sama), nama pelanggan, kategori, judul, username, password, script, dan catatan. Setelah disimpan muncul link pelanggan dengan tombol Salin link, Salin pesan, dan Kirim lewat WhatsApp (pesan siap kirim ke nomor pelanggan). Daftar link bisa difilter per kategori dan dicari dengan nomor HP, nama, judul, atau username; tiap link bisa disalin, dikirim lewat WA, diubah (link tidak berubah), atau dihapus.",
          "Halaman pelanggan /script/<kode-acak>: pelanggan membuka link lalu memasukkan nomor HP-nya. Bila cocok, tampil seluruh script milik nomor itu (satu nomor boleh punya banyak link) dikelompokkan per kategori, dengan tombol salin untuk username, password, dan script serta unduh .rsc. Nomor HP yang tidak cocok ditolak dengan pesan yang sama dengan link salah, dan percobaan gagal dibatasi (8 kali per 15 menit per alamat IP dan per link). Halaman tidak diindeks mesin pencari.",
          "Password dan isi script disimpan terenkripsi (AES-256-GCM) di database. Kuncinya diturunkan dari VPN_SECRET di .env, atau NEXTAUTH_SECRET bila tidak diisi — jangan mengganti rahasia itu setelah data tersimpan karena data lama tidak akan bisa dibuka. Tabel baru dibuat otomatis oleh update.sh (prisma migrate deploy).",
        ],
      },
    ],
  },
  {
    version: "1.41.0",
    date: "2026-10-27",
    title: "Static Routing: format RAW seperti Buananet, pilihan content/tls-host, bawaan baru",
    changes: [
      {
        type: "changed",
        items: [
          "Rule RAW kini berformat satu rule per domain: action=add-dst-to-address-list, chain=prerouting, protocol=tcp, src-address-list=LOCAL-IP, dst-address-list=!LOCAL-IP (mode Address List), tanpa dst-port. Comment hanya ada di rule pertama tiap aplikasi sebagai judul grup (mis. \"youtube - mikrosetting.com\"), sama seperti tampilan Winbox pada contoh.",
          "Bawaan diubah: blokir QUIC, NAT masquerade, dan pembatasan FastTrack kini nonaktif. Isian lama di browser tidak dipulihkan agar bawaan baru berlaku.",
          "Script Hapus semua mengenali rule RAW dari nama address-list SR-* (karena rule setelah yang pertama tidak punya comment), selain dari comment lama.",
        ],
      },
      {
        type: "added",
        items: [
          "Opsi \"Cara RAW mengenali domain\": content (bawaan; mencari teks domain di isi paket, berjalan di RouterOS 6 dan 7) atau tls-host (membaca nama host TLS dengan tls-host=*.domain; lebih ringan, butuh RouterOS 6.41+ dan tidak membaca TLS terfragmentasi/ECH).",
        ],
      },
    ],
  },
  {
    version: "1.40.3",
    date: "2026-10-27",
    title: "Static Routing: comment rule memakai huruf kecil",
    changes: [
      {
        type: "changed",
        items: [
          "Semua comment rule yang dihasilkan menu Static Routing Aplikasi kini ditulis huruf kecil semua, mis. \"sr rute to-isp1 - by mikrosetting\" dan \"sr pelajari ip youtube (youtube.com) - by mikrosetting\". Script Hapus semua mengenali comment huruf kecil maupun versi lama yang berhuruf besar, sehingga rule hasil script sebelumnya tetap ikut terhapus.",
        ],
      },
    ],
  },
  {
    version: "1.40.2",
    date: "2026-10-26",
    title: "Static Routing: istilah \"bibit\" diganti domain (FQDN)",
    changes: [
      {
        type: "changed",
        items: [
          "Di menu Static Routing Aplikasi, istilah \"bibit\" diganti dengan istilah yang umum: saklar kini berjudul \"Isi address-list dari domain utama (FQDN)\" dan komentar rule menjadi \"SR domain <Aplikasi>\" (sebelumnya \"SR bibit …\"). Fungsinya sama; penghapusan lewat tab Hapus semua tetap menjangkau rule lama karena memakai address-list SR-*.",
        ],
      },
    ],
  },
  {
    version: "1.40.1",
    date: "2026-10-26",
    title: "Static Routing: kolom nama ISP menjadi nama routing mark",
    changes: [
      {
        type: "changed",
        items: [
          "Di menu Static Routing Aplikasi, kolom \"Nama\" pada Jalur ISP diganti menjadi \"Routing mark\" dan nilainya dipakai apa adanya sebagai nama routing mark (v7: nama tabel routing), tanpa awalan sr- otomatis. Bawaannya sr-ISP1, sr-ISP2, …; bisa disamakan dengan Load Balance (mis. to-ISP1). Isian divalidasi (huruf, angka, titik, strip, underscore; tidak boleh kembar). Isian lama yang tersimpan di browser dikonversi otomatis.",
          "Tabel routing v7 kini dibuat hanya bila belum ada, jadi aman dipakai berdampingan dengan tabel Load Balance yang bernama sama.",
        ],
      },
    ],
  },
  {
    version: "1.40.0",
    date: "2026-10-26",
    title: "Menu baru: Static Routing Aplikasi (RAW + mangle, RouterOS 6/7)",
    changes: [
      {
        type: "added",
        items: [
          "Menu Static Routing Aplikasi (/static-routing, grup Konfigurasi) untuk mengarahkan YouTube, TikTok, Facebook (termasuk Messenger dan Instagram), WhatsApp, atau domain kustom lewat ISP tertentu. Tiap aplikasi diaktifkan dan dipetakan ke salah satu jalur ISP (nama, interface WAN, gateway; sampai 8 ISP).",
          "Cara kerja script: rule RAW (/ip firewall raw) membaca nama domain (SNI) pada paket TLS port 443 dengan content= lalu memasukkan IP tujuan ke address-list SR-<APLIKASI> secara dinamis (add-dst-to-address-list, masa simpan 6 jam–7 hari); mangle prerouting memberi routing-mark pada trafik LAN ke daftar itu; tiap ISP punya tabel/rute default sendiri dengan NAT masquerade per interface. Mendukung RouterOS 6 (routing-mark) dan 7 (/routing table + routing-table).",
          "Opsi: bibit address-list dari nama host utama (agar koneksi pertama sudah benar), blokir QUIC (UDP 443) ke IP aplikasi agar klien beralih ke TCP yang SNI-nya terbaca, NAT masquerade (dilewati bila sudah ada), pembatasan FastTrack ke koneksi tanpa mark, rule mangle di paling atas (place-before=0) agar mendahului PCC Load Balance, dan rute cadangan lewat ISP lain. Target trafik LAN bisa memakai Address List RFC1918, Interface List, atau Interface.",
          "Panel script dengan tab Script setup dan Hapus semua (menghapus hanya rule berkomentar SR … - By Mikrosetting dan address-list SR-*), validasi isian, peringatan (mis. Facebook dan WhatsApp berbagi IP Meta), salin dan unduh .rsc. Isian tersimpan di browser.",
        ],
      },
    ],
  },
  {
    version: "1.39.1",
    date: "2026-10-26",
    title: "Jendela konfirmasi keluar kembali terlihat",
    changes: [
      {
        type: "fixed",
        items: [
          "Jendela konfirmasi \"Keluar dari akun?\" tidak terlihat saat tombol Keluar di bilah ungu beranda diklik, karena jendela itu dirender di dalam header sehingga mewarisi warna header (teks putih di atas permukaan transparan). Semua jendela dialog kini dirender di luar header (portal ke body), jadi warnanya normal dan tidak terpengaruh letak pemanggilnya. Tombol \"Ya, keluar\" juga dibuat lebih jelas.",
        ],
      },
    ],
  },
  {
    version: "1.39.0",
    date: "2026-10-26",
    title: "Menu tampil untuk user atau tidak, dan tema warna dari Dashboard Admin",
    changes: [
      {
        type: "added",
        items: [
          "Pengaturan menu: kolom baru \"User\" di tabel Menu & grup (Dashboard Admin, Situs & Menu). Bila dimatikan, menu disembunyikan dari pengguna biasa dan tamu di beranda dan tidak bisa dibuka lewat alamatnya (tampil halaman \"Menu tidak tersedia\"); admin tetap melihat dan bisa membukanya, dengan label \"disembunyikan dari user\" di kartunya. Berbeda dari Tampil (menyembunyikan dari semua orang) dan Dev (menampilkan kartu terkunci).",
          "Tab baru \"Tema & Tampilan\" di Dashboard Admin: pilih tema warna siap pakai (Odoo ungu, Biru, Hijau, Oranye, Merah anggur, Abu gelap) atau atur warna utama dan warna aksen sendiri dengan pemilih warna dan kode hex. Ada pratinjau tema terang dan gelap, dan tombol kembali ke warna bawaan. Warna berlaku untuk seluruh aplikasi dan semua pengguna setelah Simpan (halaman dimuat ulang otomatis); di mode gelap warnanya dicerahkan otomatis agar terbaca. Background aplikasi dipindah ke tab ini.",
        ],
      },
    ],
  },
  {
    version: "1.38.0",
    date: "2026-10-26",
    title: "Dashboard Admin bergaya aplikasi Pengaturan Odoo",
    changes: [
      {
        type: "changed",
        items: [
          "Dashboard Admin disusun ulang seperti aplikasi Pengaturan Odoo: bilah ungu di atas, panel kontrol dengan breadcrumb (Dashboard Admin / halaman) dan tombol Lihat beranda, sidebar menu di kiri (di layar kecil menjadi deretan tab), dan isi di kanan. Menu sidebar: Ringkasan, Situs & Menu, Template Login, Galeri Gambar, Pengguna, Versi & Changelog; tiap menu punya alamatnya sendiri (/admin?tab=…).",
          "Bagian yang tadinya berupa dropdown kini menjadi blok pengaturan datar ala Odoo: kepala abu-abu berisi judul tebal dan keterangan, isi di atas permukaan putih, selalu terbuka.",
          "Ringkasan menampilkan kartu statistik berikon berwarna dan tabel Pemakaian menu (dengan bilah proporsi) serta pintasan. Halaman Pengguna kini memakai tampilan daftar Odoo: tabel dengan kepala abu-abu (Username, Nama, Peran, Dibuat, Konfigurasi), baris bergaris, dan sorotan saat disentuh.",
          "Kolom isian di seluruh aplikasi kini berlatar putih seperti Odoo.",
        ],
      },
    ],
  },
  {
    version: "1.37.1",
    date: "2026-10-26",
    title: "Tampilan memenuhi lebar layar",
    changes: [
      {
        type: "changed",
        items: [
          "Semua halaman (beranda, Setup, Load Balance, Halaman Login Hotspot, Cek Mikrotik, Autoflush DNS, Kalkulator IP, Hitung Bandwidth, Admin, Changelog) kini memenuhi lebar layar, bukan lagi dibatasi dan diposisikan di tengah. Header ungu juga selebar layar, dan kartu aplikasi di beranda bertambah kolom (hingga 6) di layar lebar.",
        ],
      },
    ],
  },
  {
    version: "1.37.0",
    date: "2026-10-26",
    title: "Tampilan aplikasi diubah menjadi bergaya Odoo",
    changes: [
      {
        type: "changed",
        items: [
          "Seluruh aplikasi memakai tampilan ala Odoo: warna utama ungu #714B67 dengan aksen teal #017E84, latar abu muda dengan kartu putih datar, sudut lebih kecil, tanpa efek cahaya/gradasi, dan font Roboto. Berlaku di mode terang dan gelap (ungu dicerahkan di mode gelap).",
          "Semua header halaman (Setup, Load Balance, Halaman Login Hotspot, Cek Mikrotik, Autoflush DNS, Kalkulator IP, Hitung Bandwidth, Admin, Changelog) kini berupa bilah navigasi ungu dengan teks putih.",
          "Beranda didesain ulang seperti layar aplikasi Odoo: bilah ungu di atas dengan ikon grid dan nama situs, lembar putih berisi judul dan cuplikan script, lalu bagian \"Aplikasi\" berisi ikon berwarna (persegi membulat) per menu dengan nama, deskripsi, jumlah pemakaian, dan label perlu login/pengembangan. Animasi muncul bertahap tetap ada.",
          "Tombol: aksi utama berwarna ungu datar, tombol sekunder putih bertepi abu seperti Odoo. Pengaturan menu, grup, mode pengembangan, dan login tetap dari Dashboard Admin; tampilan halaman login hotspot yang diunduh ke router tidak berubah.",
        ],
      },
    ],
  },
  {
    version: "1.36.2",
    date: "2026-10-21",
    title: "Animasi muncul bertahap pada kartu menu",
    changes: [
      {
        type: "added",
        items: [
          "Kartu menu di beranda kini muncul bertahap: tiap kartu naik sambil memudar masuk dengan jeda 55 ms dari kartu sebelumnya, lalu ikonnya membal sebentar. Judul grup dan label \"Pilih menu\" ikut naik halus. Animasi dimatikan otomatis bila perangkat memakai pengaturan \"kurangi animasi\".",
        ],
      },
    ],
  },
  {
    version: "1.36.1",
    date: "2026-10-21",
    title: "Hitung Bandwidth: angka utama adalah kebutuhan puncak + cadangan",
    changes: [
      {
        type: "changed",
        items: [
          "Di menu Hitung Bandwidth, angka besar yang disorot kini kebutuhan bandwidth (kebutuhan puncak + cadangan), mis. 216 Mbps. Paket ISP terdekat yang cukup (mis. 300 Mbps) dipindah menjadi keterangan kecil di bawahnya.",
        ],
      },
    ],
  },
  {
    version: "1.36.0",
    date: "2026-10-21",
    title: "Menu baru: Hitung Bandwidth",
    changes: [
      {
        type: "added",
        items: [
          "Menu Hitung Bandwidth (/hitung-bandwidth, grup Alat) untuk memperkirakan kebutuhan bandwidth ISP dari jumlah user PPPoE, Hotspot, dan IP DHCP. Tiap layanan punya banyak paket pembatasan (nama, download, upload, jumlah user), persen user online bersamaan, dan intensitas pemakaian dengan profil cepat Ringan/Sedang/Berat.",
          "Hasil langsung: paket ISP yang disarankan (dibulatkan ke ukuran lazim), kebutuhan puncak + cadangan (headroom), kebutuhan upload, rasio overbooking, kasus terburuk bila semua user penuh, porsi per layanan, rincian per paket, dan bagian tiap ISP untuk Load Balance (termasuk agar tetap cukup bila satu ISP mati). Ada peringatan bila overbooking terlalu tinggi atau isian belum lengkap.",
          "Asumsi bisa diatur: cadangan 0–200%, skenario jam sibuk Hemat/Normal/Aman, dan jumlah ISP 1–8.",
          "Perintah RouterOS siap salin untuk pembatasan tiap paket: /ppp profile (PPPoE), /ip hotspot user profile (Hotspot), dan tipe PCQ + simple queue per subnet (IP DHCP), dengan rate-limit upload/download.",
          "Isian tersimpan di browser (tidak dikirim ke server) dan menu bisa diatur dari Dashboard Admin seperti menu lain.",
        ],
      },
    ],
  },
  {
    version: "1.35.4",
    date: "2026-10-20",
    title: "Load Balance 3–8 ISP: disamakan dengan script LB PCC standar",
    changes: [
      {
        type: "fixed",
        items: [
          "Script Load Balance untuk 3 ISP ke atas kini memiliki jumlah rule yang sama dengan script LB PCC standar. Penyebab router terputus saat script ditempel adalah rute cadangan lintas ISP yang bertambah N×(N−1) (3 ISP = 6 rute, 8 ISP = 56 rute) dan tidak ada di script standar.",
        ],
      },
      {
        type: "changed",
        items: [
          "Rute cadangan lintas ISP dijadikan opsi \"Rute cadangan lintas ISP\" di Pengaturan lanjutan, mati secara bawaan. Aktifkan hanya bila memerlukan failover untuk koneksi yang sudah dibagi PCC.",
        ],
      },
    ],
  },
  {
    version: "1.35.3",
    date: "2026-10-18",
    title: "Halaman login: kartu tidak lagi bergantung pada animasi untuk muncul (iPhone)",
    changes: [
      {
        type: "fixed",
        items: [
          "Animasi masuk kartu login sebelumnya memudar dari opacity 0. Browser mini iOS untuk captive portal bisa menunda animasi, sehingga kartu tetap tak terlihat dan halaman tampak kosong di iPhone padahal normal di Android. Animasi kini hanya bergeser 6 px tanpa mengubah opacity, jadi kartu selalu terlihat. Animasi centang di halaman Berhasil masuk juga tidak lagi mulai dari transparan. Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },
  {
    version: "1.35.2",
    date: "2026-10-18",
    title: "Halaman login: jeda 3 detik dengan animasi saat kode voucher benar",
    changes: [
      {
        type: "added",
        items: [
          "Setelah kode voucher benar (halaman Berhasil masuk), pengguna melihat animasi centang hijau, bilah waktu yang terisi selama 3 detik, dan hitung mundur \"Kode voucher benar. Mengalihkan dalam N detik…\" sebelum dialihkan otomatis. Tombol \"Lanjutkan sekarang\" tetap ada untuk melewati jeda, dan ada pengalihan cadangan 4 detik bila JavaScript mati. Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },
  {
    version: "1.35.1",
    date: "2026-10-18",
    title: "WhatsApp di halaman login menjadi teks tegas",
    changes: [
      {
        type: "changed",
        items: [
          "WhatsApp di halaman login tidak lagi berupa tombol, melainkan teks tebal bergaris bawah di bawah form (tanpa ikon dan bingkai). Warna teks bisa dipilih (bawaan hijau yang menyesuaikan terang/gelapnya kartu, atau putih/hitam/warna lain) dan ukuran tulisannya 11–24 px. Pengaturan warna tombol dan tinggi tombol dihapus dari editor. Berlaku di desain Minimal dan Poster, juga di halaman logout dan error; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },
  {
    version: "1.35.0",
    date: "2026-10-18",
    title: "Halaman login: pesan error berjenis dan layar loading",
    changes: [
      {
        type: "added",
        items: [
          "Pesan error di halaman login kini berjenis, dengan judul dan warna sendiri: \"Server tidak merespons\" (RADIUS timeout, oranye), \"Voucher sudah digunakan\" (batas sesi/perangkat, biru), \"Voucher habis\" (batas waktu atau kuota, kuning), dan \"Kode tidak valid\" (merah). Jenisnya dikenali dari pesan asli RouterOS, sehingga tetap benar walau teks di errors.txt diubah.",
          "Layar loading penuh (spinner di atas latar kabur) tampil setelah kode voucher diisi dan Login ditekan. Bila server lambat lebih dari 8 detik, teksnya berganti menjadi \"Masih menunggu respons server…\". Layar ditutup otomatis bila pengguna kembali dengan tombol Back. Tombol Login tetap berputar dan tidak bisa ditekan dua kali.",
        ],
      },
      {
        type: "changed",
        items: [
          "errors.txt: pesan untuk RADIUS tidak merespons, voucher dipakai perangkat lain, voucher habis waktu, voucher habis kuota, dan kode tidak valid ditulis lebih jelas (kode tidak valid kini menyebut kemungkinan voucher sudah digunakan atau habis). Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },
  {
    version: "1.34.4",
    date: "2026-10-17",
    title: "Load Balance: disamakan dengan script LB PCC yang terbukti jalan",
    changes: [
      {
        type: "fixed",
        items: [
          "Mode IP Address List (RFC1918): rule mark-routing prerouting kini memakai src-address-list=LOCAL-IP dan dst-address-list=!LOCAL-IP, seperti rule PCC-nya. Sebelumnya hanya src-address-list.",
          "Mode target lokal bawaan diganti dari Interface (bridge-lan, hanya tebakan nama) menjadi IP Address List (RFC1918), yang tidak bergantung pada nama interface LAN. Nama LAN yang salah di mode Interface membuat rule PCC tidak pernah cocok sehingga tidak ada trafik yang dibagi.",
          "Rule WAN mark-connection dikembalikan ke chain input, sesuai pola yang terbukti jalan.",
          "Nama mark/routing table tidak lagi memakai strip: nama ISP \"ISP 1\" menjadi ISP1-conn dan to-ISP1 (sebelumnya ISP-1-conn dan to-ISP-1).",
        ],
      },
    ],
  },
  {
    version: "1.34.3",
    date: "2026-10-17",
    title: "Load Balance: mark-connection WAN memakai prerouting",
    changes: [
      {
        type: "fixed",
        items: [
          "Rule mangle yang menandai koneksi masuk dari WAN (ISPx-conn) kini memakai chain prerouting, bukan input. Dengan input, koneksi yang diteruskan ke LAN (port-forward/dst-nat) tidak ditandai sehingga balasannya bisa keluar lewat ISP yang salah; prerouting menangkap koneksi ke router sekaligus koneksi yang diteruskan.",
        ],
      },
    ],
  },
  {
    version: "1.34.2",
    date: "2026-10-17",
    title: "Load Balance: FastTrack tidak lagi menggagalkan PCC",
    changes: [
      {
        type: "fixed",
        items: [
          "Script Load Balance (PCC) kini membatasi rule FastTrack bawaan MikroTik ke koneksi tanpa mark (set connection-mark=no-mark pada rule fasttrack-connection). FastTrack yang melewati mangle adalah penyebab umum PCC tidak membagi trafik di router berkonfigurasi bawaan. Koneksi PCC selalu bermark ISPx-conn sehingga tetap diproses mangle, sedangkan trafik lain tetap ter-fasttrack.",
          "Script \"Hapus semua\" ikut mengembalikan rule FastTrack seperti semula (unset connection-mark).",
        ],
      },
    ],
  },
  {
    version: "1.34.1",
    date: "2026-10-17",
    title: "Load Balance: perbaikan penyebab PCC tidak berjalan",
    changes: [
      {
        type: "fixed",
        items: [
          "Mode Interface List: script kini membuat interface-list LAN bila belum ada. Sebelumnya rule mangle yang merujuk list yang tidak ada ditolak router, sehingga PCC tidak terpasang sama sekali. Interface LAN tetap harus dimasukkan sebagai member list (petunjuk perintahnya ada di script).",
          "RouterOS v7 dengan Recursive Gateway: rute per routing-table (to-ISPx) kini memakai gateway dengan akhiran @main agar next-hop rekursif dicari di tabel main. Tanpa ini rute di tabel ISP tidak bisa menemukan host-route cek dan trafik bertanda tidak punya jalan keluar.",
          "Script diakhiri daftar cek bila LB tidak berjalan: sumber trafik LAN, counter mangle, status rute, FastTrack, dan koneksi tiap ISP.",
        ],
      },
    ],
  },
  {
    version: "1.34.0",
    date: "2026-10-17",
    title: "Load Balance: script hapus semua settingan",
    changes: [
      {
        type: "added",
        items: [
          "Panel script Load Balance kini punya dua tab: \"Script setup\" dan \"Hapus semua\". Tab Hapus semua menghasilkan script yang membuang semua rule mangle (PCC, bypass lokal, bypass hotspot), NAT per ISP, route (recursive, per routing-mark, cadangan, default), tabel routing (v7), Netwatch/Scheduler/Script failover, dan address-list LOCAL-IP. Bisa disalin atau diunduh sebagai file -hapus.rsc, dan tidak bergantung pada kelengkapan form.",
          "Rule dikenali dari komentar khas Load Balance dan dari ciri-cirinya (nama connection-mark/routing-mark per ISP, interface, address-list), sehingga rule menu lain seperti NAT atau anti tethering dari Setup Mikrotik Baru tidak ikut terhapus.",
        ],
      },
      {
        type: "changed",
        items: [
          "Baris penutup script setup Load Balance kini mengarahkan ke tab Hapus semua, menggantikan perintah pembersihan berbasis komentar yang bisa ikut menghapus rule menu lain.",
        ],
      },
    ],
  },
  {
    version: "1.33.1",
    date: "2026-10-17",
    title: "Tampilan mode terang dipertegas",
    changes: [
      {
        type: "changed",
        items: [
          "Mode terang di seluruh aplikasi dipertegas: latar halaman sedikit lebih gelap agar kartu putih menonjol, garis tepi dan pemisah lebih jelas, teks sekunder lebih gelap, kartu mendapat bayangan tipis, dan judul section (mis. NAMA & SAMBUTAN, KARTU FORM) memakai warna aksen penuh dan huruf tebal. Mode gelap tidak berubah.",
        ],
      },
    ],
  },
  {
    version: "1.33.0",
    date: "2026-10-17",
    title: "Load Balance: format script dibuat ringkas seperti LB PCC standar",
    changes: [
      {
        type: "changed",
        items: [
          "Hasil script Load Balance ditulis ulang dengan format ringkas: header ringkasan (tanggal, RouterOS, jumlah ISP, Recursive Gateway, Bandwidth Ratio, tipe PCC, target lokal), lalu perintah dikelompokkan per menu (address-list, nat, routing table, route, mangle) dengan baris add biasa tanpa pembungkus \"buat bila belum ada\".",
          "Isi mangle mengikuti pola standar: bypass hotspot (nonaktif), bypass trafik lokal di lima chain, mark-connection di chain input per WAN, mark-routing output, PCC mark-connection (dst-address-type=!local), lalu mark-routing prerouting. Address-list LOCAL-IP (RFC1918) dan NAT dengan dst-address-list=!LOCAL-IP kini selalu dibuat di semua mode target lokal.",
          "Route: cek recursive (scope/target-scope 10), route per routing-mark, dan default route memakai scope/target-scope 30 dengan check-gateway=ping. Nama mark mempertahankan huruf asli nama ISP (mis. ISP1-conn, to-ISP1). Bila failover aktif, rute cadangan lintas ISP untuk tiap routing-mark ditambahkan di bawah rute utama.",
          "Karena memakai add biasa, menjalankan script dua kali akan menggandakan rule — bersihkan dulu dengan perintah di baris penutup script bila perlu mengulang.",
        ],
      },
    ],
  },
  {
    version: "1.32.0",
    date: "2026-10-16",
    title: "Setup Mikrotik Baru: NAT tanpa out-interface, user superadmin, generate password",
    changes: [
      {
        type: "added",
        items: [
          "NAT: pilihan cakupan baru \"Global tanpa out-interface — action masquerade saja\". Menulis satu rule chain=srcnat action=masquerade tanpa out-interface (dilindungi pemeriksaan agar tidak dobel bila rule yang sama sudah ada), cocok untuk WAN yang sering berganti atau banyak ISP.",
          "User Mikrotik: tombol Tambah User kini langsung mengisi nama \"superadmin\" (group full) untuk user pertama.",
          "Password admin dan password user punya tombol Generate (acak 14 karakter: huruf besar-kecil, angka, simbol; tanpa karakter membingungkan atau yang butuh escaping), Tampilkan/Sembunyikan, dan Salin. Password hasil generate otomatis ditampilkan agar bisa dicatat sebelum script dijalankan.",
        ],
      },
    ],
  },
  {
    version: "1.31.3",
    date: "2026-10-16",
    title: "Ubah nama interface nonaktif secara bawaan",
    changes: [
      {
        type: "changed",
        items: [
          "Di menu Nama Interface (Setup Mikrotik Baru) kini ada saklar \"Ubah nama interface\" yang mati secara bawaan: kolom nama terkunci dan menampilkan nama bawaan (ether1, ether2, dst), dan script tidak menulis perintah ganti nama. Aktifkan saklar bila ingin mengganti nama; komentar interface tetap bisa diisi kapan saja.",
        ],
      },
    ],
  },
  {
    version: "1.31.2",
    date: "2026-10-15",
    title: "Kartu paket lebih tegas, tombol Template jelas terlihat",
    changes: [
      {
        type: "changed",
        items: [
          "Desain daftar paket \"Kartu\" (desain Minimal) dirancang ulang: kepala kartu berwarna dengan nama paket, harga besar tebal, rincian durasi dan masa aktif dengan ikon, bingkai tebal dan bayangan. Kartu tersusun rapi dua atau tiga per baris menyesuaikan lebar layar. Warna tabel dan warna font tetap bisa diatur. Paket halaman login perlu di-upload ulang ke router.",
        ],
      },
      {
        type: "fixed",
        items: [
          "Tombol \"Template\" (admin) di daftar desain tersimpan terasa tidak berfungsi karena formulirnya muncul di bawah daftar, di luar layar. Formulir kini muncul tepat di bawah desain yang diklik, dan pesan hasilnya digulir ke tampilan.",
        ],
      },
    ],
  },
  {
    version: "1.31.1",
    date: "2026-10-15",
    title: "Bagian Nama & sambutan selalu terbuka saat menu dimasuki",
    changes: [
      {
        type: "fixed",
        items: [
          "Di Halaman Login Hotspot, bagian \"Nama & sambutan\" kini dipastikan terbuka otomatis saat menu pertama kali dimasuki. Status buka-tutup dipegang aplikasi, bukan browser, sehingga tidak ikut terbawa dari halaman yang dipulihkan dari cache.",
        ],
      },
    ],
  },
  {
    version: "1.31.0",
    date: "2026-10-15",
    title: "Background aplikasi dari dashboard admin, Pengaturan umum dirapikan",
    changes: [
      {
        type: "added",
        items: [
          "Dashboard Admin: bagian baru \"Background aplikasi\". Admin menambah gambar (JPG/PNG/WEBP, maks 400 KB) ke galeri, memilih satu dengan tombol Pakai, dan mengatur lapisan warna tema 0–90% agar tulisan tetap terbaca. Background berlaku di seluruh halaman aplikasi, lengkap dengan pratinjau, dan bisa dilepas kapan saja. Pilihan berlaku setelah menekan Simpan.",
        ],
      },
      {
        type: "changed",
        items: [
          "Bagian \"Pengaturan umum\" ditata ulang menjadi kartu: Identitas situs (logo + nama) dan Tombol WhatsApp berdampingan, lalu Teks halaman utama selebar penuh, masing-masing dengan judul dan penjelasan singkat.",
        ],
      },
    ],
  },
  {
    version: "1.30.0",
    date: "2026-10-15",
    title: "Setup Mikrotik Baru: menu Nama Interface",
    changes: [
      {
        type: "changed",
        items: [
          "Ganti nama interface kini punya menu sendiri, \"Nama Interface\", tepat setelah Firewall & TTL (sebelum User Mikrotik). Komentar interface ikut pindah ke menu ini.",
          "Kolom nama sudah terisi nama bawaan (ether1, ether2, ether3, dst) dan bisa langsung diedit; port yang namanya tidak diubah tidak ikut diganti di script. Ada ringkasan jumlah nama/komentar yang diatur dan tombol \"Kembalikan semua ke nama bawaan\".",
        ],
      },
    ],
  },
  {
    version: "1.29.1",
    date: "2026-10-14",
    title: "Form nama interface selalu terlihat",
    changes: [
      {
        type: "changed",
        items: [
          "Form \"Nama & komentar interface\" di Setup Mikrotik Baru tidak lagi tersembunyi dalam lipatan: tampil langsung dengan judul sendiri di bawah daftar port setelah Type Mikrotik dipilih.",
        ],
      },
    ],
  },
  {
    version: "1.29.0",
    date: "2026-10-14",
    title: "Setup Mikrotik Baru: ganti nama interface",
    changes: [
      {
        type: "added",
        items: [
          "Di bagian Type Mikrotik, \"Komentar interface\" menjadi \"Nama & komentar interface\": tabel per port dengan kolom Nama baru dan Komentar, label peran (WAN 1, Bridge ...), saran nama, dan pemeriksaan langsung bila nama kembar atau memuat karakter terlarang. Spasi otomatis diganti strip.",
          "Seluruh form dan isi script tetap memakai nama bawaan (ether1, dst). Perintah ganti nama ditulis di bagian paling akhir script, sebelum catatan penutup, sehingga semua setting sebelumnya tidak terlewat; RouterOS memperbarui rujukannya sendiri. Validasi juga menolak nama yang bentrok dengan interface lain atau dengan nama bridge/VLAN di script.",
        ],
      },
    ],
  },
  {
    version: "1.28.0",
    date: "2026-10-14",
    title: "Tombol WhatsApp didesain ulang, widget jam dihapus",
    changes: [
      {
        type: "changed",
        items: [
          "Tombol WhatsApp di halaman login kini berwarna hijau WhatsApp penuh dengan bayangan, bukan lagi tombol bergaris. Warna tombol, warna tulisan, tinggi tombol (32–72 px), dan ukuran tulisan (11–24 px) bisa diatur di bagian WhatsApp. Warna tulisan otomatis menyesuaikan bila tidak dipilih. Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
          "Widget jam di halaman login dihapus.",
        ],
      },
    ],
  },
  {
    version: "1.27.1",
    date: "2026-10-14",
    title: "Warna font tabel paket bisa diubah",
    changes: [
      {
        type: "added",
        items: [
          "Pilihan \"Warna font tabel\" di bagian Tabel harga paket. Mengubah warna tulisan di kepala tabel, isi baris, kartu, dan lencana harga (desain Minimal) serta kartu harga (desain Poster). Kosong = otomatis menyesuaikan warna tabel. Paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },
  {
    version: "1.27.0",
    date: "2026-10-14",
    title: "Widget jam di halaman login",
    changes: [
      {
        type: "added",
        items: [
          "Bagian baru \"Widget\" di editor Halaman Login Hotspot: jam digital yang bisa diletakkan di pojok kiri atas, atas tengah, atau pojok kanan atas. Pilihan tambahan: tampilkan detik dan tampilkan hari/tanggal. Jam memakai waktu perangkat pengguna dan warnanya mengikuti tema halaman. Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },
  {
    version: "1.26.0",
    date: "2026-10-14",
    title: "Pengaturan Mode login dan Tombol dipisah, desain daftar paket bisa dipilih",
    changes: [
      {
        type: "changed",
        items: [
          "Bagian \"Mode login & tombol\" dipecah menjadi dua: \"Mode login\" (mode saat halaman dibuka, tombol pilihan Voucher/Member, tautan coba gratis) dan \"Tombol\" (warna tombol Voucher, kecerahan, warna tombol Login, warna font tombol).",
        ],
      },
      {
        type: "added",
        items: [
          "Pilihan \"Desain daftar paket\" di bagian Tabel harga paket: Tabel (kepala berwarna, baris selang-seling), Kartu (kotak harga berdampingan), atau Daftar (baris dengan lencana harga). Warna tabel harga ikut diterapkan. Berlaku di desain Minimal; desain Poster tetap memakai kartu harga. Paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },
  {
    version: "1.25.1",
    date: "2026-10-14",
    title: "Kode voucher bisa huruf kapital",
    changes: [
      {
        type: "fixed",
        items: [
          "Kolom kode voucher di halaman login tidak lagi memaksa huruf kecil, jadi voucher/username berhuruf kapital (atau campuran) bisa diketik dan dipakai login. Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },
  {
    version: "1.25.0",
    date: "2026-10-14",
    title: "Pratinjau HP berbentuk iPhone",
    changes: [
      {
        type: "changed",
        items: [
          "Pratinjau mode HP di editor Halaman Login Hotspot kini berbentuk iPhone sungguhan: bodi logam dengan sudut membulat, notch dengan speaker dan kamera, status bar (jam, sinyal, Wi-Fi, baterai), tombol samping, dan indikator home di bawah. Ukuran layar tetap 390 × 844 dan otomatis menyesuaikan area pratinjau; Tablet dan Laptop tidak berubah.",
        ],
      },
    ],
  },
  {
    version: "1.24.0",
    date: "2026-10-14",
    title: "Template default, placeholder, dan petunjuk login bisa diatur",
    changes: [
      {
        type: "added",
        items: [
          "Admin bisa menetapkan satu template sebagai default: tombol \"Jadikan default\" / \"Lepas default\" di daftar Template (editor dan Dashboard Admin). Siapa pun yang membuka Halaman Login Hotspot langsung memulai dari desain itu; template default tampil paling atas dengan label \"default\".",
          "Bagian baru \"Petunjuk & placeholder\": kalimat petunjuk di atas kolom login (mode Voucher dan Member, mis. \"Masukkan kode voucher, lalu klik Login.\") beserta warnanya, dan placeholder kolom kode voucher, username, dan password. Bila dikosongkan, memakai teks bawaan tiap desain. Teks yang diketik diamankan (tanda kutip dan tag HTML tidak merusak halaman). Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },  {
    version: "1.23.0",
    date: "2026-10-14",
    title: "Logo dan Background terpisah, sudut form bisa diatur",
    changes: [
      {
        type: "added",
        items: [
          "Pengaturan \"Sudut form (border radius)\" 0–40 px di bagian Kartu form: 0 membuat kartu siku-siku, makin besar makin membulat. Berlaku di desain Minimal; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
      {
        type: "changed",
        items: [
          "Bagian \"Background & Logo\" dipecah menjadi dua menu: \"Logo\" (unggah, galeri admin, letak, tinggi) dan \"Background\" (warna latar halaman, gambar latar, kepekatan lapisan, mode, dan fokus gambar). Pengaturan gambar di dalam form dipindah ke bagian Kartu form.",
        ],
      },
    ],
  },  {
    version: "1.22.1",
    date: "2026-10-14",
    title: "IP cek berurutan 1.1.1.1 – 1.1.1.8",
    changes: [
      {
        type: "changed",
        items: [
          "IP/DNS cek jalur di Load Balance kini berurutan penuh: 1.1.1.1, 1.1.1.2, 1.1.1.3, … sampai 1.1.1.8 untuk ISP ke-1 sampai ke-8 (sebelumnya ISP ke-4 dst. memakai resolver publik lain).",
        ],
      },
    ],
  },  {
    version: "1.22.0",
    date: "2026-10-14",
    title: "Load Balance: Interface List, isian berurutan, target cek 1.1.1.x",
    changes: [
      {
        type: "added",
        items: [
          "Target lokal kini punya tiga pilihan: Interface, Interface List (rule PCC memakai in-interface-list), dan Address List (RFC1918).",
        ],
      },
      {
        type: "changed",
        items: [
          "Isian jalur ISP terisi berurutan sejak awal: ether1 / 192.168.1.1 / 1.1.1.1, ether2 / 192.168.2.1 / 1.1.1.2, ether3 / 192.168.3.1 / 1.1.1.3, dan seterusnya, sehingga tinggal memilih versi RouterOS. Tombol \"Kosongkan\" mengosongkan semua isian, dan \"Reset\" mengembalikan isian berurutan.",
          "Target cek jalur (IP/DNS) memakai 1.1.1.1, 1.1.1.2, 1.1.1.3; ISP ke-4 dan seterusnya memakai resolver publik lain (8.8.8.8, 9.9.9.9, dst.) karena alamat 1.1.1.4 ke atas tidak dijamin menjawab ping.",
        ],
      },
    ],
  },  {
    version: "1.21.1",
    date: "2026-10-14",
    title: "Tampilan Load Balance lebih simpel",
    changes: [
      {
        type: "changed",
        items: [
          "Halaman Load Balance dibuat lebih ringkas: empat kartu saklar diganti deretan tombol kecil (Load balance, Failover, Rasio bandwidth, NAT), pilihan Target lokal jadi dua tombol, dan pengaturan yang jarang dipakai (metode PCC, metode failover, interval, prioritas cadangan) disembunyikan di \"Pengaturan lanjutan\".",
          "Jalur ISP kini berupa tabel satu baris per ISP (WAN, Gateway, Mbps, IP cek) sehingga semua ISP terlihat sekaligus; kolom Mbps dan IP cek hanya muncul bila fiturnya aktif.",
        ],
      },
    ],
  },  {
    version: "1.21.0",
    date: "2026-10-14",
    title: "Load Balance PCC + Failover jadi generator satu layar",
    changes: [
      {
        type: "changed",
        items: [
          "Halaman Load Balance PCC + Failover dirombak dari wizard bertahap menjadi generator satu layar: pengaturan dan kartu jalur ISP di kiri, script hasil yang ikut berubah saat mengisi di kanan.",
        ],
      },
      {
        type: "added",
        items: [
          "Jumlah jalur WAN (2–8 ISP) dipilih langsung; ISP yang sudah diisi tidak hilang saat jumlah diubah.",
          "Target lokal bisa berupa Interface LAN atau IP Address List (RFC1918): mode address list membuat daftar LOCAL-IP, memakai src/dst address-list di rule PCC, dan membatasi NAT ke tujuan di luar jaringan lokal.",
          "Rasio bandwidth: isi kecepatan tiap ISP (Mbps) dan beban dibagi sesuai perbandingannya (maksimal 10 bagian per ISP agar rule mangle tetap wajar), menggantikan isian bobot manual.",
        ],
      },
    ],
  },  {
    version: "1.20.2",
    date: "2026-10-14",
    title: "Autoflush DNS lebih rapi",
    changes: [
      {
        type: "changed",
        items: [
          "Autoflush DNS: komentar scheduler di router kini \"Autoflush DNS cache - By Mikrosetting\"; tombol pilihan cepat (6 jam, 12 jam, dst.) dihapus — interval diisi manual; dan tata letak diratakan: panel Jadwal flush dan Cara pakai berakhir sejajar di bawah.",
        ],
      },
    ],
  },  {
    version: "1.20.1",
    date: "2026-10-14",
    title: "Keterangan perlu login di kartu menu",
    changes: [
      {
        type: "added",
        items: [
          "Kartu menu di beranda yang diatur wajib login kini diberi keterangan \"perlu login\" (dengan ikon gembok), sehingga pengunjung tahu sebelum menekannya. Pengunjung yang sudah login melihat keterangan yang lebih redup.",
        ],
      },
    ],
  },  {
    version: "1.20.0",
    date: "2026-10-13",
    title: "Menu Autoflush DNS",
    changes: [
      {
        type: "added",
        items: [
          "Menu baru Autoflush DNS (/autoflush-dns): membuat scheduler Mikrotik yang menjalankan /ip dns cache flush secara berkala. Interval (menit/jam/hari/minggu) dan jam mulai bisa diatur, ada pilihan cepat (tiap 6 jam, 12 jam, harian 03:00, mingguan), opsi menimpa scheduler lama, dan opsi mencatat setiap flush ke log. Hasilnya script siap tempel (v6 dan v7) atau file .rsc.",
          "Menu ini masuk ke grup Mikrotik bila grup itu ada, dan ke grup Konfigurasi bila belum; urutan dan grupnya tetap bisa diatur dari Dashboard Admin.",
        ],
      },
    ],
  },  {
    version: "1.19.0",
    date: "2026-10-13",
    title: "Batas gambar 300 KB, daftar template dirapikan, pengaturan warna berurutan",
    changes: [
      {
        type: "changed",
        items: [
          "Fitur kompres otomatis gambar latar dihapus. Batas ukuran semua gambar yang diunggah (latar, logo, gambar form, dan galeri admin) kini 300 KB; gambar yang lebih besar ditolak dengan pesan ukuran.",
          "Daftar template dirapikan: jendela lebih lebar dengan kartu tiga kolom yang seragam — thumbnail besar di atas, lalu nama, jenis desain, contoh warna, keterangan, tombol Pratinjau dan Pakai, dan baris aksi admin (Timpa, Hapus) di bawahnya.",
          "Pengaturan di editor diurutkan agar tiap warna tepat di bawah pengaturan yang diwarnainya: Nama hotspot → Warna nama hotspot → Teks sambutan → Warna teks sambutan; Mode login → Warna tombol Voucher → Kecerahan → Warna tombol Login → Warna font tombol; Warna latar halaman di bagian Background & Logo; dan Warna font umum di bagian terakhir.",
        ],
      },
    ],
  },  {
    version: "1.18.0",
    date: "2026-10-13",
    title: "Kompres otomatis gambar latar, batas 200 KB",
    changes: [
      {
        type: "added",
        items: [
          "Gambar latar yang diunggah dikompres otomatis di browser: diperkecil (sisi terpanjang maks 1920 px) dan disimpan ulang sebagai JPEG sampai maksimal 200 KB, lalu ditampilkan catatan hasilnya (mis. 2,6 MB → 141 KB). Gambar yang sudah di bawah 200 KB dipakai apa adanya. Berlaku juga untuk unggahan latar oleh admin ke galeri.",
        ],
      },
      {
        type: "changed",
        items: [
          "Batas ukuran gambar latar kini 200 KB (sebelumnya 600 KB), termasuk untuk galeri latar admin. Berkas asli yang diterima hingga 25 MB.",
        ],
      },
    ],
  },  {
    version: "1.17.0",
    date: "2026-10-13",
    title: "Thumbnail dan pratinjau template",
    changes: [
      {
        type: "added",
        items: [
          "Daftar template menampilkan thumbnail halaman login sungguhan (dimuat saat kartunya terlihat), lengkap dengan nama, keterangan, dan warna utama.",
          "Tombol Pratinjau membuka pratinjau besar yang bisa dicoba (HP iPhone 13 atau Laptop), dengan tombol \"Pakai template ini\".",
        ],
      },
    ],
  },  {
    version: "1.16.1",
    date: "2026-10-13",
    title: "Jadikan desain tersimpan sebagai template",
    changes: [
      {
        type: "added",
        items: [
          "Alur membuat template: rancang halaman login, simpan ke database lewat Simpan / Muat, lalu admin menekan tombol \"Template\" pada desain tersimpan itu untuk menjadikannya template bagi semua pengguna. Hanya admin yang melihat tombol ini; desain tersimpan aslinya tidak berubah.",
        ],
      },
    ],
  },  {
    version: "1.16.0",
    date: "2026-10-13",
    title: "Template Halaman Login Hotspot siap pakai",
    changes: [
      {
        type: "added",
        items: [
          "Template siap pakai: admin merancang desain di editor lalu menerbitkannya lewat tombol Template (seluruh pengaturan, termasuk logo dan latar, ikut tersimpan). Siapa pun, juga tanpa login, bisa memuat template itu ke editor lalu menyesuaikannya.",
          "Admin bisa menimpa isi template dengan desain yang sedang dibuka, atau menghapusnya, dari tombol Template maupun dari bagian \"Template Halaman Login Hotspot\" di Dashboard Admin.",
        ],
      },
    ],
  },  {
    version: "1.15.1",
    date: "2026-10-12",
    title: "Tombol Voucher dan Member satu warna",
    changes: [
      {
        type: "changed",
        items: [
          "Tombol Voucher dan Member kini sama-sama berwarna tombol Voucher. Yang dipilih tampil penuh, bercincin, tulisan tebal, dan bertanda centang; yang tidak dipilih dipudarkan. Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },  {
    version: "1.15.0",
    date: "2026-10-12",
    title: "Warna font umum dan warna teks sambutan",
    changes: [
      {
        type: "added",
        items: [
          "\"Warna font\" untuk seluruh tulisan di halaman login (label, tabel, catatan, footer, kolom isian, dan tombol outline), terpisah dari nama hotspot, teks sambutan, teks berjalan, dan tulisan di dalam tombol berwarna yang masing-masing punya pengaturan sendiri.",
          "\"Warna teks sambutan\" di bagian Nama & sambutan. Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },  {
    version: "1.14.1",
    date: "2026-10-12",
    title: "Warna font tombol bisa diatur",
    changes: [
      {
        type: "added",
        items: [
          "Warna font di dalam tombol berwarna (tombol Login dan tombol Voucher/Member yang aktif) bisa dipilih sendiri, atau dikembalikan ke otomatis (hitam/putih sesuai warna tombol). Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },  {
    version: "1.14.0",
    date: "2026-10-12",
    title: "Warna tabel harga, teks berjalan tanpa latar",
    changes: [
      {
        type: "added",
        items: [
          "Warna tabel harga bisa dipilih sendiri (kepala tabel di desain Minimal, kartu harga di desain Poster); tulisannya menyesuaikan otomatis agar terbaca. Bila tidak dipilih, ikut warna tombol Voucher.",
          "Teks berjalan bisa dibuat tanpa warna latar (hanya tulisan, otomatis mengikuti warna teks kartu), dan warna font-nya bisa dipilih sendiri. Paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },  {
    version: "1.13.1",
    date: "2026-10-12",
    title: "Form tidak lagi terdorong ke bawah oleh logo",
    changes: [
      {
        type: "fixed",
        items: [
          "Saat logo diletakkan di atas form, kartu form tetap tepat di tengah layar: logo menempati ruang kosong di atasnya (dan footer di luar form di ruang kosong bawahnya) sehingga tidak mendorong form ke bawah. Paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },  {
    version: "1.13.0",
    date: "2026-10-12",
    title: "Letak logo dan footer, saklar WhatsApp",
    changes: [
      {
        type: "added",
        items: [
          "Logo bisa diletakkan di dalam kartu form atau di atas kartu (di luar form).",
          "Teks footer bisa diletakkan di dalam kartu form atau di bawah kartu (di luar form); di atas gambar latar footer diberi alas gelap tipis agar terbaca.",
          "Tombol WhatsApp punya saklar tampil/sembunyi tanpa menghapus nomornya. Pengaturan WhatsApp dan \"Catatan & footer\" kini dipisah menjadi dua bagian. Letak logo dan footer berlaku di desain Minimal; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
      {
        type: "changed",
        items: ["Bagian \"Gambar\" di editor diganti namanya menjadi \"Background & Logo\"."],
      },
    ],
  },  {
    version: "1.12.0",
    date: "2026-10-12",
    title: "Warna teks berjalan sendiri, warna tombol Voucher, latar bawaan baru",
    changes: [
      {
        type: "added",
        items: [
          "Teks berjalan punya warna sendiri: warna bar (bawaan abu kebiruan gelap #1e293b) dan warna tulisan (otomatis terbaca, atau pilih sendiri), tidak lagi mengikuti warna tema.",
        ],
      },
      {
        type: "changed",
        items: [
          "Pengaturan \"Warna tema\" diganti \"Warna tombol Voucher\" (beserta kecerahannya). Warna ini dipakai tombol Voucher/Member yang aktif, dan tetap menjadi dasar warna judul tabel, tautan, serta tombol Login bila warna tombol Login tidak dipilih sendiri.",
          "Warna latar halaman bawaan kini #eef2f7.",
        ],
      },
    ],
  },  {
    version: "1.11.0",
    date: "2026-10-12",
    title: "Teks berjalan bisa dimatikan dan dipindah, pengaturan tampilan dipisah",
    changes: [
      {
        type: "added",
        items: [
          "Teks berjalan di Halaman Login Hotspot kini punya saklar tampil/sembunyi (teksnya tidak terhapus) dan pilihan letak: di atas atau di bawah form. Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
      {
        type: "changed",
        items: [
          "Bagian \"Tampilan\" di editor dipecah jadi tiga bagian terpisah yang bisa dibuka-tutup: \"Nama & sambutan\", \"Warna\", dan \"Kartu form\".",
        ],
      },
    ],
  },  {
    version: "1.10.0",
    date: "2026-10-12",
    title: "Warna nama hotspot dan tombol Login",
    changes: [
      {
        type: "added",
        items: [
          "Warna tulisan nama hotspot dan warna tombol Login bisa dipilih sendiri di Halaman Login Hotspot (warna siap pakai atau bebas), atau dikembalikan ke otomatis. Warna tulisan di dalam tombol menyesuaikan sendiri agar terbaca. Berlaku di desain Minimal dan Poster; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },  {
    version: "1.9.0",
    date: "2026-10-12",
    title: "Garis tepi form login bisa diatur",
    changes: [
      {
        type: "added",
        items: [
          "Pengaturan \"Garis tepi form\" di Halaman Login Hotspot: tebal 0–8 px (0 = tanpa garis) dan warna garis sendiri, atau otomatis mengikuti warna tema. Berlaku di desain Minimal; paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },  {
    version: "1.8.1",
    date: "2026-10-12",
    title: "Kartu login tanpa garis tebal di atas",
    changes: [
      {
        type: "changed",
        items: [
          "Garis aksen tebal di sisi atas kartu form login dihapus; kartu kembali berbingkai tipis rata di semua sisi. Paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },  {
    version: "1.8.0",
    date: "2026-10-12",
    title: "Kecerahan warna tema bisa diatur",
    changes: [
      {
        type: "added",
        items: [
          "Slider \"Kecerahan warna tema\" (50–150%) di Halaman Login Hotspot: menggelapkan atau menerangkan warna tema yang dipilih tanpa mengganti warnanya, lengkap dengan contoh warna hasil dan tombol atur ulang 100%. Warna teks di atas tombol dan tabel menyesuaikan otomatis agar tetap terbaca.",
        ],
      },
    ],
  },  {
    version: "1.7.3",
    date: "2026-10-12",
    title: "Warna tema lebih menyatu di halaman login",
    changes: [
      {
        type: "changed",
        items: [
          "Desain Minimal: warna tema kini juga dipakai di judul, tautan, judul tabel, garis bingkai kartu (dengan aksen tebal di atas kartu), dan garis tombol Voucher/Member — bukan hanya tombol dan tabel. Paket halaman login perlu di-upload ulang ke router.",
        ],
      },
      {
        type: "fixed",
        items: [
          "Warna tema yang terang (kuning, biru langit) tidak lagi membuat judul dan tautan sulit dibaca di atas kartu putih: untuk teks, warna otomatis digelapkan secukupnya sampai kontrasnya cukup. Footer tidak lagi dipudarkan.",
        ],
      },
    ],
  },  {
    version: "1.7.2",
    date: "2026-10-12",
    title: "Halaman login tanpa alamat IP",
    changes: [
      {
        type: "changed",
        items: [
          "Tulisan \"IP Anda …\" di bawah form login dihapus dari desain Minimal dan Poster. Teks footer tetap tampil bila diisi. Paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },  {
    version: "1.7.1",
    date: "2026-10-12",
    title: "Bawaan baru Halaman Login Hotspot",
    changes: [
      {
        type: "changed",
        items: [
          "Nilai bawaan desain baru: lebar form 390 px, kepekatan lapisan gelap latar 0%, dan mode gambar latar \"Penuh\". Desain yang sudah tersimpan tetap memakai nilainya sendiri.",
        ],
      },
    ],
  },  {
    version: "1.7.0",
    date: "2026-10-12",
    title: "Galeri logo dan rekomendasi ukuran gambar",
    changes: [
      {
        type: "added",
        items: [
          "Galeri logo siap pakai: admin mengunggahnya di Dashboard Admin (PNG, JPG, WEBP, atau SVG, maks 200 KB), dan semua pengguna Halaman Login Hotspot bisa langsung memilihnya. Pengguna tetap bisa mengunggah logo sendiri.",
          "Kotak rekomendasi ukuran di editor dan di dashboard admin: logo 400 × 160 px (rasio 5:2, PNG/SVG transparan), latar 1920 × 1080 px (16:9, JPG) atau 1080 × 1920 px untuk HP tegak.",
        ],
      },
    ],
  },  {
    version: "1.6.4",
    date: "2026-10-12",
    title: "Model baru: hEX refresh (E50UG)",
    changes: [
      {
        type: "added",
        items: ["Model Mikrotik hEX refresh (E50UG) di pilihan Type Mikrotik: 5 port Gigabit Ethernet, hanya RouterOS v7."],
      },
    ],
  },  {
    version: "1.6.3",
    date: "2026-10-11",
    title: "Latar tidak lagi terpotong di layar laptop",
    changes: [
      {
        type: "added",
        items: [
          "Mode gambar \"Utuh + kabur\" (kini bawaan): seluruh gambar latar terlihat di tengah tanpa terpotong, dan sisi layar yang kosong diisi salinan gambar yang dikaburkan. Berlaku di desain Minimal dan Poster; mode Penuh, Utuh, dan Tarik tetap tersedia. Paket halaman login perlu di-upload ulang ke router.",
        ],
      },
    ],
  },  {
    version: "1.6.2",
    date: "2026-10-11",
    title: "Perbaikan edit nama grup",
    changes: [
      {
        type: "fixed",
        items: [
          "Nama grup menu di dashboard admin bisa diketik dengan lancar; sebelumnya kursor terlepas di setiap huruf. Nama diterapkan saat Enter atau pindah kolom, dan nama kosong atau kembar dengan grup lain dibatalkan.",
        ],
      },
    ],
  },  {
    version: "1.6.1",
    date: "2026-10-11",
    title: "File .rsc siap di-restore",
    changes: [
      {
        type: "changed",
        items: [
          "File .rsc yang diunduh dari Setup Mikrotik Baru kini diawali petunjuk restore: upload ke Files lalu /import, atau restore total lewat /system reset-configuration run-after-reset, plus cara menyimpannya sebagai file .backup asli router. Tampilan script di layar tidak berubah.",
        ],
      },
    ],
  },  {
    version: "1.6.0",
    date: "2026-10-11",
    title: "Studio pratinjau, iPhone 13, dan konfirmasi logout",
    changes: [
      {
        type: "added",
        items: [
          "Popup konfirmasi sebelum keluar dari akun (di beranda dan di Setup Mikrotik Baru).",
          "Pilihan \"Mode gambar\" untuk latar halaman login: Penuh (menutupi layar), Utuh (seluruh gambar terlihat), atau Tarik (memenuhi layar).",
        ],
      },
      {
        type: "changed",
        items: [
          "Pratinjau Halaman Login Hotspot dibuat seperti studio: panel pratinjau sejajar dan setinggi menu edit di kiri, memenuhi layar tanpa perlu menggulir halaman.",
          "Ukuran pratinjau HP mengikuti iPhone 13 (390 × 844), dengan sudut layar yang lebih membulat.",
        ],
      },
    ],
  },  {
    version: "1.5.3",
    date: "2026-10-11",
    title: "Judul dan ikon tab mengikuti identitas situs",
    changes: [
      {
        type: "changed",
        items: [
          "Judul tab browser kini memakai nama situs dari dashboard admin (mis. \"Cek Mikrotik — Nama Situs\"), dan ikon tab (favicon) memakai logo yang diunggah di sana. Tanpa logo, ikon bawaan tetap dipakai.",
        ],
      },
    ],
  },  {
    version: "1.5.2",
    date: "2026-10-11",
    title: "Latar halaman login menyesuaikan ukuran layar",
    changes: [
      {
        type: "fixed",
        items: [
          "Gambar latar pada desain Minimal kini ditaruh di lapisan tetap seukuran layar, sehingga selalu menutupi seluruh layar HP (tegak maupun mendatar), tablet, dan laptop — tidak lagi melar atau membesar saat isi halaman panjang karena tabel paket. Paket halaman login perlu di-upload ulang ke router.",
        ],
      },
      {
        type: "added",
        items: [
          "Pilihan \"Fokus gambar\" (tengah, atas, bawah, kiri, kanan) untuk menentukan sisi gambar latar yang tetap terlihat saat gambar dipotong menyesuaikan layar.",
        ],
      },
    ],
  },  {
    version: "1.5.1",
    date: "2026-10-11",
    title: "Pengaturan menu & grup lebih mudah",
    changes: [
      {
        type: "changed",
        items: [
          "Menu & grup di dashboard admin kini berupa satu kartu per grup: nama grup bisa diedit langsung di judulnya, lengkap dengan panah geser dan tombol tambah menu.",
          "Panah ↑↓ pada menu bergerak lintas grup — di ujung sebuah grup, menu pindah ke grup tetangga — jadi tidak perlu membuka pengaturan lain untuk memindahkan menu.",
        ],
      },
    ],
  },  {
    version: "1.5.0",
    date: "2026-10-11",
    title: "Kalkulator IP, grup menu, dan dashboard admin lebih ringkas",
    changes: [
      {
        type: "added",
        items: [
          "Halaman Kalkulator IP (/kalkulator-ip): network, broadcast, rentang host, netmask, wildcard, jenis alamat, tampilan biner, pembagian subnet, dan perintah RouterOS siap salin. Tersedia sebagai menu yang bisa diatur dari dashboard admin.",
          "Grup menu: menu di beranda dikelompokkan (bawaan \"Konfigurasi\" dan \"Alat\"); nama, urutan, dan isi grup diatur dari dashboard admin.",
        ],
      },
      {
        type: "changed",
        items: [
          "Dashboard admin dibuat dropdown per bagian supaya tidak panjang digulir; identitas situs, tombol WhatsApp, dan teks beranda digabung di \"Pengaturan umum\".",
        ],
      },
    ],
  },  {
    version: "1.4.1",
    date: "2026-10-11",
    title: "Login hotspot terasa lebih cepat",
    changes: [
      {
        type: "changed",
        items: [
          "Tombol Login di halaman login hotspot langsung berputar dan menampilkan \"Memproses…\" saat ditekan, jadi tidak terlihat macet saat router memproses.",
        ],
      },
      {
        type: "fixed",
        items: [
          "Halaman \"Berhasil masuk\" kini langsung mengalihkan, tidak lagi menunggu logo dan gambar latar selesai dimuat lebih dulu. Paket halaman login perlu di-upload ulang ke router agar berlaku.",
        ],
      },
    ],
  },  {
    version: "1.4.0",
    date: "2026-10-11",
    title: "Logo, nama situs, dan tombol WhatsApp dari admin",
    changes: [
      {
        type: "added",
        items: [
          "Logo dan nama situs diatur dari Dashboard Admin; tampil di pojok kiri atas beranda dan di footer.",
          "Tombol WhatsApp (CTA) di beranda dengan nomor, teks tombol, dan pesan awal yang diatur dari Dashboard Admin, plus pilihan tombol melayang di pojok kanan bawah.",
        ],
      },
      {
        type: "fixed",
        items: [
          "Logout tampak tidak berfungsi karena nginx menyimpan cache halaman beranda; aplikasi kini meminta nginx tidak men-cache halaman dinamis, dan cookie sesi dihapus lewat jalur cadangan.",
        ],
      },
    ],
  },  {
    version: "1.3.0",
    date: "2026-10-11",
    title: "Galeri latar untuk Halaman Login Hotspot",
    changes: [
      {
        type: "added",
        items: [
          "Admin bisa mengunggah galeri latar siap pakai di Dashboard Admin; semua pengguna Halaman Login Hotspot bisa langsung memilihnya, dan tetap bisa mengunggah latar sendiri.",
        ],
      },
      {
        type: "fixed",
        items: [
          "Daftar akun di Kelola Pengguna langsung bertambah setelah akun dibuat, dan tidak lagi bisa tertahan cache browser/proxy.",
        ],
      },
    ],
  },  {
    version: "1.2.0",
    date: "2026-10-11",
    title: "Dashboard admin, analitik menu, dan akses menu per pengaturan",
    changes: [
      {
        type: "added",
        items: [
          "Dashboard Admin (/admin), hanya bisa dibuka admin: ringkasan pengguna & data tersimpan, pengaturan menu beranda, versi aplikasi, dan changelog terbaru.",
          "Pengaturan per menu: tampil/sembunyi, mode pengembangan (hanya admin yang bisa membuka), dan wajib login atau bebas diakses.",
          "Tambah, hapus, dan urutkan menu beranda sendiri (alamat dalam situs atau tautan luar, dengan pilihan ikon).",
          "Pengaturan teks beranda: judul, kalimat pembuka, tombol utama, bagian cuplikan/jaminan, dan footer.",
          "Analitik: jumlah pemakaian tiap menu dihitung dan ditampilkan di kartu menu serta di dashboard admin. Tanpa data pribadi; satu browser dihitung sekali per menu dalam 30 menit.",
          "Komentar interface pada Setup Mikrotik Baru (tertutup secara default), ditulis ke script lewat /interface set.",
        ],
      },
      {
        type: "changed",
        items: [
          "Logika login: beranda kini terbuka untuk umum dan menampilkan username saat sudah login. Menu hanya meminta login bila diatur begitu di dashboard admin; yang sudah login bisa membuka semua menu.",
          "Menu beranda dibuat lebih ringkas: kartu kecil berisi ikon, judul, dan satu kalimat.",
          "Pilihan Type Mikrotik di Setup kini punya kolom cari.",
        ],
      },
    ],
  },
  {
    version: "1.1.0",
    date: "2026-10-10",
    title: "Halaman Login Hotspot lebih lengkap",
    changes: [
      {
        type: "added",
        items: [
          "Simpan dan muat desain halaman login hotspot ke database (butuh akun), termasuk logo dan gambar.",
          "Pratinjau bisa dialihkan ke ukuran HP, tablet, dan laptop; pratinjau tetap di tempat saat menu edit di kiri digulir.",
          "Warna form, kepekatan form sampai 0% (tembus pandang), lebar form yang bisa diatur, dan gambar di dalam form.",
          "Menu edit dikelompokkan jadi bagian yang bisa dibuka-tutup.",
        ],
      },
      {
        type: "changed",
        items: [
          "Desain dipangkas menjadi Minimal (bawaan) dan Poster; pilihan Voucher, Korporat, dan Gelap Modern dihapus.",
          "Tabel paket dirombak: kepala berwarna, baris selang-seling, harga rata kanan.",
        ],
      },
      {
        type: "fixed",
        items: [
          "Kartu form tidak lagi punya scroll sendiri saat isinya panjang; yang menggulir seluruh halaman.",
          "Daftar desain tersimpan langsung diperbarui setelah menyimpan, dengan pesan error yang jelas bila server menolak.",
        ],
      },
    ],
  },
  {
    version: "1.0.0",
    date: "2026-09-30",
    title: "Login & riwayat konfigurasi di database",
    changes: [
      {
        type: "added",
        items: [
          "Sistem login (username/password) khusus menu Setup Mikrotik Baru.",
          "Riwayat konfigurasi tersimpan di database MySQL — bisa dimuat ulang dari perangkat lain selama login dengan akun yang sama.",
          "Panel admin (/admin/users) untuk mendaftarkan akun pengguna baru.",
          "Peran Admin bisa melihat riwayat konfigurasi milik semua akun, tidak hanya miliknya sendiri.",
        ],
      },
      {
        type: "changed",
        items: [
          "Menu Setup Mikrotik Baru kini wajib login. Load Balance & Fail Over dan Halaman Login Hotspot tetap bisa dipakai publik tanpa akun.",
          "Dialog Simpan/Muat menambah bagian \"Riwayat di server\" berdampingan dengan opsi lama \"Tersimpan di browser ini\".",
          "Script update server diganti nama dari `deploy.sh` jadi `update.sh`, sekaligus ditambah pra-pemeriksaan (`.env` ada, git bersih) dan pencatatan ke `update.log`.",
        ],
      },
    ],
  },
  {
    version: "0.7.0",
    date: "2026-09-30",
    title: "Polish UI/UX",
    changes: [
      {
        type: "changed",
        items: [
          "Landing page: hapus badge kicker dan teks gradient pada judul, sesuai prinsip desain yang lebih bersih.",
          "Gabungkan kartu menu \"Load Balance PCC\" dan \"Fail Over\" jadi satu kartu — sebelumnya keduanya mengarah ke halaman builder yang sama.",
          "Rapikan duplikasi kode: fungsi unduh file dan pewarnaan sintaks script dipindah jadi helper bersama (`lib/download.ts`, `lib/script-highlight.tsx`).",
        ],
      },
    ],
  },
  {
    version: "0.6.1",
    date: "2026-08-15",
    title: "Perbaikan bug",
    changes: [
      {
        type: "fixed",
        items: ["Modal tidak lagi merebut fokus balik ke tombol tutup di setiap ketikan."],
      },
    ],
  },
  {
    version: "0.6.0",
    date: "2026-08-11",
    title: "Load Balance & Fail Over jadi menu sendiri",
    changes: [
      {
        type: "added",
        items: [
          "Menu baru: Load Balance PCC multi-ISP dengan failover recursive gateway.",
          "Metode failover tambahan: Netwatch Ping dan Scheduler Check, selain Recursive Gateway.",
        ],
      },
      {
        type: "changed",
        items: [
          "Halaman Login dipindah keluar dari wizard Setup jadi menu tersendiri.",
          "Load Balance (PCC) dan Failover kini independen — bisa diaktifkan salah satu atau keduanya.",
        ],
      },
    ],
  },
  {
    version: "0.5.0",
    date: "2026-08-10",
    title: "Wireless, anti-tethering, desain Poster",
    changes: [
      {
        type: "added",
        items: [
          "Section Wireless supaya hotspot di perangkat yang punya radio Wi-Fi (hAP, dst) benar-benar berfungsi.",
          "Anti-tethering lewat penurunan TTL ke klien.",
          "Desain halaman login \"Poster\", mengikuti tata letak PRONET.",
        ],
      },
    ],
  },
  {
    version: "0.4.0",
    date: "2026-08-08",
    title: "BAST & halaman login jadi langkah sendiri",
    changes: [
      { type: "added", items: ["Dokumen Berita Acara Serah Terima (BAST) untuk pelanggan."] },
      { type: "changed", items: ["Editor halaman login dipisah jadi langkah tersendiri di wizard Setup."] },
    ],
  },
  {
    version: "0.3.0",
    date: "2026-08-07",
    title: "PPPoE multi-profile, tema terang, preset siap pakai",
    changes: [
      {
        type: "added",
        items: [
          "Dukungan banyak profile PPPoE dalam satu konfigurasi.",
          "Tema terang untuk UI generator.",
          "Konfigurasi siap pakai (preset) yang mencakup hotspot dan PPPoE.",
          "Model RB450Gx4 ditambahkan ke database perangkat.",
          "Pengaturan ukuran logo pada halaman login hotspot.",
        ],
      },
      {
        type: "fixed",
        items: ["Pratinjau halaman login tidak lagi menggeser posisi scroll saat mengetik."],
      },
    ],
  },
  {
    version: "0.2.0",
    date: "2026-08-06",
    title: "Database model & halaman login hotspot",
    changes: [
      {
        type: "added",
        items: [
          "Branding Mikrosetting pada script hasil generate dan UI.",
          "Panduan deploy ke aaPanel (Node.js + PM2), termasuk `deploy.sh`.",
          "Database model Mikrotik diperluas menjadi 47 entri.",
          "Template halaman login hotspot dengan kustomisasi warna, logo, dan gambar latar.",
          "Paket hotspot lengkap sebagai satu folder (bukan hanya satu file HTML).",
        ],
      },
      {
        type: "changed",
        items: ["Urutan wizard: manajemen user dipindah ke langkah terakhir, firewall default nonaktif."],
      },
      {
        type: "fixed",
        items: [
          "Script hasil generate aman ditempel ulang di router yang sudah pernah dikonfigurasi.",
          "Berhenti mengirim parameter comment= ke menu Mikrotik yang menolaknya.",
        ],
      },
    ],
  },
  {
    version: "0.1.0",
    date: "2026-08-05",
    title: "Rilis awal — Setup Mikrotik Baru",
    changes: [
      {
        type: "added",
        items: [
          "Builder Setup Mikrotik Baru (menu pertama) — seluruh proses generate berjalan di browser.",
          "Alur wizard langkah-per-langkah untuk mengisi konfigurasi.",
          "Simpan & muat konfigurasi di penyimpanan browser (localStorage).",
        ],
      },
    ],
  },
];

export const APP_VERSION = CHANGELOG[0].version;
