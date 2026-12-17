/* @file js/translations.js — data terjemahan + updateLanguage() */
// ============================================
// TRANSLATIONS
// ============================================
const translations = {
  id: {
    'nav-home': 'Beranda',
    'nav-skills': 'Keahlian',
    'nav-cert': 'Sertifikat',
    'nav-gallery': 'Pengalaman',
    'nav-contact': 'Kontak',
    'hero-greeting': '👋 Halo, Nama Saya',
    'hero-role': 'Kreator Konten | Fotografer | Videografer | Spesialis MS Office',
    'hero-contact': 'Hubungi Saya',
    'hero-gallery': 'Lihat Karya',
    'about-title': 'Tentang Saya',
    'about-desc1': 'Halo, perkenalkan! Nama saya Andre Tamari. Saya adalah seorang mahasiswa Ilmu Komputer yang memiliki minat besar di industri kreatif, khususnya dalam bidang fotografi dan videografi.',
    'about-desc2': 'Perjalanan saya sebagai content creator dimulai sejak tahun 2018 di platform YouTube dengan fokus pada konten gaming. Saat ini, saya sedang hiatus dari YouTube karena keterbatasan perangkat dan memilih untuk aktif sebagai vlogger di TikTok sejak awal tahun 2026. Target saya adalah membangun audiens yang kuat dan mengumpulkan modal agar bisa meningkatkan kualitas perangkat demi melanjutkan kembali impian saya di YouTube Gaming.',
    'about-desc3': 'Selain di dunia kreatif, saya juga menguasai kemampuan dasar Microsoft Office (seperti Excel dan Word) untuk kebutuhan administrasi profesional. Dengan kombinasi keahlian teknis dan kreativitas ini, saya siap berkontribusi aktif dan menyukseskan berbagai proyek di masa depan.',
    'about-motto': '"Jika kamu tidak bisa menghasilkan uang disaat kamu tidur, kamu harus bekerja sampai mati" - Warren Buffett',
    'social-youtube': 'YouTube',
    'social-instagram': 'Instagram',
    'social-tiktok': 'TikTok',
    'skills-title': '⚡ Keahlian Saya',
    'skill-content': 'Konten Kreator',
    'skill-content-desc': 'Berpengalaman sejak 2018 dalam memproduksi konten video digital yang menarik, adaptif terhadap tren platform (YouTube & TikTok), serta mampu membangun interaksi audiens (engagement).',
    'skill-photo': 'Fotografi & Videografi',
    'skill-photo-desc': 'Menguasai teknik pengambilan gambar, komposisi visual, dan pencahayaan untuk menghasilkan aset dokumentasi serta materi promosi yang estetis dan bercerita.',
    'skill-excel': 'Analisis Data (MS Excel)',
    'skill-excel-desc': 'Mahir dalam mengolah data kuantitatif, menerapkan rumus/formula kompleks, serta menyajikan visualisasi data (dashboard) untuk mendukung pengambilan keputusan.',
    'skill-word': 'Manajemen Dokumen (MS Word)',
    'skill-word-desc': 'Ahli dalam penyusunan dokumen formal, otomatisasi surat-menyurat (mail merge), serta penerapan format standar profesional skala besar.',
    'skill-music': 'Seni Musik',
    'skill-music-desc': 'Kemampuan memainkan instrumen musik dan mengasah kreativitas, kepekaan estetika, sekaligus menjadi sarana manajemen stres yang efektif.',
    'skill-cooking': 'Kreativitas Kuliner',
    'skill-cooking-desc': 'Memiliki ketertarikan dan keterampilan dalam mengeksplorasi berbagai resep masakan, melatih fokus, detail, dan manajemen waktu di dapur.',
    'cert-title': '📜 Sertifikat',
    'cert-google': 'Sertifikasi Profesional: Foundations of Cybersecurity (Google/Coursera)',
    'cert-google-desc': 'Sertifikasi resmi yang memvalidasi pemahaman mendalam tentang keamanan digital, analisis risiko, jaringan, serta fundamental keamanan informasi yang relevan dengan latar belakang studi Ilmu Komputer saya.',
    'cert-teacher': 'Sertifikat Tenaga Pengajar (Yayasan Al-Furqon)',
    'cert-teacher-desc': 'Penghargaan atas dedikasi dan kontribusi nyata sebagai tenaga pengajar/Guru Bahasa Inggris tingkat SMP/SMA. Pengalaman ini mengasah kemampuan komunikasi, manajemen kelas, kepemimpinan, dan tanggung jawab emosional saya.',
    'cert-public': 'Sertifikat Seminar Nasional Public Speaking',
    'cert-public-desc': 'Bukti partisipasi aktif dalam pelatihan komunikasi publik berskala nasional untuk mendalami teknik Jago Berbicara di Depan Umum, yang sangat mendukung peran saya sebagai kreator konten dan pembicara.',
    'cert-rank': 'Penghargaan Prestasi Akademik (Peringkat 3 Kelas XII SMAN 9 Kabupaten Tangerang)',
    'cert-rank-desc': 'Apresiasi atas pencapaian akademik dengan meraih peringkat 3 besar di masa akhir sekolah menengah, mencerminkan konsistensi, kedisiplinan, dan kerja keras dalam belajar.',
    'cert-kkn': 'Sertifikat Dedikasi & Pengabdian KKN Desa Bencongan 2026',
    'cert-kkn-desc': 'Sertifikat apresiasi atas dedikasi dan pengabdian masyarakat dalam program Kuliah Kerja Nyata (KKN) di Desa Bencongan tahun 2026, serta partisipasi aktif dalam memeriahkan dan terlibat di acara peringatan Hari Kemerdekaan 17 Agustus bersama warga setempat.',
    'cert-link': 'Lihat Sertifikat →',
    'gallery-title': '🎬 Pengalaman Karya',
    'exp-teacher': 'Tenaga Pendidik / Guru Bahasa Inggris',
    'exp-teacher-desc': 'Berpengalaman dalam merancang materi pembelajaran, mengelola kelas, serta mengajar siswa tingkat SMP/SMA. Pengalaman ini mengasah kemampuan komunikasi interpersonal dan kepemimpinan saya.',
    'exp-mc': 'Narasumber & Moderator Acara Peresmian Makan Bergizi Gratis',
    'exp-mc-desc': 'Dipercaya untuk memandu dan menjadi narasumber dalam acara pengesahan program Makan Bergizi Gratis (MBG), mengaplikasikan keahlian public speaking dan manajemen audiens dalam forum formal.',
    'exp-band': 'Pelatih & Instruktur Marching Band',
    'exp-band-desc': 'Memimpin, melatih, dan menyusun strategi performa tim ekstrakurikuler marching band. Fokus pada pengembangan kedisiplinan, kerja sama tim, serta penyelarasan estetika musik dan gerakan.',
    'exp-kkn': 'Ketua KKN (Kuliah Kerja Nyata) Desa Bencongan 2026',
    'exp-kkn-desc': 'Memimpin dan mengoordinasikan tim KKN di Desa Bencongan tahun 2026. Berperan aktif dalam program pengabdian masyarakat serta turut memeriahkan dan terlibat dalam acara peringatan 17 Agustus bersama Bapak RW Dadi dan warga setempat.',
    'gallery-link': 'Lihat Foto →',
    'contact-title': '📞 Hubungi Saya',
    'contact-email': 'Email',
    'contact-youtube': 'YouTube',
    'contact-ig': 'Instagram',
    'contact-tiktok': 'TikTok',
    'footer-rights': 'Semua Hak Dilindungi.'
  },
  en: {
    'nav-home': 'Home',
    'nav-skills': 'Skills',
    'nav-cert': 'Certificates',
    'nav-gallery': 'Experience',
    'nav-contact': 'Contact',
    'hero-greeting': '👋 Hello, My Name Is',
    'hero-role': 'Content Creator | Photographer | Videographer | MS Office Specialist',
    'hero-contact': 'Contact Me',
    'hero-gallery': 'View Work',
    'about-title': 'About Me',
    'about-desc1': 'Hello! My name is Andre Tamari. I am a Computer Science student with a great passion for the creative industry, especially in photography and videography.',
    'about-desc2': 'My journey as a content creator started in 2018 on YouTube focusing on gaming content. Currently, I am on hiatus from YouTube due to device limitations and choose to be active as a vlogger on TikTok since early 2026. My target is to build a strong audience and raise funds to improve my equipment to continue my dreams on YouTube Gaming.',
    'about-desc3': 'Besides the creative world, I also master basic Microsoft Office skills (such as Excel and Word) for professional administrative needs. With this combination of technical skills and creativity, I am ready to actively contribute and succeed in various future projects.',
    'about-motto': '"If you don\'t find a way to make money while you sleep, you will work until you die" - Warren Buffett',
    'social-youtube': 'YouTube',
    'social-instagram': 'Instagram',
    'social-tiktok': 'TikTok',
    'skills-title': '⚡ My Skills',
    'skill-content': 'Content Creator',
    'skill-content-desc': 'Experienced since 2018 in producing engaging digital video content, adaptive to platform trends (YouTube & TikTok), and able to build audience engagement.',
    'skill-photo': 'Photography & Videography',
    'skill-photo-desc': 'Mastering shooting techniques, visual composition, and lighting to produce aesthetic and storytelling documentation assets and promotional materials.',
    'skill-excel': 'Data Analysis (MS Excel)',
    'skill-excel-desc': 'Proficient in processing quantitative data, applying complex formulas, and presenting data visualizations (dashboards) to support decision making.',
    'skill-word': 'Document Management (MS Word)',
    'skill-word-desc': 'Expert in preparing formal documents, mail merge automation, and applying professional standard formats on a large scale.',
    'skill-music': 'Music Arts',
    'skill-music-desc': 'Ability to play musical instruments that hone creativity, aesthetic sensitivity, as well as being an effective stress management tool.',
    'skill-cooking': 'Culinary Creativity',
    'skill-cooking-desc': 'Have an interest and skills in exploring various recipes, training focus, detail, and time management in the kitchen.',
    'cert-title': '📜 Certificates',
    'cert-google': 'Professional Certificate: Foundations of Cybersecurity (Google/Coursera)',
    'cert-google-desc': 'An official certification that validates a deep understanding of digital security, risk analysis, networking, and information security fundamentals relevant to my Computer Science background.',
    'cert-teacher': 'Teaching Certificate (Al-Furqon Foundation)',
    'cert-teacher-desc': 'An award for dedication and real contribution as a teacher/English teacher for junior/senior high school level. This experience honed my communication skills, classroom management, leadership, and emotional responsibility.',
    'cert-public': 'National Seminar Certificate on Public Speaking',
    'cert-public-desc': 'Proof of active participation in national-scale public communication training to explore techniques for Mastering Speaking in Public, which greatly supports my role as a content creator and speaker.',
    'cert-rank': 'Academic Achievement Award (Rank 3 of Class XII SMAN 9 Kabupaten Tangerang)',
    'cert-rank-desc': 'Appreciation for academic achievement by achieving the top 3 rankings at the end of high school, reflecting consistency, discipline, and hard work in learning.',
    'cert-kkn': 'Dedication & Community Service Certificate, KKN Bencongan Village 2026',
    'cert-kkn-desc': 'Certificate of appreciation for dedication and community service in the Community Service Program (KKN) at Bencongan Village in 2026, as well as active participation in enlivening and taking part in the 17th of August Independence Day celebration with local residents.',
    'cert-link': 'View Certificate →',
    'gallery-title': '🎬 Work Experience',
    'exp-teacher': 'Educator / English Teacher',
    'exp-teacher-desc': 'Experienced in designing learning materials, managing classes, and teaching junior/senior high school students. This experience honed my interpersonal communication and leadership skills.',
    'exp-mc': 'Speaker & Moderator of Free Nutritious Meal Inauguration Event',
    'exp-mc-desc': 'Trusted to host and be a speaker at the ratification event of the Free Nutritious Meal (MBG) program, applying public speaking and audience management skills in a formal forum.',
    'exp-band': 'Marching Band Coach & Instructor',
    'exp-band-desc': 'Leading, training, and strategizing the performance of the marching band extracurricular team. Focus on developing discipline, teamwork, and alignment of musical aesthetics and movement.',
    'exp-kkn': 'Head of KKN (Community Service Program), Bencongan Village 2026',
    'exp-kkn-desc': 'Led and coordinated the KKN team in Bencongan Village in 2026. Actively involved in community service programs and took part in enlivening the 17th of August Independence Day celebration with Mr. RW Dadi and local residents.',
    'gallery-link': 'View Photo →',
    'contact-title': '📞 Contact Me',
    'contact-email': 'Email',
    'contact-youtube': 'YouTube',
    'contact-ig': 'Instagram',
    'contact-tiktok': 'TikTok',
    'footer-rights': 'All Rights Reserved.'
  }
};
let currentLang = 'id';

// ============================================
// LANGUAGE TOGGLE
// ============================================
function updateLanguage(lang) {
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (translations[lang][key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translations[lang][key];
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-lang') === lang) btn.classList.add('active');
  });
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    currentLang = btn.getAttribute('data-lang');
    updateLanguage(currentLang);
  });
});
