
    // --- Global State and Theme Definitions ---
    
    let currentPage = 'home'; 
    let currentFontSizeRem = 1.0; 
    const FONT_STEP_REM = 0.1; 
    const MIN_FONT_SIZE_REM = 0.875; 
    const MAX_FONT_SIZE_REM = 1.25; 
    
    // Language State
    let currentLang = 'en'; // Default language is English
    const langIndicator = document.getElementById('lang-indicator');
    // Tambahkan 'zh' (Mandarin) dan 'ja' (Jepang) ke dalam siklus bahasa
    const langCycle = ['en', 'id', 'bm', 'zh', 'ja']; 
    let langCycleIndex = 0; 

    // TTS Caching and State
    let isSpeaking = false;
    let ttsSynth = window.speechSynthesis;
    let ttsUtterance = null;
    let ttsVoices = []; // Global variable for storing voices

    // Theme Definitions (PrimaryBg: Main header/footer, SecondaryBg: Navbar, Accent: Highlight/Title, Text: Default text, CardBg: Content box)
    const themes = [
        // Theme 1: Default (Dark Grey/Sky Blue)
        { name: 'Default', bodyBg: 'bg-gray-900', cardBg: 'bg-gray-800', primaryBg: 'bg-blue-900', secondaryBg: 'bg-blue-800', accent: 'text-sky-400', text: 'text-gray-300', hoverBg: 'hover:bg-blue-700', accentBg: 'bg-sky-400', border: 'border-sky-400', textContrast: 'text-gray-100', dropdownBg: 'bg-gray-700', dropdownText: 'text-gray-100', dropdownHoverBg: 'hover:bg-gray-600' },
        // Theme 2: High Contrast Light
        { name: 'Light', bodyBg: 'bg-white', cardBg: 'bg-gray-100', primaryBg: 'bg-blue-600', secondaryBg: 'bg-blue-500', accent: 'text-yellow-600', text: 'text-gray-900', hoverBg: 'hover:bg-blue-400', accentBg: 'bg-yellow-600', border: 'border-yellow-600', textContrast: 'text-white', dropdownBg: 'bg-white', dropdownText: 'text-gray-900', dropdownHoverBg: 'hover:bg-gray-200' },
        // Theme 3: Dark Green
        { name: 'Green', bodyBg: 'bg-emerald-950', cardBg: 'bg-emerald-900', primaryBg: 'bg-emerald-900', secondaryBg: 'bg-emerald-800', accent: 'text-lime-400', text: 'text-emerald-200', hoverBg: 'hover:bg-emerald-700', accentBg: 'bg-lime-400', border: 'border-lime-400', textContrast: 'text-emerald-100', dropdownBg: 'bg-emerald-700', dropdownText: 'text-emerald-100', dropdownHoverBg: 'hover:bg-emerald-600' },
        // Theme 4: High Contrast Dark (Red/Yellow)
        { name: 'Contrast', bodyBg: 'bg-black', cardBg: 'bg-gray-900', primaryBg: 'bg-gray-900', secondaryBg: 'bg-gray-800', accent: 'text-yellow-300', text: 'text-gray-100', hoverBg: 'hover:bg-gray-700', accentBg: 'bg-yellow-300', border: 'border-yellow-300', textContrast: 'text-white', dropdownBg: 'bg-gray-800', dropdownText: 'text-white', dropdownHoverBg: 'hover:bg-gray-700' },
        // Theme 5: Deep Red/Maroon
        { name: 'Maroon', bodyBg: 'bg-red-950', cardBg: 'bg-red-900', primaryBg: 'bg-red-900', secondaryBg: 'bg-red-800', accent: 'text-orange-300', text: 'text-red-100', hoverBg: 'hover:bg-red-700', accentBg: 'bg-orange-300', border: 'border-orange-300', textContrast: 'text-white', dropdownBg: 'bg-red-700', dropdownText: 'text-white', dropdownHoverBg: 'hover:bg-red-600' }
    ];
    let currentThemeIndex = 0;
    let currentTheme = themes[currentThemeIndex];
    const allThemeClasses = themes.flatMap(t => [t.bodyBg, t.cardBg, t.primaryBg, t.secondaryBg, t.accent, t.text, t.hoverBg, t.accentBg, t.border, t.textContrast, t.dropdownBg, t.dropdownText, t.dropdownHoverBg]);

    // Menu Data (Using i18n keys)
    const sidebarMenus = {
        'global': {
            titleKey: 'sidebarTitle',
            items: [
                { labelKey: 'navHome', page: 'home' },
                { labelKey: 'navAboutUs', page: 'about-us' },
                { labelKey: 'navOurTeam', page: 'our-team' },
                { labelKey: 'navMembership', page: 'membership' },
                { labelKey: 'navJournal', page: 'journal' },
                { labelKey: 'navContactUs', page: 'contact-us' },
            ]
        },
        'about-us': {
            titleKey: 'navAboutUs',
            items: [
                { labelKey: 'navVision', page: 'about-us', subSection: 'vision' },
                { labelKey: 'navMission', page: 'about-us', subSection: 'mission' },
                { labelKey: 'navObjectives', page: 'about-us', subSection: 'objectives' },
                { labelKey: 'navBureau', page: 'about-us', subSection: 'bureau' },
            ]
        },
        'home': {
            titleKey: 'sidebarTitle',
            items: [
                { labelKey: 'presidentMessageTitle', page: 'home', subSection: 'president-message-card' },
                { labelKey: 'announcementsTitle', page: 'home', subSection: 'announcements-card' },
                { labelKey: 'journalTitle', page: 'home', subSection: 'journal-card' },
            ]
        }
    };
    
    // --- Internationalization (i18n) Data ---
    const languageData = {
        en: { 
            // English
            // Accessibility Feedback
            speakIncreaseFont: "Increase Font Size",
            speakDecreaseFont: "Decrease Font Size",
            speakResetFont: "Reset Font Size",
            speakToggleTheme: "Theme color scheme toggled",

            // Header/Footer Titles
            pageTitle: "National Association of Special Education (NASE)",
            headerTitle: "Persatuan Pendidikan Khas Kebangsaan",
            headerSubtitle: "National Association of Special Education, Malaysia",
            sidebarTitle: "Site Navigation",
            loadingMenu: "Loading menu...",
            footerContactTitle: "Contact Information",
            footerQuickLinksTitle: "Quick Links",
            footerFollowUs: "Follow Us",
            footerCopyright: "Copyright © 2021 National Association of Special Education-Malaysia. Persatuan Pendidikan Khas Kebangsaan",
            footerRights: "All Rights Reserved",

            // Navigation Links
            navHome: "Home",
            navAboutUs: "About Us",
            navVision: "Vision",
            navMission: "Mission",
            navObjectives: "Objectives",
            navBureau: "Bureau",
            navOurTeam: "Our Team",
            navMembership: "Membership",
            navJournal: "Journal",
            navContactUs: "Contact Us",

            // Home Page Content
            presidentMessageTitle: "President's Message",
            presidentPhoto: "President Photo",
            presidentGreeting: "Greetings and best regards to everyone.",
            presidentPara1: "As an introduction, concerned educators, parents, and individuals decided to form an association for promoting the welfare and education of individuals with special needs in Malaysia, and hence we together launched such an association and had it registered as the Persatuan Pendidikan Khas Kebangsaan (National Association of Special Education Malaysia) on December 24, 2009.",
            presidentPara2: "We firmly believe equal access to every opportunity for all, including individuals with special needs. There is much to be done and, therefore, we continuously seek partnerships and collaborations with government and private agencies to help us leverage the constraints and challenges that lie ahead in the area of special needs.",
            presidentPara3: "Last, but not the least, I would like to welcome all parties, including our new members, to participate in the activities of our association.",
            presidentRole: "President",
            announcementsTitle: "Announcements",
            announcement1: "16th Annual General Meeting - 22 Feb 2025",
            announcement2: "Call for Manuscript 2025",
            journalTitle: "Journal of Special Needs Education",
            journalCover: "Journal Cover",
            journalAccessText: "Access our latest research publications",
            journalAccessButton: "Access Journal",
            slide1Title: "Children Engrossed in Their Drawing",
            slide1Desc: "Children with special needs attending the Special Needs Art n Craft Day",
            slide2Title: "Members Attending Annual General Meeting",
            slide2Desc: "Active participation from our dedicated members",
            slide3Title: "Sharing Knowledge & Experiences",
            slide3Desc: "The speaker was attending to a question from the participant",

            // About Us Content
            aboutUsMainTitle: "About Us: Promoting Inclusive Education",
            visionTitle: "Vision",
            visionText: "To be the leading national voice in advocating for the rights, dignity, and inclusive education of all individuals with special needs in Malaysia, ensuring they achieve their fullest potential and active participation in society.",
            missionTitle: "Mission",
            mission1: '<span class="font-bold">Advocacy:</span> Championing policies that enhance the quality and accessibility of special education services.',
            mission2: '<span class="font-bold">Professional Development:</span> Providing continuous training and resources for special education educators and practitioners.',
            mission3: '<span class="font-bold">Community Building:</span> Fostering strong partnerships between families, government bodies, and NGOs.',
            mission4: '<span class="font-bold">Research:</span> Supporting and disseminating research that informs evidence-based practices in special education.',
            objectivesTitle: "Objectives",
            objective1: "To increase public awareness and acceptance of individuals with special needs.",
            objective2: "To organize and host national conferences, workshops, and seminars on special education trends.",
            objective3: "To establish a centralized resource hub for educational materials and assistive technology.",
            objective4: "To provide consultation and support services to parents seeking educational options for their children.",
            bureauTitle: "Bureau Structure",
            bureauText: "The association operates under a dedicated Bureau, comprising specialized committees focused on areas such as Research, Training & Development, Advocacy, and Finance. Each committee drives specific strategic initiatives aligned with our mission.",

            // Other Pages
            ourTeamMainTitle: "Our Dedicated Team",
            ourTeamText: "Details of our team members will be displayed here. This page serves as dummy content for routing.",
            membershipMainTitle: "Join NASE: Become a Member",
            membershipText: "Information and benefits of membership are here. This page serves as dummy content for routing.",
            membershipButton: "Apply for Membership Now",
            journalMainTitle: "Journal of Special Needs Education (JSNE)",
            journalMainText: "Details about our journal and publications. This page serves as dummy content for routing.",
            contactUsMainTitle: "Contact Us",
            contactUsText: "Contact information and enquiry form. This page serves as dummy content for routing.",

        },
        bm: { 
            // Bahasa Melayu
            // Accessibility Feedback
            speakIncreaseFont: "Besarkan Saiz Fon",
            speakDecreaseFont: "Kecilkan Saiz Fon",
            speakResetFont: "Tetapkan Semula Saiz Fon",
            speakToggleTheme: "Skema warna tema ditukar",

            // Header/Footer Titles
            pageTitle: "Persatuan Pendidikan Khas Kebangsaan (NASE)",
            headerTitle: "Persatuan Pendidikan Khas Kebangsaan",
            headerSubtitle: "Persatuan Pendidikan Khas Kebangsaan, Malaysia",
            sidebarTitle: "Navigasi Laman",
            loadingMenu: "Memuatkan menu...",
            footerContactTitle: "Maklumat Hubungan",
            footerQuickLinksTitle: "Pautan Pantas",
            footerFollowUs: "Ikuti Kami",
            footerCopyright: "Hak Cipta © 2021 Persatuan Pendidikan Khas Kebangsaan-Malaysia.",
            footerRights: "Semua Hak Cipta Terpelihara",

            // Navigation Links
            navHome: "Laman Utama",
            navAboutUs: "Tentang Kami",
            navVision: "Visi",
            navMission: "Misi",
            navObjectives: "Objektif",
            navBureau: "Biro",
            navOurTeam: "Pasukan Kami",
            navMembership: "Keahlian",
            navJournal: "Jurnal",
            navContactUs: "Hubungi Kami",

            // Home Page Content
            presidentMessageTitle: "Perutusan Presiden",
            presidentPhoto: "Foto Presiden",
            presidentGreeting: "Salam sejahtera dan salam hormat kepada semua.",
            presidentPara1: "Sebagai pengenalan, pendidik, ibu bapa, dan individu yang prihatin telah membuat keputusan untuk menubuhkan sebuah persatuan bagi mempromosikan kebajikan dan pendidikan individu berkeperluan khas di Malaysia, dan justeru kami bersama-sama melancarkan persatuan tersebut dan mendaftarkannya sebagai Persatuan Pendidikan Khas Kebangsaan (National Association of Special Education Malaysia) pada 24 Disember 2009.",
            presidentPara2: "Kami amat percaya akan kesaksamaan akses kepada setiap peluang untuk semua, termasuk individu berkeperluan khas. Banyak lagi yang perlu dilakukan dan oleh itu, kami sentiasa mencari perkongsian dan kerjasama dengan agensi kerajaan dan swasta untuk membantu kami mengatasi kekangan dan cabaran yang ada dalam bidang keperluan khas.",
            presidentPara3: "Akhir sekali, saya ingin mengalu-alukan semua pihak, termasuk ahli baharu kami, untuk menyertai aktiviti persatuan kami.",
            presidentRole: "Presiden",
            announcementsTitle: "Pengumuman",
            announcement1: "Mesyuarat Agung Tahunan Ke-16 - 22 Feb 2025",
            announcement2: "Panggilan untuk Manuskrip 2025",
            journalTitle: "Jurnal Pendidikan Berkeperluan Khas",
            journalCover: "Kulit Jurnal",
            journalAccessText: "Akses penerbitan penyelidikan terkini kami",
            journalAccessButton: "Akses Jurnal",
            slide1Title: "Kanak-kanak Tekun Melukis",
            slide1Desc: "Kanak-kanak berkeperluan khas menghadiri Hari Seni dan Kraf Keperluan Khas",
            slide2Title: "Ahli Menghadiri Mesyuarat Agung Tahunan",
            slide2Desc: "Penyertaan aktif daripada ahli kami yang berdedikasi",
            slide3Title: "Sesi Perkongsian Ilmu & Pengalaman",
            slide3Desc: "Penceramah sedang menjawab soalan daripada peserta",

            // About Us Content
            aboutUsMainTitle: "Tentang Kami: Mempromosikan Pendidikan Inklusif",
            visionTitle: "Visi",
            visionText: "Untuk menjadi suara nasional terkemuka dalam memperjuangkan hak, maruah, dan pendidikan inklusif bagi semua individu berkeperluan khas di Malaysia, memastikan mereka mencapai potensi penuh dan penyertaan aktif dalam masyarakat.",
            missionTitle: "Misi",
            mission1: '<span class="font-bold">Advokasi:</span> Memperjuangkan dasar yang meningkatkan kualiti dan kebolehcapaian perkhidmatan pendidikan khas.',
            mission2: '<span class="font-bold">Pembangunan Profesional:</span> Menyediakan latihan dan sumber berterusan untuk pendidik dan pengamal pendidikan khas.',
            mission3: '<span class="font-bold">Pembinaan Komuniti:</span> Memupuk kerjasama kukuh antara keluarga, badan kerajaan, dan NGO.',
            mission4: '<span class="font-bold">Penyelidikan:</span> Menyokong dan menyebar luas penyelidikan yang memaklumkan amalan berasaskan bukti dalam pendidikan khas.',
            objectivesTitle: "Objektif",
            objective1: "Untuk meningkatkan kesedaran dan penerimaan awam terhadap individu berkeperluan khas.",
            objective2: "Untuk menganjurkan dan menjadi tuan rumah persidangan, bengkel, dan seminar nasional mengenai trend pendidikan khas.",
            objective3: "Untuk menubuhkan hab sumber terpusat untuk bahan pendidikan dan teknologi bantu.",
            objective4: "Untuk menyediakan perkhidmatan perundingan dan sokongan kepada ibu bapa yang mencari pilihan pendidikan untuk anak-anak mereka.",
            bureauTitle: "Struktur Biro",
            bureauText: "Persatuan ini beroperasi di bawah Biro yang berdedikasi, terdiri daripada jawatankuasa khusus yang memfokuskan kepada bidang seperti Penyelidikan, Latihan & Pembangunan, Advokasi, dan Kewangan. Setiap jawatankuasa memacu inisiatif strategik tertentu yang selaras dengan misi kami.",

            // Other Pages
            ourTeamMainTitle: "Pasukan Kami yang Berdedikasi",
            ourTeamText: "Butiran anggota pasukan kami akan dipaparkan di sini. Halaman ini berfungsi sebagai kandungan contoh untuk routing.",
            membershipMainTitle: "Sertai NASE: Menjadi Ahli",
            membershipText: "Maklumat dan faedah keahlian ada di sini. Halaman ini berfungsi sebagai kandungan contoh untuk routing.",
            membershipButton: "Mohon Keahlian Sekarang",
            journalMainTitle: "Jurnal Pendidikan Berkeperluan Khas (JSNE)",
            journalMainText: "Butiran tentang jurnal dan penerbitan kami. Halaman ini berfungsi sebagai kandungan contoh untuk routing.",
            contactUsMainTitle: "Hubungi Kami",
            contactUsText: "Maklumat hubungan dan borang pertanyaan. Halaman ini berfungsi sebagai kandungan contoh untuk routing.",

        },
        id: { 
            // Bahasa Indonesia
            // Accessibility Feedback
            speakIncreaseFont: "Perbesar Ukuran Font",
            speakDecreaseFont: "Perkecil Ukuran Font",
            speakResetFont: "Atur Ulang Ukuran Font",
            speakToggleTheme: "Skema warna tema diubah",

            // Header/Footer Titles
            pageTitle: "Asosiasi Nasional Pendidikan Khusus (NASE)",
            headerTitle: "Asosiasi Nasional Pendidikan Khusus",
            headerSubtitle: "Asosiasi Nasional Pendidikan Khusus, Malaysia",
            sidebarTitle: "Navigasi Situs",
            loadingMenu: "Memuat menu...",
            footerContactTitle: "Informasi Kontak",
            footerQuickLinksTitle: "Tautan Cepat",
            footerFollowUs: "Ikuti Kami",
            footerCopyright: "Hak Cipta © 2021 Asosiasi Nasional Pendidikan Khusus-Malaysia. Persatuan Pendidikan Khas Kebangsaan",
            footerRights: "Semua Hak Dilindungi",

            // Navigation Links
            navHome: "Beranda",
            navAboutUs: "Tentang Kami",
            navVision: "Visi",
            navMission: "Misi",
            navObjectives: "Tujuan",
            navBureau: "Biro",
            navOurTeam: "Tim Kami",
            navMembership: "Keanggotaan",
            navJournal: "Jurnal",
            navContactUs: "Hubungi Kami",

            // Home Page Content
            presidentMessageTitle: "Pesan Presiden",
            presidentPhoto: "Foto Presiden",
            presidentGreeting: "Salam hangat dan salam sejahtera untuk semuanya.",
            presidentPara1: "Sebagai pengantar, para pendidik, orang tua, dan individu yang peduli memutuskan untuk membentuk sebuah asosiasi untuk memajukan kesejahteraan dan pendidikan individu berkebutuhan khusus di Malaysia, dan oleh karena itu kami bersama-sama meluncurkan asosiasi tersebut dan mendaftarkannya sebagai Persatuan Pendidikan Khas Kebangsaan (National Association of Special Education Malaysia) pada 24 Desember 2009.",
            presidentPara2: "Kami sangat percaya pada akses yang setara terhadap setiap kesempatan bagi semua, termasuk individu berkebutuhan khusus. Masih banyak yang harus dilakukan, dan oleh karena itu, kami terus mencari kemitraan dan kolaborasi dengan lembaga pemerintah dan swasta untuk membantu kami mengatasi kendala dan tantangan di bidang kebutuhan khusus.",
            presidentPara3: "Terakhir, tetapi tidak kalah pentingnya, saya ingin menyambut semua pihak, termasuk anggota baru kami, untuk berpartisipasi dalam kegiatan asosiasi kami.",
            presidentRole: "Presiden",
            announcementsTitle: "Pengumuman",
            announcement1: "Rapat Umum Tahunan ke-16 - 22 Feb 2025",
            announcement2: "Panggilan untuk Manuskrip 2025",
            journalTitle: "Jurnal Pendidikan Kebutuhan Khusus",
            journalCover: "Sampul Jurnal",
            journalAccessText: "Akses publikasi penelitian terbaru kami",
            journalAccessButton: "Daftar Keanggotaan Sekarang",
            slide1Title: "Anak-anak Sibuk Menggambar",
            slide1Desc: "Anak-anak berkebutuhan khusus menghadiri Hari Seni dan Kerajinan Kebutuhan Khusus",
            slide2Title: "Anggota Menghadiri Rapat Umum Tahunan",
            slide2Desc: "Partisipasi aktif dari anggota kami yang berdedikasi",
            slide3Title: "Sesi Berbagi Pengetahuan & Pengalaman",
            slide3Desc: "Pembicara sedang menjawab pertanyaan dari peserta",

            // About Us Content
            aboutUsMainTitle: "Tentang Kami: Mendorong Pendidikan Inklusif",
            visionTitle: "Visi",
            visionText: "Untuk menjadi suara nasional terkemuka dalam memperjuangkan hak, martabat, dan pendidikan inklusif bagi semua individu berkebutuhan khusus di Malaysia, memastikan mereka mencapai potensi penuh dan partisipasi aktif dalam masyarakat.",
            missionTitle: "Misi",
            mission1: '<span class="font-bold">Advokasi:</span> Memperjuangkan kebijakan yang meningkatkan kualitas dan aksesibilitas layanan pendidikan khusus.',
            mission2: '<span class="font-bold">Pengembangan Profesional:</span> Menyediakan pelatihan dan sumber daya berkelanjutan untuk pendidik dan praktisi pendidikan khusus.',
            mission3: '<span class="font-bold">Pembangunan Komunitas:</span> Membina kemitraan yang kuat antara keluarga, badan pemerintah, dan LSM.',
            mission4: '<span class="font-bold">Penelitian:</span> Mendukung dan menyebarluaskan penelitian yang menginformasikan praktik berbasis bukti dalam pendidikan khusus.',
            objectivesTitle: "Tujuan",
            objective1: "Untuk meningkatkan kesadaran dan penerimaan publik terhadap individu berkebutuhan khusus.",
            objective2: "Untuk menyelenggarakan dan menjadi tuan rumah konferensi, lokakarya, dan seminar nasional tentang tren pendidikan khusus.",
            objective3: "Untuk membangun pusat sumber daya terpusat untuk materi pendidikan dan teknologi bantu.",
            objective4: "Untuk memberikan layanan konsultasi dan dukungan kepada orang tua yang mencari opsi pendidikan untuk anak-anak mereka.",
            bureauTitle: "Struktur Biro",
            bureauText: "Asosiasi beroperasi di bawah Biro yang berdedikasi, terdiri dari komite khusus yang berfokus pada bidang seperti Penelitian, Pelatihan & Pengembangan, Advokasi, dan Kewangan. Setiap komite mendorong inisiatif strategis tertentu yang selaras dengan misi kami.",

            // Other Pages
            ourTeamMainTitle: "Tim Kami yang Berdedikasi",
            ourTeamText: "Rincian anggota tim kami akan ditampilkan di sini. Halaman ini berfungsi sebagai konten tiruan untuk perutean.",
            membershipMainTitle: "Bergabunglah dengan NASE: Menjadi Anggota",
            membershipText: "Informasi dan manfaat keanggotaan ada di sini. Halaman ini berfungsi sebagai konten tiruan untuk perutean.",
            membershipButton: "Daftar Keanggotaan Sekarang",
            journalMainTitle: "Jurnal Pendidikan Kebutuhan Khusus (JSNE)",
            journalMainText: "Rincian tentang jurnal dan publikasi kami. Halaman ini berfungsi sebagai konten tiruan untuk perutean.",
            contactUsMainTitle: "Hubungi Kami",
            contactUsText: "Informasi kontak dan formulir pertanyaan. Halaman ini berfungsi sebagai konten tiruan untuk perutean.",
        }, 
        // START: New Mandarin Chinese (Simplified) Translation
        zh: { 
            // Mandarin Chinese (Simplified)
            // Accessibility Feedback
            speakIncreaseFont: "增大字體尺寸",
            speakDecreaseFont: "縮小字體尺寸",
            speakResetFont: "重置字體尺寸",
            speakToggleTheme: "主題顏色方案已切換",
            
            // Header/Footer Titles
            pageTitle: "全國特殊教育協會 (NASE)",
            headerTitle: "全國特殊教育協會",
            headerSubtitle: "馬來西亞全國特殊教育協會",
            sidebarTitle: "網站導航",
            loadingMenu: "加載菜單...",
            footerContactTitle: "聯繫信息",
            footerQuickLinksTitle: "快速鏈接",
            footerFollowUs: "關注我們",
            footerCopyright: "版權所有 © 2021 馬來西亞全國特殊教育協會. Persatuan Pendidikan Khas Kebangsaan",
            footerRights: "保留所有權利",
            
            // Navigation Links
            navHome: "首頁",
            navAboutUs: "關於我們",
            navVision: "願景",
            navMission: "使命",
            navObjectives: "目標",
            navBureau: "局處",
            navOurTeam: "我們的團隊",
            navMembership: "會員資格",
            navJournal: "期刊",
            navContactUs: "聯繫我們",
            
            // Home Page Content
            presidentMessageTitle: "主席致辭",
            presidentPhoto: "主席照片",
            presidentGreeting: "向大家致以誠摯的問候和美好的祝願。",
            presidentPara1: "作為介紹，有關教育工作者、家長和個人決定成立一個協會，以促進馬來西亞特殊需求人士的福利和教育，因此我們共同發起了這樣一個協會，並於2009年12月24日將其註冊為Persatuan Pendidikan Khas Kebangsaan (馬來西亞全國特殊教育協會)。",
            presidentPara2: "我們堅信所有人，包括特殊需求人士，都應獲得平等的機會。我們還有很多工作要做，因此，我們不斷尋求與政府和私營機構建立夥伴關係和合作，以幫助我們應對特殊需求領域的限制和挑戰。",
            presidentPara3: "最後，我歡迎所有各方，包括我們的新成員，參與我們協會的活動。",
            presidentRole: "主席",
            announcementsTitle: "公告",
            announcement1: "第16屆年度會員大會 - 2025年2月22日",
            announcement2: "2025年稿件徵集",
            journalTitle: "特殊需求教育期刊",
            journalCover: "期刊封面",
            journalAccessText: "查閱我們最新的研究出版物",
            journalAccessButton: "查閱期刊",
            slide1Title: "孩子們專心致志地繪畫",
            slide1Desc: "特殊需求兒童參加特殊需求藝術與手工藝日",
            slide2Title: "會員出席年度會員大會",
            slide2Desc: "我們敬業的會員積極參與",
            slide3Title: "分享知識與經驗",
            slide3Desc: "演講者正在回答參與者的提問",
            
            // About Us Content
            aboutUsMainTitle: "關於我們：推動全納教育",
            visionTitle: "願景",
            visionText: "成為倡導馬來西亞所有特殊需求人士的權利、尊嚴和全納教育的領先國家聲音，確保他們充分發揮潛能並積極參與社會。",
            missionTitle: "使命",
            mission1: '<span class="font-bold">倡導:</span> 倡導提高特殊教育服務質量和可及性的政策。',
            mission2: '<span class="font-bold">專業發展:</span> 為特殊教育工作者和從業者提供持續培訓和資源。',
            mission3: '<span class="font-bold">社區建設:</span> 促進家庭、政府機構和非政府組織之間建立牢固的夥伴關係。',
            mission4: '<span class="font-bold">研究:</span> 支持和傳播為特殊教育中循證實踐提供信息的研究所。',
            objectivesTitle: "目標",
            objective1: "提高公眾對特殊需求人士的意識和接受度。",
            objective2: "組織和舉辦關於特殊教育趨勢的國家會議、研討會和講座。",
            objective3: "建立一個集中式的教育材料和輔助技術資源中心。",
            objective4: "為尋求子女教育選擇的家長提供諮詢和支持服務。",
            bureauTitle: "局處結構",
            bureauText: "協會由一個專門的局處運營，包括專門委員會，專注於研究、培訓與發展、倡導和財務等領域。每個委員會都推動與我們使命一致的特定戰略舉措。",

            // Other Pages
            ourTeamMainTitle: "我們敬業的團隊",
            ourTeamText: "我們的團隊成員詳情將在此處顯示。此頁面作為路由的佔位內容。",
            membershipMainTitle: "加入NASE：成為會員",
            membershipText: "會員信息和益處在此處。此頁面作為路由的佔位內容。",
            membershipButton: "立即申請會員資格",
            journalMainTitle: "特殊需求教育期刊 (JSNE)",
            journalMainText: "有關我們的期刊和出版物的詳情。此頁面作為路由的佔位內容。",
            contactUsMainTitle: "聯繫我們",
            contactUsText: "聯繫信息和查詢表格。此頁面作為路由的佔位內容。",
        }, 
        // END: New Mandarin Chinese (Simplified) Translation
        // START: New Japanese Translation
        ja: { 
            // Japanese
            // Accessibility Feedback
            speakIncreaseFont: "フォントサイズを大きくする",
            speakDecreaseFont: "フォントサイズを小さくする",
            speakResetFont: "フォントサイズをリセットする",
            speakToggleTheme: "テーマのカラースキームが切り替わりました",

            // Header/Footer Titles
            pageTitle: "全国特別支援教育協会 (NASE)",
            headerTitle: "全国特別支援教育協会",
            headerSubtitle: "マレーシア全国特別支援教育協会",
            sidebarTitle: "サイトナビゲーション",
            loadingMenu: "メニューを読み込み中...",
            footerContactTitle: "連絡先情報",
            footerQuickLinksTitle: "クイックリンク",
            footerFollowUs: "フォローする",
            footerCopyright: "著作権 © 2021 全国特別支援教育協会-マレーシア. Persatuan Pendidikan Khas Kebangsaan",
            footerRights: "すべての権利を保有",

            // Navigation Links
            navHome: "ホーム",
            navAboutUs: "協会について",
            navVision: "ビジョン",
            navMission: "ミッション",
            navObjectives: "目的",
            navBureau: "事務局",
            navOurTeam: "私たちのチーム",
            navMembership: "会員資格",
            navJournal: "ジャーナル",
            navContactUs: "お問い合わせ",

            // Home Page Content
            presidentMessageTitle: "会長からのメッセージ",
            presidentPhoto: "会長の写真",
            presidentGreeting: "皆様に心よりご挨拶申し上げます。",
            presidentPara1: "はじめに、関係する教育者、保護者、そして個人が、マレーシアの特別ニーズを持つ人々の福祉と教育を促進するための協会を結成することを決定し、私たちは共にこの協会を立ち上げ、2009年12月24日にPersatuan Pendidikan Khas Kebangsaan (マレーシア全国特別支援教育協会)として登録しました。",
            presidentPara2: "私たちは、特別ニーズを持つ個人を含むすべての人に、あらゆる機会への平等なアクセスがあると固く信じています。なすべきことは多くあり、それゆえ、私たちは特別ニーズの分野に立ちはだかる制約と課題を克服するために、政府機関や民間機関との連携と協力を継続的に求めています。",
            presidentPara3: "最後に、新会員の皆様を含むすべての関係者の皆様が、当協会の活動に参加されることを心より歓迎いたします。",
            presidentRole: "会長",
            announcementsTitle: "お知らせ",
            announcement1: "第16回年次総会 - 2025年2月22日",
            announcement2: "2025年原稿募集",
            journalTitle: "特別ニーズ教育ジャーナル",
            journalCover: "ジャーナル表紙",
            journalAccessText: "最新の研究出版物にアクセスする",
            journalAccessButton: "ジャーナルにアクセス",
            slide1Title: "夢中になって絵を描く子どもたち",
            slide1Desc: "特別ニーズアート＆クラフトデーに参加する特別ニーズを持つ子どもたち",
            slide2Title: "年次総会に出席する会員",
            slide2Desc: "献身的な会員からの積極的な参加",
            slide3Title: "知識と経験の共有セッション",
            slide3Desc: "講演者が参加者からの質問に答えている様子",

            // About Us Content
            aboutUsMainTitle: "協会について: インクルーシブ教育の推進",
            visionTitle: "ビジョン",
            visionText: "マレーシアのすべての特別ニーズを持つ個人の権利、尊厳、インクルーシブ教育を擁護する主導的な全国的声となり、彼らが最大限の可能性を達成し、社会に積極的に参加できるようにすること。",
            missionTitle: "ミッション",
            mission1: '<span class="font-bold">アドボカシー:</span> 特別支援教育サービスの質とアクセスを向上させる政策を推進する。',
            mission2: '<span class="font-bold">専門能力開発:</span> 特別支援教育の教育者および実践者に対し、継続的な研修とリソースを提供する。',
            mission3: '<span class="font-bold">コミュニティ構築:</span> 家族、政府機関、およびNGOとの強固なパートナーシップを育成する。',
            mission4: '<span class="font-bold">研究:</span> 特別支援教育におけるエビデンスに基づいた実践に情報を提供する研究を支援し、普及させる。',
            objectivesTitle: "目的",
            objective1: "特別ニーズを持つ個人に対する一般の意識と受容を高めること。",
            objective2: "特別支援教育のトレンドに関する全国会議、ワークショップ、セミナーを組織し、主催すること。",
            objective3: "教育資材と補助技術のための中央集中型リソースハブを設立すること。",
            objective4: "子供の教育オプションを探している親に対して、相談およびサポートサービスを提供すること。",
            bureauTitle: "事務局の構造",
            bureauText: "当協会は、研究、研修＆開発、アドボカシー、財務などの分野に焦点を当てた専門委員会からなる専任の事務局の下で運営されています。各委員会は、私たちのミッションに沿った特定の戦略的イニシアチブを推進しています。",

            // Other Pages
            ourTeamMainTitle: "私たちの献身的なチーム",
            ourTeamText: "私たちのチームメンバーの詳細がここに表示されます。このページはルーティングのためのダミーコンテンツとして機能します。",
            membershipMainTitle: "NASEに参加: 会員になる",
            membershipText: "会員情報と特典はこちら。このページはルーティングのためのダミーコンテンツとして機能します。",
            membershipButton: "今すぐ会員に申し込む",
            journalMainTitle: "特別ニーズ教育ジャーナル (JSNE)",
            journalMainText: "私たちのジャーナルと出版物に関する詳細。このページはルーティングのためのダミーコンテンツとして機能します。",
            contactUsMainTitle: "お問い合わせ",
            contactUsText: "連絡先情報と問い合わせフォーム。このページはルーティングのためのダミーコンテンツとして機能します。",
        }, 
        // END: New Japanese Translation
    };

    // =========================================================================
    // TTS & ACCESSIBILITY CORE FUNCTIONS (REVISED FOR FEMALE VOICE)
    // =========================================================================

    // Memastikan kode locale yang tepat untuk setiap bahasa
    function getTTSLangCode(lang) {
        // Menambahkan dukungan untuk Bahasa Mandarin (zh) dan Jepang (ja)
        return lang === 'bm' ? 'ms-MY' : 
               lang === 'id' ? 'id-ID' : 
               lang === 'zh' ? 'zh-CN' : // Menggunakan zh-CN sebagai kode locale standar
               lang === 'ja' ? 'ja-JP' : // Menggunakan ja-JP untuk Jepang
               'en-US';
    }

    /**
     * Mencari dan mengembalikan suara wanita yang sesuai dengan bahasa.
     * Jika suara wanita tidak ditemukan, akan mengembalikan suara pertama yang cocok dengan bahasa.
     * @param {string} lang - Kode bahasa ('en', 'id', 'bm', 'zh', 'ja').
     * @returns {SpeechSynthesisVoice|null} Objek suara TTS.
     */
    function getTTSVoice(lang) {
        if (!ttsSynth) return null;

        // Load voices if not already loaded
        if (ttsVoices.length === 0) {
            ttsVoices = ttsSynth.getVoices();
        }
        
        const localeCode = getTTSLangCode(lang);

        // 1. Cari suara wanita (Female Voice) menggunakan kata kunci umum
        let femaleVoice = ttsVoices.find(voice => 
            voice.lang === localeCode && (
                voice.name.toLowerCase().includes('female') || 
                voice.name.toLowerCase().includes('zira') || 
                voice.name.toLowerCase().includes('siti') || 
                voice.name.toLowerCase().includes('perempuan') ||
                // Tambahkan kata kunci Mandarin
                voice.name.toLowerCase().includes('mandarin') || 
                voice.name.toLowerCase().includes('chinese') ||
                // Tambahkan kata kunci Jepang
                voice.name.toLowerCase().includes('kyoko') ||
                voice.name.toLowerCase().includes('japanese')
            )
        );

        if (femaleVoice) {
            return femaleVoice;
        }

        // 2. Jika suara wanita spesifik tidak ditemukan, cari suara umum yang cocok dengan locale
        let fallbackVoice = ttsVoices.find(voice => voice.lang === localeCode);

        // 3. Jika masih tidak ditemukan, gunakan suara default (atau null)
        return fallbackVoice || null;
    }

    /**
     * Membaca teks pendek dengan cepat (untuk navigasi dan umpan balik)
     * @param {string} text - Teks yang akan dibaca.
     */
    function speakQuickly(text) {
        if (!ttsSynth) return;
        ttsSynth.cancel(); // Hentikan pembacaan yang sedang berlangsung
        const utterance = new SpeechSynthesisUtterance(text);
        const voice = getTTSVoice(currentLang);
        utterance.lang = getTTSLangCode(currentLang);
        if (voice) {
             utterance.voice = voice;
        }
        utterance.rate = 1.5; // KECEPATAN DIUBAH: Disesuaikan dari 1.8 menjadi 1.5 (tempo lebih lambat)
        ttsSynth.speak(utterance);
    }

    /**
     * Membaca seluruh konten halaman utama.
     */
    function readPageContent() {
        const ttsButton = document.getElementById('global-tts-button');
        const contentArea = document.querySelector('.page-content:not(.hidden)');

        if (!ttsSynth) {
            alert('Speech Synthesis tidak didukung di browser ini.');
            return;
        }

        // Jika sedang berbicara, hentikan
        if (isSpeaking) {
            ttsSynth.cancel();
            isSpeaking = false;
            ttsButton.innerHTML = '🔊';
            ttsButton.classList.remove('bg-red-600', 'hover:bg-red-700');
            removeTTSHighlight();
            return;
        }

        ttsSynth.cancel();

        // Selector untuk elemen yang ingin dibaca (kecualikan item menu samping & dropdown)
        const selectors = 'h1, h2, h3, h4, p, li:not(.sub-nav-item):not(.font-medium), a.nav-link-btn';
        const textNodes = contentArea.querySelectorAll(selectors);
        
        // Gabungkan semua teks menjadi satu string
        const fullText = Array.from(textNodes).map(node => node.textContent.trim()).filter(text => text.length > 0).join('. ');

        if (fullText.length === 0) {
            alert('Tidak ada teks yang dapat dibaca di halaman ini.');
            return;
        }

        const voice = getTTSVoice(currentLang); // Gunakan suara wanita untuk konten utama juga
        ttsUtterance = new SpeechSynthesisUtterance(fullText);
        ttsUtterance.lang = getTTSLangCode(currentLang);
        if (voice) {
            ttsUtterance.voice = voice;
        }
        ttsUtterance.rate = 0.9; // KECEPATAN DIUBAH: Disesuaikan dari 1.0 menjadi 0.9 (tempo sedikit lebih lambat)

        isSpeaking = true;
        ttsButton.innerHTML = '<span class="animate-spin inline-block">🎧</span>';
        ttsButton.classList.add('bg-red-600', 'hover:bg-red-700');
        
        ttsUtterance.onstart = () => {
            ttsButton.innerHTML = '🛑';
            addTTSHighlight();
        };

        ttsUtterance.onend = () => {
            isSpeaking = false;
            ttsButton.innerHTML = '🔊';
            ttsButton.classList.remove('bg-red-600', 'hover:bg-red-700');
            removeTTSHighlight();
        };

        ttsUtterance.onerror = (event) => {
            console.error('Speech synthesis error:', event);
            isSpeaking = false;
            ttsButton.innerHTML = '⚠️';
            ttsButton.classList.remove('bg-red-600', 'hover:bg-red-700');
            alert('Terjadi kesalahan saat mencoba membaca teks.');
        };

        ttsSynth.speak(ttsUtterance);
    }

    function addTTSHighlight() {
        const contentArea = document.querySelector('.page-content:not(.hidden)');
        if (!contentArea) return;

        // Hanya highlight elemen utama yang sedang dibaca
        contentArea.querySelectorAll('h1, h2, h3, h4, p, li').forEach(el => {
            el.classList.add('tts-highlight');
        });
    }

    function removeTTSHighlight() {
        document.querySelectorAll('.tts-highlight').forEach(el => {
            el.classList.remove('tts-highlight');
        });
    }


    // =========================================================================
    // LANGUAGE SWITCHING FUNCTION
    // =========================================================================

    /**
     * Mengubah bahasa situs web dengan memperbarui semua elemen ber-data-i18n-key.
     * @param {string} lang - Kode bahasa ('en', 'bm', 'id', 'zh', 'ja').
     */
    function switchLanguage(lang) {
        const translations = languageData[lang];
        if (!translations) {
            console.error(`Translation data for language ${lang} not found.`);
            return;
        }

        currentLang = lang;
        langIndicator.textContent = lang.toUpperCase();

        // 1. Update all elements with data-i18n-key
        document.querySelectorAll('[data-i18n-key]').forEach(el => {
            const key = el.getAttribute('data-i18n-key');
            if (translations[key]) {
                // Untuk key yang berisi tag HTML (seperti mission), gunakan innerHTML
                if (key.startsWith('mission')) {
                    el.innerHTML = translations[key];
                } else {
                    el.textContent = translations[key];
                }
            } else {
                 // Fallback: Jika tidak ada terjemahan, gunakan key itu sendiri sebagai teks
                 // ini membantu menemukan key yang hilang
                 // el.textContent = `[${key}]`; 
            }
        });
        
        // 2. Update page title separately
        const pageTitleElement = document.querySelector('title');
        if (pageTitleElement && translations.pageTitle) {
            pageTitleElement.textContent = translations.pageTitle;
        }

        // 3. Rerender sidebar menu
        renderSidebar();

        // 4. Update the alt text for the president's photo (using data-i18n-key)
        const presidentPhoto = document.querySelector('#president-message-card img');
        if (presidentPhoto && translations.presidentPhoto) {
            presidentPhoto.alt = translations.presidentPhoto;
        }
    }


    // =========================================================================
    // INITIALIZATION & EVENT LISTENERS
    // =========================================================================

    // Fungsi untuk mengubah bahasa ke bahasa berikutnya dalam siklus
    function cycleLanguage() {
        langCycleIndex = (langCycleIndex + 1) % langCycle.length;
        const newLang = langCycle[langCycleIndex];
        switchLanguage(newLang);
    }

    // =========================================================================
    // THEME AND FONT FUNCTIONS
    // =========================================================================

    function applyTheme() {
        const body = document.body;
        const contentCards = document.querySelectorAll('.content-card');
        const mainHeader = document.getElementById('main-header');
        const mainFooter = document.getElementById('main-footer');
        const mainNavBar = document.getElementById('main-nav-bar');
        const navLinks = document.querySelectorAll('.nav-link:not(.sub-nav-item)');
        const subNavItems = document.querySelectorAll('.sub-nav-item');
        const accentElements = document.querySelectorAll('#sidebar-title, #president-title, #announcements-title, #journal-header, #about-us-main-title, .border-l-4');
        const coloringToggle = document.getElementById('coloring-toggle');
        const dropdownContent = document.getElementById('about-us-dropdown');
        const footerTitles = document.querySelectorAll('#main-footer .font-bold');
        const allTextElementsInContent = document.querySelectorAll('.page-content p, .page-content li, .content-card p, .content-card li, .content-card a');
        const allLinkElements = document.querySelectorAll('a:not([data-page])');


        // 1. Bersihkan semua kelas tema lama (untuk reset)
        body.classList.remove(...allThemeClasses);
        contentCards.forEach(el => el.classList.remove(...allThemeClasses));
        if (mainHeader) mainHeader.classList.remove(...allThemeClasses);
        if (mainFooter) mainFooter.classList.remove(...allThemeClasses);
        if (mainNavBar) mainNavBar.classList.remove(...allThemeClasses);
        navLinks.forEach(el => el.classList.remove(...allThemeClasses, 'hover:bg-blue-700', 'text-gray-300', 'bg-blue-700'));
        
        accentElements.forEach(el => {
            el.classList.remove(...allThemeClasses, 'border-sky-400', 'border-yellow-600', 'border-lime-400', 'border-yellow-300', 'border-red-600', 'text-sky-400', 'text-yellow-600', 'text-lime-400', 'text-yellow-300', 'text-red-600');
        });
        
        if (coloringToggle) {
             coloringToggle.classList.remove(...allThemeClasses);
             coloringToggle.classList.remove('text-sky-400', 'border-sky-400');
        }
        allTextElementsInContent.forEach(el => el.classList.remove(...allThemeClasses));
        allLinkElements.forEach(el => el.classList.remove(...allThemeClasses));

        if (dropdownContent) dropdownContent.classList.remove('bg-white/90', 'text-gray-800', 'backdrop-blur-sm');
        subNavItems.forEach(el => el.classList.remove('text-gray-800', 'hover:bg-gray-200'));
        footerTitles.forEach(el => el.classList.remove(...themes.map(t => t.textContrast)));

        // 2. Terapkan kelas tema baru
        body.classList.add(currentTheme.bodyBg, currentTheme.text);
        if (mainHeader) mainHeader.classList.add(currentTheme.primaryBg);
        if (mainFooter) mainFooter.classList.add(currentTheme.primaryBg);
        if (mainNavBar) mainNavBar.classList.add(currentTheme.secondaryBg);
        contentCards.forEach(el => el.classList.add(currentTheme.cardBg));

        // Tautan navigasi utama
        navLinks.forEach(el => {
            el.classList.add(currentTheme.text, currentTheme.hoverBg);
            if (el.classList.contains('active')) {
                // Tautan yang sedang aktif (halaman saat ini)
                el.classList.add(currentTheme.secondaryBg); 
            }
        });

        // Dropdown menu (Tentang Kami)
        if (dropdownContent) {
            dropdownContent.classList.add('bg-white/90', currentTheme.text, 'backdrop-blur-sm');
            dropdownContent.style.borderColor = currentTheme.textContrast; // Gunakan border color dari text contrast
        }

        subNavItems.forEach(el => {
            // Tautan sub-navigasi diatur agar selalu kontras pada background putih/terang dropdown (dijaga agar tetap gelap/kontras)
            el.classList.add('text-gray-800', 'hover:bg-gray-200'); 
        });

        // Elemen aksen (judul sidebar, judul konten, garis)
        accentElements.forEach(el => {
            if (el.classList.contains('border-l-4')) {
                el.classList.add('border-l-4', currentTheme.border);
                el.querySelector('h2').classList.remove('text-sky-300', 'text-yellow-600', 'text-lime-300', 'text-yellow-200', 'text-red-300'); // Bersihkan warna teks sub-judul
                el.querySelector('h2').classList.add(currentTheme.accent); // Tambahkan warna teks sub-judul
            } else {
                el.classList.add(currentTheme.accent);
            }
        });

        // Judul Footer
        footerTitles.forEach(el => el.classList.add(currentTheme.textContrast));

        // Tombol Toggle Coloring
        if (coloringToggle) {
             coloringToggle.classList.add(currentTheme.accent, currentTheme.border);
        }
        
        // Memastikan semua teks konten menggunakan warna teks tema
        allTextElementsInContent.forEach(el => {
            // Hapus semua kelas teks yang dimulai dengan 'text-' kecuali yang diperlukan
            Array.from(el.classList).filter(c => c.startsWith('text-')).forEach(c => el.classList.remove(c));
            el.classList.add(currentTheme.text); 
        });
        
        // Pastikan semua link di footer dan tempat lain mendapatkan hover yang tepat
        document.querySelectorAll('#main-footer a, #announcements-card a').forEach(el => {
             // Hapus semua hover yang dimulai dengan 'hover:text-'
            Array.from(el.classList).filter(c => c.startsWith('hover:text-')).forEach(c => el.classList.remove(c));
            el.classList.add(`hover:${currentTheme.accent.replace('text-', 'text-')}`); 
        });


    }

    function toggleTheme() {
        speakQuickly(languageData[currentLang].speakToggleTheme);
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        currentTheme = themes[currentThemeIndex];
        applyTheme();
    }

    function changeFontSize(direction) {
        if (direction === 'increase' && currentFontSizeRem < MAX_FONT_SIZE_REM) {
            currentFontSizeRem += FONT_STEP_REM;
            speakQuickly(languageData[currentLang].speakIncreaseFont);
        } else if (direction === 'decrease' && currentFontSizeRem > MIN_FONT_SIZE_REM) {
            currentFontSizeRem -= FONT_STEP_REM;
            speakQuickly(languageData[currentLang].speakDecreaseFont);
        } else if (direction === 'reset') {
            currentFontSizeRem = 1.0;
            speakQuickly(languageData[currentLang].speakResetFont);
        }
        
        // Update CSS variable
        document.documentElement.style.setProperty('--base-font-size', `${currentFontSizeRem}rem`);
    }


    // =========================================================================
    // NAVIGATION & ROUTING
    // =========================================================================
    
    /**
     * Mengarahkan navigasi ke halaman yang ditentukan.
     * @param {string} page - Nama halaman (e.g., 'home', 'about-us').
     * @param {string} [subSection] - ID sub-bagian untuk digulirkan.
     */
    function navigateTo(page, subSection) {
        // 1. Sembunyikan semua konten dan tampilkan konten yang diminta
        document.querySelectorAll('.page-content').forEach(content => {
            content.classList.add('hidden');
        });
        const targetContent = document.querySelector(`[data-page-content="${page}"]`);
        if (targetContent) {
            targetContent.classList.remove('hidden');
        } else {
            // Fallback to home if page not found
            document.querySelector('[data-page-content="home"]').classList.remove('hidden');
            page = 'home';
        }

        currentPage = page;

        // 2. Perbarui status link navigasi aktif
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active', 'font-bold', ...themes.map(t => t.secondaryBg));
            if (link.dataset.page === page && !link.dataset.subSection) {
                link.classList.add('active', 'font-bold', currentTheme.secondaryBg);
            }
        });

        // 3. Rerender sidebar
        renderSidebar();

        // 4. Gulir ke sub-bagian jika ditentukan, jika tidak, gulir ke atas konten utama
        if (subSection) {
            const targetElement = document.getElementById(subSection);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                 window.scrollBy(0, -100); // Penyesuaian untuk header lengket
            }
        } else {
             document.getElementById('dynamic-content-area').scrollIntoView({ behavior: 'smooth' });
             window.scrollBy(0, -100); // Penyesuaian untuk header lengket
        }
    }


    /**
     * Membangun menu sidebar berdasarkan halaman saat ini (menggunakan i18n keys).
     */
    function renderSidebar() {
        const sidebarList = document.getElementById('sidebar-list');
        const sidebarTitle = document.getElementById('sidebar-title');
        const menuData = sidebarMenus[currentPage] || sidebarMenus['global'];
        const translations = languageData[currentLang];

        // Set sidebar title using the i18n key
        sidebarTitle.textContent = translations[menuData.titleKey] || menuData.titleKey;

        // Apply accent color
        sidebarTitle.classList.remove(...themes.flatMap(t => [t.accent]));
        sidebarTitle.classList.add(currentTheme.accent);

        sidebarList.innerHTML = '';
        
        menuData.items.forEach(item => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${item.page}${item.subSection ? '/' + item.subSection : ''}`;
            
            // Set text using i18n key
            a.textContent = translations[item.labelKey] || item.labelKey;
            a.dataset.page = item.page;
            a.dataset.i18nKey = item.labelKey; 
            if (item.subSection) a.dataset.subSection = item.subSection;

            a.classList.remove(...allThemeClasses);
            a.className = `nav-link sidebar-link block px-3 py-2 rounded transition duration-150 ${currentTheme.text} ${currentTheme.hoverBg}`;
            
            li.appendChild(a);
            sidebarList.appendChild(li);
        });

        // Re-attach sidebar link listeners
        sidebarList.querySelectorAll('.sidebar-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                // FITUR BARU: Ucapkan teks link sidebar
                speakQuickly(link.textContent);
                const targetPage = link.dataset.page;
                const subSection = link.dataset.subSection;
                navigateTo(targetPage, subSection);
            });
        });
    }

    // --- Main Initialization Function ---
    function init() {
        // Set up initial theme and language
        applyTheme();
        switchLanguage(currentLang); // Apply initial 'en' language data

        // Check for Web Speech API support
        if (!ttsSynth) {
             console.warn('Speech Synthesis API not supported in this browser.');
        }

        // --- Navigation Listeners (Main Menu, Footer, etc.) ---
        document.querySelectorAll('a[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                // FITUR BARU: Ucapkan teks link navigasi utama
                speakQuickly(link.textContent);
                const page = link.dataset.page;
                const subSection = link.dataset.subSection;
                
                if (page !== currentPage) {
                    navigateTo(page);
                }
                
                if (subSection) {
                    const targetElement = document.getElementById(subSection);
                    if (targetElement) {
                         targetElement.scrollIntoView({ behavior: 'smooth' });
                         window.scrollBy(0, -100); 
                    }
                } else if (page === currentPage) {
                     document.getElementById('dynamic-content-area').scrollIntoView({ behavior: 'smooth' });
                     window.scrollBy(0, -100); 
                }
                
            });
        });

        // --- Accessibility Listeners ---
        document.getElementById('coloring-toggle').addEventListener('click', toggleTheme);
        document.getElementById('font-increase').addEventListener('click', () => changeFontSize('increase'));
        document.getElementById('font-decrease').addEventListener('click', () => changeFontSize('decrease'));
        document.getElementById('font-reset').addEventListener('click', () => changeFontSize('reset'));
        document.getElementById('global-tts-button').addEventListener('click', readPageContent);
        document.getElementById('lang-indicator').addEventListener('click', cycleLanguage);


        // Slider Logic
        let currentSlide = 0;
        const slides = document.querySelectorAll('.slider-img');
        const totalSlides = slides.length;

        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.style.display = (i === index) ? 'block' : 'none';
                slide.classList.toggle('active', i === index);
            });
            currentSlide = index;
        }

        document.getElementById('next-slide').addEventListener('click', () => {
            showSlide((currentSlide + 1) % totalSlides);
            speakQuickly(slides[currentSlide].dataset.title); 
        });

        document.getElementById('prev-slide').addEventListener('click', () => {
            showSlide((currentSlide - 1 + totalSlides) % totalSlides);
            speakQuickly(slides[currentSlide].dataset.title); 
        });

        if (totalSlides > 1) {
            // Auto slide every 5 seconds
            setInterval(() => {
                showSlide((currentSlide + 1) % totalSlides);
            }, 5000);

            // Initial slide display
            showSlide(currentSlide);
        }
        
    }

    // Jalankan inisialisasi setelah DOM dimuat
    document.addEventListener('DOMContentLoaded', init);

    