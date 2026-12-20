# Portofolio Agnes Angger Kinanti

Website portofolio pribadi (HTML, CSS, dan JavaScript native) untuk tugas Website Development GDGoC UNSRI.

## Struktur

```
agnes_portfolio/
├── index.html   # struktur halaman (HTML semantik)
├── style.css    # seluruh gaya dan responsive layout
├── script.js    # interaksi: menu mobile, cursor glow, reveal on scroll, acak meme
├── assets/
│   ├── memes/     # gambar untuk section Meme Corner
│   ├── images/    # foto profil
│   ├── projects/  # screenshot proyek (Code Caffe, WaroengAsix.Id)
│   └── stickers/  # stiker dekoratif (WebP transparan)
└── README.md
```

## Cara Menjalankan

Tidak perlu instalasi atau backend.

1. Unduh atau clone repository ini.
2. Buka `index.html` langsung di browser, atau jalankan server lokal:
   ```bash
   npx serve .
   ```
   (atau ekstensi Live Server di VS Code).

## Fitur

- Halaman dengan bagian About, Skills, Works, Experience, Meme Corner, dan Contact (termasuk blok "A Little About Me" tentang hobi membaca manhwa)
- Desain responsif (desktop dan mobile) dengan menu hamburger
- Interaksi dengan JavaScript: menu mobile, efek cursor glow, animasi reveal saat scroll, tombol acak meme
- Stiker dekoratif melayang (aria-hidden, nonaktif saat prefers-reduced-motion, disederhanakan di mobile)
- Aksesibilitas dasar: skip link, label ARIA, focus state, dukungan `prefers-reduced-motion`

## Teknologi

HTML5, CSS3, Vanilla JavaScript, Google Fonts (Space Grotesk dan DM Mono)
