export const navLinks = [
  { href: "#tentang", label: "Tentang", id: "tentang" },
  { href: "#produk", label: "Produk", id: "produk" },
  { href: "#prinsip", label: "Prinsip", id: "prinsip" },
  { href: "#kontak", label: "Kontak", id: "kontak" },
] as const;

export const heroContent = {
  title: "Teknologi sederhana, dibuat dari negeri sendiri.",
  lead: "Kami membuat aplikasi yang ringan, jelas, dan mudah dipakai, dimulai dari kebutuhan sehari-hari para pekerja Indonesia.",
  primaryCta: { label: "Lihat produk", href: "#produk" },
  secondaryCta: { label: "Hubungi kami", href: "#kontak" },
  logo3dAriaLabel:
    "Simbol K Karya Negeri Teknologi dalam bentuk tiga dimensi",
} as const;

export const aboutContent = {
  heading: "Dimulai dari satu masalah sehari-hari.",
  paragraphs: [
    "Karya Negeri Teknologi adalah perusahaan rintisan teknologi di Indonesia yang dikelola oleh satu pendiri. Kami percaya aplikasi yang baik tidak perlu rumit: cukup mengerjakan satu tugas dengan benar, dan nyaman dipakai di HP yang dimiliki kebanyakan orang.",
    "Produk pertama kami, Jejak Narik, lahir dari kebutuhan driver ojol untuk tahu sisa penghasilan mereka tanpa hitung manual.",
  ],
} as const;

export const productContent = {
  heading: "Produk kami",
  featured: {
    title: "Jejak Narik",
    description:
      "Aplikasi Android untuk mencatat pemasukan dan pengeluaran driver ojol. Dicatat dalam beberapa ketukan, dan datanya tersimpan di HP.",
    statusChip: "Segera di Google Play",
    mockupAriaLabel: "Contoh tampilan aplikasi Jejak Narik",
    mockup: {
      label: "Sisa bersih hari ini",
      amount: "Rp 185.000",
      incomeButton: "+ Pemasukan",
      expenseButton: "+ Pengeluaran",
      bars: [45, 70, 55, 90, 60],
    },
  },
  upcoming: "Produk berikutnya sedang disiapkan.",
} as const;

export const principlesContent = {
  heading: "Cara kami membuat aplikasi.",
  items: [
    {
      title: "Sederhana",
      description:
        "Hanya fitur yang benar-benar dipakai. Kalau sebuah tombol tidak membantu, kami membuangnya.",
      delay: "0.05s",
    },
    {
      title: "Ringan",
      description:
        "Dirancang agar lancar di HP kelas menengah ke bawah, dan tetap berguna saat sinyal tidak stabil.",
      delay: "0.2s",
    },
    {
      title: "Menghargai privasi",
      description:
        "Kami tidak menjual data pengguna dan menyimpan data seminimal mungkin.",
      delay: "0.35s",
    },
  ],
} as const;

export const contactContent = {
  heading: "Hubungi kami",
  description:
    "Punya pertanyaan, masukan, atau ingin bekerja sama? Kirim email, kami balas pada hari kerja.",
  ctaLabel: "Kirim email",
  note: "Melayani pengguna di seluruh Indonesia.",
} as const;

export const footerLinks = [
  { href: "#produk", label: "Produk" },
  { href: "#kontak", label: "Kontak" },
] as const;
