# Pagerayu

Pagerayu adalah platform **undangan pernikahan digital** tempat pengguna dapat membuat, mengedit, membayar, dan membagikan undangan secara mandiri. Undangan dapat diakses melalui URL pribadi, dilengkapi galeri foto, cerita, musik, video, informasi hadiah, serta kartu ucapan dari tamu.

Pembayaran online diproses melalui **Midtrans Snap** dengan kanal **QRIS** (kanal pembayaran diatur melalui dashboard Midtrans).

## Fitur Utama

- **Katalog 14 tema**: Wayang, Islamic Blue, Cherry Blossom, Maroon Flower, Sunflower, Lily, Lavender, Sakura, Daisy, Blue Flower, Luxury Gold, Red Autumn, Crimson Ruby, dan Celeste Ocean.
- **Editor undangan** untuk mengubah teks, data mempelai, foto, cover, jadwal akad/resepsi, timezone, musik YouTube, video, galeri, story, dan rekening hadiah.
- **Kartu ucapan & RSVP** dari tamu, dengan password untuk menghapus ucapan.
- **Galeri maksimal 10 foto** dan story dengan kompresi gambar otomatis.
- **Berbagi undangan** melalui WhatsApp dengan template Muslim dan non-Muslim, termasuk nama tamu.
- **Penghitung pengunjung** undangan.
- **Atribusi seller** berupa logo, nama, alamat, dan tombol WhatsApp seller pada undangan.
- **Login Google** melalui NextAuth, dengan role `CONSUMER`, `SELLER`, dan `ADMIN` serta hak akses berbasis permission.
- **Harga transparan**: Rp 70.000 per undangan untuk konsumen dan Rp 35.000 untuk seller (nilai default tema, dapat diubah melalui database).
- **Program seller**: admin dapat menaikkan pengguna menjadi seller melalui `/seller`; seller mendapatkan harga khusus, voucher undangan gratis, dan challenge berhadiah voucher.
- **Keranjang & checkout** hingga 10 undangan dalam satu transaksi.
- **Riwayat transaksi**, pembatalan transaksi tertunda, serta tempat sampah dengan fitur restore dan hapus permanen.
- **Cron pembersihan** undangan kedaluwarsa beserta file gambarnya.
- **Halaman kebijakan** privasi, pengembalian dana, pengiriman, dan kontak.

## Tech Stack

| Kategori | Teknologi |
| --- | --- |
| Framework | Next.js 15 (App Router, Server Actions, Turbopack) |
| Bahasa | TypeScript |
| UI | React 18, Tailwind CSS 3, React Icons |
| Database | PostgreSQL |
| ORM | Prisma 6 |
| Autentikasi | NextAuth v5 (Google OAuth) |
| Pembayaran | Midtrans Snap (QRIS) |
| Validasi form | Valibot, React Hook Form |
| Pengolahan gambar | Sharp, browser-image-compression, image-size |
| Utilitas UI | react-hot-toast, react-slick, react-player, react-timer-hook, autosize |
| Testing | Jest, React Testing Library |
| Proses produksi | PM2, package `cron` |

## Alur Singkat

1. Pengguna login dengan Google.
2. Pengguna memilih tema di `/katalog` lalu membuat undangan di `/create`.
3. Undangan baru berstatus **belum dibayar** dan memiliki masa berlaku awal 2 hari.
4. Pengguna memilih undangan di `/checkout` (maksimal 10) lalu diarahkan ke halaman pembayaran Midtrans Snap/QRIS.
5. Midtrans mengirim notifikasi ke `/api/midtrans-hook/payment`.
6. Setelah pembayaran berhasil (`settlement`), status undangan menjadi **lunas** dan masa aktifnya diperpanjang 1 tahun.
7. Undangan dapat diedit dan dibagikan melalui `/inv/{tema}/{url}`.

### Status Undangan

| Nilai | Status | Keterangan |
| --- | --- | --- |
| `5` | `UNPAID` | Undangan sudah dibuat, belum dibayar |
| `1` | `WAITPAYMENT` | Transaksi dibuat dan menunggu pembayaran |
| `20` | `PAID` | Pembayaran berhasil, undangan aktif |

## Struktur Project

```text
src/
├── app/
│   ├── (authenticated)/      # Halaman setelah login: undangan, create, checkout, transaksi, trash, seller
│   ├── api/
│   │   ├── auth/             # Handler NextAuth
│   │   └── midtrans-hook/    # Webhook notifikasi Midtrans
│   ├── inv/
│   │   ├── actions/          # Server Action untuk edit undangan, galeri, ucapan, hadiah, dll.
│   │   ├── components/       # Komponen bersama seluruh tema
│   │   ├── context/          # Context modal dan state editor
│   │   └── (themes)/         # Implementasi 14 tema undangan
│   ├── katalog/              # Katalog tema
│   ├── raise/                # Halaman ongoing, expired, forbidden
│   └── privacy/, refund-policy/, delivery-policy/, contact/
├── components/               # Komponen UI bersama
├── cron/                     # Runner dan job pembersihan undangan
├── helpers/                  # Database, auth, Midtrans, kompresi, format, dsb.
├── prisma/
│   ├── schema.prisma         # Skema database
│   └── seeds/                # Seed role, permission, tema, pembayaran, sample undangan
├── schemas/                  # Skema validasi Valibot
└── middleware.ts             # Proteksi route dan pengecekan permission
```

Setiap tema berada di `src/app/inv/(themes)/{nama-tema}/[url]/` dan umumnya terdiri dari `page.tsx`, `client.tsx`, `cover.tsx`, `wrapper.tsx`, `background.tsx`, serta `template.ts`. Undangan contoh dapat diakses melalui `/inv/{nama-tema}/sample`.

## Menjalankan di Lokal

### Prasyarat

- Node.js 20+ dan npm
- PostgreSQL
- Direktori penyimpanan gambar yang dapat ditulis

### Langkah

```bash
# 1. Install dependency (Prisma Client juga di-generate otomatis)
npm install

# 2. Buat file environment
touch .env.local
# Isi variabelnya sesuai daftar di bagian Environment Variables

# 3. Siapkan direktori upload
mkdir -p /path/ke/penyimpanan/foto

# 4. Sinkronkan skema database
npm run prisma-push

# 5. Isi data awal (role, permission, tema, metode pembayaran, undangan sample)
npm run prisma-seed

# 6. Jalankan development server
npm run dev
```

Buka **http://localhost:4000**. Development server berjalan di port `4000` dengan Turbopack.

> Project ini belum memiliki riwayat migrasi Prisma. Gunakan `npm run prisma-push` untuk menyinkronkan `schema.prisma` ke database.

## Environment Variables

Buat file `.env.local` di root project. Variabel yang digunakan:

| Variabel | Wajib | Keterangan |
| --- | --- | --- |
| `DATABASE_URL` | Ya | Connection string PostgreSQL, contoh `postgresql://user:pass@localhost:5432/pagerayu` |
| `GOOGLE_CLIENT_ID` | Ya | Client ID Google OAuth |
| `GOOGLE_CLIENT_SECRET` | Ya | Client Secret Google OAuth |
| `AUTH_SECRET` | Ya | Secret NextAuth v5, gunakan string acak panjang |
| `AUTH_URL` | Disarankan | URL aplikasi, contoh `http://localhost:4000` atau `https://pagerayu.com` |
| `MIDTRANS_SERVER_KEY` | Ya | Server key Midtrans untuk membuat transaksi dan verifikasi signature |
| `MIDTRANS_CREATE_API` | Ya | Endpoint Snap, contoh sandbox `https://app.sandbox.midtrans.com/snap/v1/transactions` |
| `MIDTRANS_CANCEL_API` | Ya | Endpoint cancel, harus mengandung placeholder `#ORDER_ID#`, contoh `https://api.sandbox.midtrans.com/v2/#ORDER_ID#/cancel` |
| `NEXT_PUBLIC_HOSTNAME` | Ya | Domain tanpa protokol, contoh `pagerayu.com`; dipakai untuk URL undangan |
| `NEXT_PUBLIC_PHOTO_BASEURL` | Ya | Base URL untuk menyajikan foto upload, contoh `https://photo.pagerayu.com/` (perhatikan trailing slash) |
| `PHOTO_PATH` | Ya | Path absolut direktori penyimpanan foto di server |
| `DELETE_CRON` | Ya untuk cron | Ekspresi cron pembersihan, contoh `0 1 * * *` |
| `EVENT_CHALLENGE` | Opsional | Jumlah undangan yang harus dibeli seller untuk mendapatkan voucher gratis |
| `NEXT_PUBLIC_PREVIEW` | Opsional | Jika diisi, tampil label “Preview” di aplikasi |
| `NEXT_PUBLIC_DEVELOPMENT` | Opsional | Jika diisi, musik undangan tidak diputar otomatis saat cover dibuka |

Contoh `.env.local`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/pagerayu"

GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
AUTH_SECRET=""
AUTH_URL="http://localhost:4000"

MIDTRANS_SERVER_KEY=""
MIDTRANS_CREATE_API="https://app.sandbox.midtrans.com/snap/v1/transactions"
MIDTRANS_CANCEL_API="https://api.sandbox.midtrans.com/v2/#ORDER_ID#/cancel"

NEXT_PUBLIC_HOSTNAME="localhost:4000"
NEXT_PUBLIC_PHOTO_BASEURL="http://localhost:5002/"
PHOTO_PATH="/path/ke/penyimpanan/foto"

DELETE_CRON="0 1 * * *"
EVENT_CHALLENGE="5"
```

> `PHOTO_PATH` adalah lokasi penyimpanan di filesystem, sedangkan `NEXT_PUBLIC_PHOTO_BASEURL` adalah URL publik yang menyajikan direktori tersebut. File foto disimpan di filesystem lokal, bukan object storage.

## Scripts

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan development server di port 4000 dengan Turbopack |
| `npm run build` | Build production |
| `npm start` | Menjalankan hasil build di port 4000 |
| `npm run lint` | Menjalankan ESLint |
| `npm test` | Menjalankan Jest |
| `npm run prisma-pull` | Menarik skema dari database |
| `npm run prisma-push` | Menyinkronkan `schema.prisma` ke database |
| `npm run prisma-seed` | Menjalankan seed database |
| `npm run prisma-generate` | Generate Prisma Client |
| `npm run prisma-studio` | Membuka Prisma Studio |
| `npm run cron` | Menjalankan cron runner pembersihan undangan |

## Pembayaran & Webhook Midtrans

- Checkout membuat transaksi melalui `createSnap()` di `src/helpers/midtrans.ts`, menyimpan transaksi tertunda, lalu mengarahkan pengguna ke `redirect_url` Midtrans.
- Transaksi lama yang masih tertunda akan dibatalkan sebelum transaksi baru dibuat.
- Webhook menerima notifikasi di:

  ```text
  https://domain-anda.com/api/midtrans-hook/payment
  ```

- Signature Midtrans diverifikasi menggunakan SHA-512 dari `order_id + status_code + gross_amount + MIDTRANS_SERVER_KEY`.
- Status yang ditangani:
  - `pending` → undangan menjadi `WAITPAYMENT`
  - `settlement` → undangan menjadi `PAID`, transaksi dicatat, dan masa aktif menjadi 1 tahun
  - `expire`, `cancel`, `deny`, `failure` → undangan kembali `UNPAID` dan transaksi tertunda dihapus
- Untuk seller, pembayaran yang berhasil juga memperbarui sisa challenge dan dapat membuat voucher gratis.

Daftarkan URL webhook tersebut di dashboard Midtrans dan aktifkan kanal QRIS sesuai kebutuhan.

## Cron Pembersihan

Cron dijalankan terpisah dari web server:

```bash
npm run cron
```

Job akan menghapus:

- Undangan berstatus `PAID` yang sudah melewati `expiredAt`.
- Undangan belum dibayar yang sudah kedaluwarsa lebih dari 7 hari.
- Undangan di tempat sampah yang sudah lebih dari 7 hari.
- Folder foto milik undangan yang dihapus.

Jadwal diatur melalui `DELETE_CRON` dan menggunakan timezone `Asia/Jakarta`.

## Deployment

1. Build aplikasi dengan `npm run build`.
2. Siapkan PostgreSQL, direktori `PHOTO_PATH`, dan konfigurasi environment produksi.
3. Jalankan web server dan cron secara terpisah. Repo menyediakan konfigurasi PM2 di `ecosystem.config.js`:

   ```bash
   pm2 start ecosystem.config.js
   ```

   Proses `app` menjalankan `npm start` dan proses `cron` menjalankan `npm run cron`.

4. Gunakan reverse proxy (misalnya Nginx) untuk mengarahkan domain ke port `4000`.
5. Pastikan direktori upload memiliki disk persisten dan dapat diakses melalui `NEXT_PUBLIC_PHOTO_BASEURL`.
6. Jika nanti mengaktifkan optimasi gambar Next.js, sesuaikan `remotePatterns` pada `next.config.ts` dengan domain foto yang dipakai.

> Aplikasi ini menyimpan upload di filesystem lokal dan membutuhkan proses cron tersendiri. Pastikan platform deployment mendukung keduanya.

## Testing

```bash
npm test
npm run lint
```

Contoh test saat ini berada di `__tests__/helpers/utils.test.ts`.

## Kontak

- Email: support@pagerayu.com
- GitHub: [dollarplanet/pagerayu](https://github.com/dollarplanet/pagerayu)
- Kebijakan privasi: `/privacy`
- Kebijakan pengembalian dana: `/refund-policy`
- Kebijakan pengiriman: `/delivery-policy`
