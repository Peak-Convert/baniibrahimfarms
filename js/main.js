/* ============================================================
   Bani Ibrahim Farms — main.js
   Handles: language toggle, navbar scroll, mobile menu, FAQ
   ============================================================ */

// ── TRANSLATIONS ──────────────────────────────────────────────
const T = {
  en: {
    // NAV
    nav_about:    "About",
    nav_services: "Services",
    nav_why:      "Why Us",
    nav_faq:      "FAQ",
    nav_contact:  "Contact",
    nav_wa:       "WhatsApp Us",

    // HERO
    hero_badge:   "🌿 Halal Livestock Farm · Gunung Pulai, Johor",
    hero_h1a:     "Beyond",
    hero_h1b:     "<span style=\"color:var(--gold)\">Lamb.</span>",
    hero_sub:     "A family halal sheep farm in Gunung Pulai, Johor. <strong style=\"color:#fff\">Our signature: premium local lamb cuts, less than a month from slaughter.</strong> Most lamb in Malaysia is imported and frozen for months. Ours is not. We raise our own sheep on real farm-grown feed, not dedak-only, and grow pesticide-free vegetables. One WhatsApp message is all it takes.",
    hero_cta1:    "WhatsApp Us Now",
    hero_cta2:    "See Our Services",
    hero_f1:      "Syariah-Compliant",
    hero_f2:      "Photo & Video Proof",
    hero_f3:      "Family Farm",
    hero_f4:      "Naturally Fed Sheep",

    // ABOUT
    about_label:  "Our Story",
    about_h2:     "Rooted in Our Grandfather’s Land",
    about_legacy: "Bani Ibrahim means “the family of Ibrahim”. The farm carries the name of our late grandfather, Ibrahim. He bought this land in the highlands of Gunung Pulai, Johor, and was the first to plant it, with fruit trees. Deep down, we know he did it with good intentions for the generations after him. Now we are carrying on what he started.",
    about_p1:     "In 2015, his son and our father, <strong>Yusof Ibrahim</strong>, saw that the land had been left idle and not properly looked after, and decided to do something about it. He started by growing vegetables. In 2026, the next generation stepped in: <strong>Umar Yusof</strong>, Yusof’s son and Ibrahim’s grandson, expanded the farm into sheep. Today Bani Ibrahim Farms is a family-run halal farm selling premium local lamb cuts, and doing aqiqah, qurban and live sheep sales.",
    about_p2:     "Here's something most buyers never hear: what a sheep eats decides how its meat tastes. Dedak-only feed is the junk food of the farm. So our sheep eat natural food grown on our own farm: fresh-cut grass, greens and our own corn, made into silage. That's why our meat has no gamey smell. Our sheep live in a raised pen with a slatted floor: when it is swept and cleaned, droppings fall through the gaps, so they don't pile up where the sheep stand.",
    about_p3:     "You deal with the family that raised the animal. No agents. No middlemen. After the slaughter, photo and video go straight to your email within 10 days, so you can see it was done right. Just honest, halal farming, direct from our farm.",
    about_s1n:    "100%",
    about_s1l:    "Syariah-Compliant",
    about_s2n:    "Full",
    about_s2l:    "Photo & Video",
    about_s3n:    "0",
    about_s3l:    "Agents",
    about_s4n:    "365",
    about_s4l:    "Days Open",

    // HOW TO BOOK
    steps_label:  "How It Works",
    steps_h2:     "Book in three steps",
    step1_h:      "WhatsApp us",
    step1_p:      "Tell us what you need: aqiqah, qurban, lamb cuts, a live sheep, fresh vegetables, fertiliser or a farm visit. No forms to fill in. One message is enough.",
    step2_h:      "We confirm",
    step2_p:      "We reply the same day with the date, current pricing and what's available. You're talking to the farm itself, so nothing gets lost between agents or middlemen.",
    step3_h:      "We deliver.",
    step3_p:      "We prepare your order or carry out your aqiqah or qurban, and keep you updated. We handle everything ourselves from start to finish, so there's no drop in quality along the way.",

    // SERVICES
    svc_label:    "What We Offer",
    svc_h2:       "Everything from the farm.",
    svc_sub:      "Seven things we do at one halal farm. You deal with our family directly: no agents, no shortcuts.",
    svc1_name:    "Aqiqah",
    svc1_desc:    "Fulfil your child's aqiqah the right way. Send us the name, date of birth and how many animals you need. We choose a healthy animal, slaughter it with the proper niyyah, and email you the photo and video proof within 10 days. You're welcome to be there in person too.",
    svc1_link:    "Enquire via WhatsApp",
    svc2_name:    "Qurban",
    svc2_desc:    "Slots fill up fast before Eid al-Adha, and once they're taken, they're gone. Book early and your animal is set aside for you. Slaughtered on time, the right way, with full photo and video documentation.",
    svc2_link:    "Enquire via WhatsApp",
    svc3_name:    "Farm Visits",
    svc3_desc:    "Bring your family, school group or organisation to our farm in the Gunung Pulai highlands. Get hands-on with the animals and see how halal livestock is really raised. Pick a date and book via WhatsApp.",
    svc3_link:    "Book a Visit",
    svc4_name:    "Live Sheep Sales",
    svc4_desc:    "Buy healthy, Syariah-compliant live sheep straight from the farm that raised them. No agents. No markup. Various breeds and sizes, so WhatsApp us for today's stock and pricing.",
    svc4_link:    "Enquire via WhatsApp",
    svc6_name:    "Fresh Vegetables",
    svc6_desc:    "Picked daily from our highland farm in Gunung Pulai and grown pesticide-free, naturally. You know exactly where your vegetables come from. For families, restaurants and bulk orders. Pickup or delivery within Johor.",
    svc6_link:    "Learn More",
    svc7_name:    "Organic Goat Manure Fertiliser",
    svc7_desc:    "Organic fertiliser made on our own farm from goat manure. Zero chemicals. Rich in nitrogen, phosphorus, and potassium. For home gardens, vegetable farms, and orchards. Johor pickup or delivery.",
    svc7_link:    "Learn More",
    svc8_name:    "Premium Lamb Cuts",
    svc8_desc:    "Local lamb cuts from the Desaru farm in our farm network, Malaysia's largest established sheep farm. Most lamb here is imported and frozen for months. Ours reaches you less than 1 month from slaughter, with no gamey smell. Mutton Rack, Shoulder, Shabu Shabu, Meatballs, Sausages and more. Halal. Self-collect JB or delivery within Johor.",
    svc8_link:    "View Lamb Cuts",
    svc9_name:    "ELIXIR Natural Health Tonic",
    svc9_desc:    "A halal herbal wellness tonic made from 5 pure ingredients: Bentong Ginger, Yemeni Honey, Garlic, Lemon and Apple Cider Vinegar. Supports digestion, energy, immunity and more. No preservatives.",
    svc9_link:    "Learn More",

    // WHY
    why_label:    "Why Choose Us",
    why_h2:       "Raised by us. You can trust that.",
    why_sub:      "Most of what we sell, we raise ourselves. For the rest, we know exactly where it comes from. You should be able to say the same about your food.",
    why1_h:       "Syariah-Compliant",
    why1_p:       "Every slaughter is performed by a trained Muslim professional. Proper niyyah. Full Islamic rites. Every animal, every time.",
    why2_h:       "Good Feed. No Gamey Smell.",
    why2_p:       "Our sheep eat fresh-cut grass, greens and corn grown on our own farm in the Gunung Pulai highlands, made into silage. Not dedak-only. Better food in, better meat out: no gamey smell.",
    why3_h:       "Full Documentation",
    why3_p:       "You don't have to take our word for it. You get photo and video of every aqiqah and qurban, sent to your email within 10 days of the slaughter, so you can witness what was done on your behalf.",
    why4_h:       "Est. 2015",
    why4_p:       "Yusof Ibrahim started farming in Gunung Pulai in 2015. After more than ten years of growing crops, the family added livestock in 2026.",
    why5_h:       "Direct from Farm",
    why5_p:       "You talk to the farm, not an agent or a middleman. You know the price before you pay. Transparent pricing every time.",
    why6_h:       "Honest. Direct. Documented.",
    why6_p:       "Honest about what we sell. Direct in how we sell it. Every aqiqah and qurban comes with full photo and video proof, so you never have to wonder.",

    // FAQ
    faq_label:    "Common Questions",
    faq_h2:       "Frequently Asked Questions",
    faq_sub:      "Don't see your question? Ask us on WhatsApp. We respond fast.",
    faq1_q:       "Where is Bani Ibrahim Farms located?",
    faq1_a:       "We are in Gunung Pulai, Johor, Malaysia. Farm visits are by appointment. WhatsApp us to arrange yours.",
    faq2_q:       "Are your aqiqah and qurban services Syariah-compliant?",
    faq2_a:       "Yes. Every slaughter is performed by a trained Muslim professional with proper niyyah recited over each animal. Photo and video documentation provided.",
    faq4_q:       "How do I book a farm visit?",
    faq4_a:       "WhatsApp us with your preferred date, group size, and visit purpose. We confirm availability and arrange everything.",
    faq5_q:       "Is there a minimum order for live sheep?",
    faq5_a:       "No minimum order. We sell individual sheep. WhatsApp us for current pricing and available breeds.",
    faq6_q:       "Can I witness the aqiqah or qurban slaughter in person?",
    faq6_a:       "Yes. You are welcome at the farm during your aqiqah or qurban. Let us know in advance so we can prepare.",
    faq7_q:       "What is aqiqah and when should it be performed?",
    faq7_a:       "Aqiqah is a Sunnah practice where a sheep is slaughtered to celebrate the birth of a child. Ideally on the 7th, 14th, or 21st day after birth. If missed, it can be done at any point in the child's life or in adulthood.",
    faq8_q:       "How many sheep are needed for aqiqah?",
    faq8_a:       "Two sheep are recommended for a boy, one for a girl. One sheep for a boy is also acceptable if two is not feasible. We will advise you on the right option for your situation.",
    faq9_q:       "Can aqiqah be done for an adult?",
    faq9_a:       "Yes. If aqiqah was not done at birth, it can be performed later in life, including adulthood. Known as aqiqah dewasa. Same Syariah-compliant process. Full documentation.",
    faq10_q:      "Do you offer cow qurban (group qurban)?",
    faq10_a:      "We primarily offer sheep qurban. For cow qurban (korban lembu), which allows up to 7 participants per cow, WhatsApp us as availability varies by season.",
    faq11_q:      "What happens to the meat after aqiqah or qurban?",
    faq11_a:      "The meat is distributed to orphans, underprivileged families, and the local community near our farm in Gunung Pulai. For aqiqah, a portion can also be kept for your family. Full photo and video documentation sent to your email within 10 days of the slaughter.",
    faq13_q:      "How far is Bani Ibrahim Farms from Johor Bahru?",
    faq13_a:      "Our farm in Gunung Pulai is approximately 35 to 45 minutes by car from Johor Bahru city centre, and around 3 to 3.5 hours from Kuala Lumpur. We send you the exact GPS location via WhatsApp when you book.",
    faq14_q:      "What breeds of sheep do you have?",
    faq14_a:      "We keep sheep for aqiqah, qurban, and live sales. In Malaysia, kambing is often used for both goats and sheep, so if you are looking for a goat (kambing) for aqiqah or qurban, our sheep are fully valid for both. Sizes vary by season. WhatsApp us for current stock and pricing.",
    faq15_q:      "Can non-Muslims visit the farm?",
    faq15_a:      "Yes. Non-Muslims are welcome for farm tours. Open to families, school groups, and organisations. WhatsApp us to arrange a visit.",
    faq16_q:      "Do you provide proof of aqiqah?",
    faq16_a:      "Yes. We send you photo and video of the slaughter and meat distribution to your email within 10 days of the slaughter. That is your proof the aqiqah was performed correctly on your behalf.",

    // OWNERSHEEP
    os_label:       "Livestock Ownership",
    os_h2:          "OwnerSheep Programme",
    os_sub:         "Bani Ibrahim Farms is a verified cluster farm within a leading regional halal livestock network across Southeast Asia. Own the sheep. We raise them for you.",
    os_about_h:     "What Is It?",
    os_about_p:     "You purchase the sheep. We care for them, manage them, and breed them at our Gunung Pulai farm. Full ownership stays with you. We handle every farm operation, backed by a professional regional network.",
    os_obj_h:       "Your Benefits",
    os_b1:          "Your sheep are well-fed and raised with integrity",
    os_b2:          "Part of a growing regional supply chain serving Southeast Asia",
    os_b3:          "Your sheep are sold through our network at contract completion. Sale value transferred to you.",
    os_b4:          "Annual health and growth updates on your sheep",
    os_how_h:       "How It Works",
    os_step1_h:     "Package Selection",
    os_step1_p:     "Choose your package. Minimum 4 sheep. We advise on the best option for your situation.",
    os_step2_h:     "Contract Signing",
    os_step2_p:     "Sign the ownership agreement and make payment. Your sheep are registered in your name.",
    os_step3_h:     "Caretaking and Breeding",
    os_step3_p:     "Our vets and farm professionals manage your sheep at our Gunung Pulai farm. Annual health and growth updates sent to you.",
    os_step4_h:     "Contract Completion",
    os_step4_p:     "At the end of your contract, your sheep are sold through our regional livestock network. Sale value is transferred to you.",
    os_net_label:   "Backed by a Regional Network",
    os_net_p:       "Bani Ibrahim Farms is a verified cluster farm within a professional halal livestock network active across Southeast Asia. Highest standards in animal care, ethics, and supply chain integrity.",
    os_cta:         "Enquire via WhatsApp",

    // QUICK ANSWERS
    qa_label:     "About the Farm",
    qa_h2:        "The Short Answers About Our Farm",
    qa1_q:        "What does Bani Ibrahim Farms do?",
    qa1_a:        "We are a family halal farm in Gunung Pulai, Johor. We raise sheep on natural farm-grown feed, grow pesticide-free vegetables, and sell premium lamb cuts. We also handle aqiqah and qurban with full Syariah compliance and photo documentation. You deal with our family directly. No agents.",
    qa2_q:        "What do our sheep eat, and what difference does it make?",
    qa2_a:        "Our sheep eat fresh-cut grass, greens, and corn grown on our own farm, mixed into silage. No cheap dedak-only feed. Good nutrition means the meat has no gamey smell, a clean flavour, and better texture. It is also how sheep are meant to be raised. What your food eats matters.",
    qa3_q:        "How do I order or book a service?",
    qa3_a:        "Everything goes through WhatsApp. Tell us what you need: lamb cuts, live sheep, aqiqah, qurban, vegetables, fertiliser, or a farm visit. We confirm availability, give you current pricing, and take it from there. No forms. No waiting. Direct from farm.",

    // CONTACT
    contact_label:  "Get In Touch",
    contact_h2:     "Talk to Us",
    contact_sub:    "Aqiqah, qurban, a farm visit or a live sheep: one WhatsApp message is all it takes. We respond fast.",
    contact_loc_l:  "Location",
    contact_loc_v:  "Gunung Pulai, Johor",
    contact_hrs_l:  "Hours",
    contact_hrs_v:  "Daily, 8am to 6pm",
    contact_wa:     "WhatsApp Bani Ibrahim Farms",

    // FOOTER
    footer_loc:     "Gunung Pulai, Johor, Malaysia",
    footer_halal:   "Halal Certified",
    footer_copy:    "© 2026 Bani Ibrahim Farms. All rights reserved.",
  },

  ms: {
    // NAV
    nav_about:    "Tentang Kami",
    nav_services: "Perkhidmatan",
    nav_why:      "Kenapa Kami",
    nav_faq:      "Soal Jawab",
    nav_contact:  "Hubungi",
    nav_wa:       "WhatsApp Kami",

    // HERO
    hero_badge:   "🌿 Ladang Ternakan Halal · Gunung Pulai, Johor",
    hero_h1a:     "Beyond",
    hero_h1b:     "<span style=\"color:var(--gold)\">Lamb.</span>",
    hero_sub:     "Ladang biri-biri halal keluarga di Gunung Pulai, Johor. <strong style=\"color:#fff\">Produk utama kami: potongan daging biri-biri tempatan premium, kurang sebulan dari sembelihan.</strong> Kebanyakan daging biri-biri di Malaysia diimport dan dibekukan berbulan-bulan. Daging kami tidak. Kami ternak sendiri biri-biri dengan makanan dari ladang sendiri, bukan dedak sahaja, dan tanam sayur bebas pestisid. Cukup satu mesej WhatsApp.",
    hero_cta1:    "WhatsApp Kami Sekarang",
    hero_cta2:    "Lihat Perkhidmatan",
    hero_f1:      "Patuh Syariah",
    hero_f2:      "Bukti Foto & Video",
    hero_f3:      "Ladang Keluarga",
    hero_f4:      "Makanan Semulajadi",

    // ABOUT
    about_label:  "Kisah Kami",
    about_h2:     "Bermula dari Tanah Atuk Kami",
    about_legacy: "Bani Ibrahim bermaksud “anak cucu Ibrahim”. Nama ladang ini diambil sempena nama arwah atuk kami, Ibrahim. Arwah Atuklah yang beli tanah ini di Gunung Pulai, Johor, dan Atuk juga yang mula-mula tanam pokok buah-buahan di sini. Jauh di sudut hati, kami tahu niat arwah baik untuk anak cucunya. Sekarang, giliran kami pula meneruskan apa yang Atuk mulakan.",
    about_p1:     "Pada 2015, ayah kami, <strong>Yusof Ibrahim</strong>, salah seorang anak Atuk, nampak tanah ini terbiar dan tak diurus dengan baik. Ayah nekad untuk buat sesuatu, dan mula dengan tanam sayur. Pada 2026, cucu Atuk, <strong>Umar Yusof</strong>, anak kepada Yusof, masuk dan kembangkan ladang dengan ternakan biri-biri. Hari ini Bani Ibrahim Farms ialah ladang halal keluarga yang menjual potongan daging biri-biri tempatan premium, dan menguruskan aqiqah, qurban serta jualan biri-biri hidup.",
    about_p2:     "Ini sesuatu yang jarang pembeli tahu: apa yang biri-biri makan menentukan rasa dagingnya. Dedak sahaja ibarat makanan segera untuk ternakan. Sebab itu biri-biri kami makan makanan semulajadi dari ladang sendiri: rumput segar, sayur dan jagung kami sendiri, dijadikan silaj. Hasilnya, daging tak bau hamis. Biri-biri kami duduk dalam kandang panggung yang berlantai renggang. Bila kandang disapu dan dicuci, tahi jatuh ke bawah ikut celah lantai, jadi tak bertimbun dalam kandang.",
    about_p3:     "Anda berurusan terus dengan keluarga yang membesarkan haiwan itu. Tiada ejen. Tiada orang tengah. Selepas sembelihan, foto dan video dihantar terus ke emel anda dalam masa 10 hari, supaya anda nampak semuanya dibuat dengan betul. Penternakan halal yang jujur, terus dari ladang kami.",
    about_s1n:    "100%",
    about_s1l:    "Patuh Syariah",
    about_s2n:    "Penuh",
    about_s2l:    "Foto & Video",
    about_s3n:    "0",
    about_s3l:    "Ejen",
    about_s4n:    "365",
    about_s4l:    "Hari Dibuka",

    // HOW TO BOOK
    steps_label:  "Cara Ia Berfungsi",
    steps_h2:     "Tempah dalam tiga langkah",
    step1_h:      "WhatsApp kami",
    step1_p:      "Beritahu kami apa yang anda perlukan: aqiqah, qurban, daging, kambing atau biri-biri hidup, sayur segar, baja, atau lawatan ladang. Tiada borang. Satu mesej sudah cukup.",
    step2_h:      "Kami sahkan",
    step2_p:      "Kami balas pada hari yang sama dengan tarikh, harga semasa, dan stok yang ada. Anda bercakap terus dengan ladang, jadi tiada maklumat yang tercicir di tangan ejen atau orang tengah.",
    step3_h:      "Kami hantar.",
    step3_p:      "Kami sediakan pesanan anda atau laksanakan aqiqah dan qurban anda, dan sentiasa beri maklum balas. Semua kami uruskan sendiri dari mula hingga akhir, jadi tiada kompromi kualiti.",

    // SERVICES
    svc_label:    "Apa Yang Kami Tawarkan",
    svc_h2:       "Semua dari ladang.",
    svc_sub:      "Tujuh perkhidmatan dari satu ladang halal. Anda berurusan terus dengan keluarga kami: tiada ejen, tiada jalan pintas.",
    svc1_name:    "Aqiqah",
    svc1_desc:    "Tunaikan aqiqah anak anda dengan cara yang betul. Hantar kepada kami nama, tarikh lahir, dan berapa ekor haiwan. Kami pilih haiwan yang sihat, sembelih dengan niat yang betul, dan emel bukti foto serta video kepada anda. Anda juga dialu-alukan untuk hadir sendiri.",
    svc1_link:    "Tanya via WhatsApp",
    svc2_name:    "Qurban",
    svc2_desc:    "Slot penuh cepat sebelum Hari Raya Aidiladha, dan bila sudah penuh, tiada lagi. Tempah awal dan haiwan anda kami simpan untuk anda. Disembelih tepat masa, dengan cara yang betul, lengkap dengan dokumentasi foto dan video.",
    svc2_link:    "Tanya via WhatsApp",
    svc3_name:    "Lawatan Ladang",
    svc3_desc:    "Bawa keluarga, kumpulan sekolah atau organisasi anda ke ladang kami di tanah tinggi Gunung Pulai. Berinteraksi terus dengan haiwan dan lihat sendiri cara ternakan halal dipelihara. Pilih tarikh dan tempah melalui WhatsApp.",
    svc3_link:    "Tempah Lawatan",
    svc4_name:    "Jualan Biri-Biri & Kambing Hidup",
    svc4_desc:    "Beli biri-biri dan kambing hidup yang sihat dan patuh Syariah terus dari ladang yang membesarkannya. Tiada ejen. Tiada tambahan harga. Pelbagai baka dan saiz, jadi WhatsApp kami untuk stok dan harga hari ini.",
    svc4_link:    "Tanya via WhatsApp",
    svc6_name:    "Sayur Segar",
    svc6_desc:    "Dipetik setiap hari dari ladang tanah tinggi kami di Gunung Pulai, ditanam secara semulajadi dan bebas pestisid. Anda tahu dari mana sayur anda datang. Untuk keluarga, restoran dan pesanan pukal. Pengambilan atau penghantaran dalam Johor.",
    svc6_link:    "Ketahui Lebih Lanjut",
    svc7_name:    "Baja Organik Tahi Kambing",
    svc7_desc:    "Baja organik buatan ladang kami sendiri daripada tahi kambing. Tiada bahan kimia. Kaya nitrogen, fosforus, dan kalium. Untuk kebun, ladang sayur, dan dusun. Pickup atau penghantaran dalam Johor.",
    svc7_link:    "Ketahui Lebih Lanjut",
    svc8_name:    "Potongan Daging Biri-Biri Premium",
    svc8_desc:    "Daging biri-biri tempatan dari ladang Desaru dalam rangkaian ladang kami, ladang biri-biri terbesar dan paling mapan di Malaysia. Kebanyakan daging kambing di sini diimport dan dibekukan berbulan-bulan. Daging kami sampai kepada anda kurang 1 bulan dari sembelih, dan tak bau hamis. Mutton Rack, Shoulder, Shabu Shabu, Meatballs, Sausages dan lain-lain. Halal. Ambil di JB atau penghantaran dalam Johor.",
    svc8_link:    "Lihat Potongan Daging",
    svc9_name:    "ELIXIR Tonik Kesihatan Semulajadi",
    svc9_desc:    "Tonik herba halal dibuat daripada 5 bahan tulen: Halia Bentong, Madu Yaman, Bawang Putih, Lemon dan Cuka Epal. Membantu penghadaman, tenaga, imuniti dan lebih lagi. Tiada bahan pengawet.",
    svc9_link:    "Ketahui Lebih Lanjut",

    // WHY
    why_label:    "Kenapa Pilih Kami",
    why_h2:       "Dibesarkan oleh kami. Anda boleh percaya.",
    why_sub:      "Kebanyakan yang kami jual, kami ternak sendiri. Selebihnya, kami tahu betul dari mana sumbernya. Anda sepatutnya boleh kata perkara yang sama tentang makanan anda.",
    why1_h:       "Patuh Syariah",
    why1_p:       "Setiap sembelihan dilakukan oleh profesional Muslim yang terlatih. Niat yang betul. Tatacara Islam yang penuh. Setiap haiwan, setiap kali.",
    why2_h:       "Makanan Baik. Tak Bau.",
    why2_p:       "Biri-biri kami makan rumput segar, sayur dan jagung dari ladang sendiri di tanah tinggi Gunung Pulai, dijadikan silaj. Bukan dedak sahaja. Makanan yang baik, daging yang baik: tak bau hamis.",
    why3_h:       "Dokumentasi Penuh",
    why3_p:       "Anda tidak perlu hanya percaya kata-kata kami. Anda dapat foto dan video setiap aqiqah dan qurban, dihantar ke emel anda dalam masa 10 hari selepas sembelihan, supaya anda dapat menyaksikan apa yang dilakukan bagi pihak anda.",
    why4_h:       "Est. 2015",
    why4_p:       "Yusof Ibrahim mula bertani di Gunung Pulai pada 2015. Selepas lebih sepuluh tahun bercucuk tanam, keluarga ini menambah ternakan pada 2026.",
    why5_h:       "Terus dari Ladang",
    why5_p:       "Anda bercakap terus dengan ladang, bukan ejen atau orang tengah. Anda tahu harganya sebelum bayar. Harga yang telus setiap kali.",
    why6_h:       "Jujur. Terus. Terdokumentasi.",
    why6_p:       "Jujur tentang apa yang kami jual. Terus dalam cara kami menjualnya. Setiap aqiqah dan qurban dilengkapi bukti foto dan video penuh, jadi anda tidak perlu tertanya-tanya.",

    // FAQ
    faq_label:    "Soalan Lazim",
    faq_h2:       "Soal Jawab",
    faq_sub:      "Soalan anda tiada di sini? Tanya kami di WhatsApp. Kami balas dengan cepat.",
    faq1_q:       "Di mana Bani Ibrahim Farms terletak?",
    faq1_a:       "Kami di Gunung Pulai, Johor, Malaysia. Lawatan ladang adalah mengikut temujanji. WhatsApp kami untuk mengatur lawatan anda.",
    faq2_q:       "Adakah perkhidmatan aqiqah dan qurban anda patuh Syariah?",
    faq2_a:       "Ya. Setiap sembelihan dilakukan oleh profesional Muslim yang terlatih dengan niat yang betul dilafazkan atas setiap haiwan. Dokumentasi foto dan video disediakan.",
    faq4_q:       "Bagaimana saya boleh menempah lawatan ladang?",
    faq4_a:       "WhatsApp kami dengan tarikh pilihan, saiz kumpulan, dan tujuan lawatan. Kami akan mengesahkan ketersediaan dan mengatur semuanya.",
    faq5_q:       "Adakah terdapat pesanan minimum untuk kambing hidup?",
    faq5_a:       "Tiada pesanan minimum. Kami jual kambing secara individu. WhatsApp kami untuk harga semasa dan baka yang ada.",
    faq6_q:       "Bolehkah saya menyaksikan sembelihan aqiqah atau qurban secara langsung?",
    faq6_a:       "Ya. Anda dialu-alukan untuk hadir di ladang semasa aqiqah atau qurban anda. Maklumkan kami terlebih dahulu agar kami dapat membuat persediaan.",
    faq7_q:       "Apakah aqiqah dan bilakah ia perlu dilakukan?",
    faq7_a:       "Aqiqah adalah amalan Sunnah di mana seekor kambing disembelih untuk meraikan kelahiran seorang anak. Idealnya pada hari ke-7, 14, atau 21 selepas kelahiran. Jika terlepas, boleh dilakukan pada bila-bila masa dalam kehidupan anak atau semasa dewasa.",
    faq8_q:       "Berapa ekor kambing diperlukan untuk aqiqah?",
    faq8_a:       "Dua ekor kambing digalakkan untuk anak lelaki, satu untuk anak perempuan. Seekor untuk anak lelaki juga diterima jika dua ekor tidak mampu. Kami akan nasihatkan pilihan yang sesuai untuk situasi anda.",
    faq9_q:       "Bolehkah aqiqah dilakukan untuk orang dewasa?",
    faq9_a:       "Ya. Jika aqiqah tidak dilakukan semasa lahir, boleh dilakukan kemudian, termasuk semasa dewasa. Dikenali sebagai aqiqah dewasa. Proses yang sama patuh Syariah. Dokumentasi penuh.",
    faq10_q:      "Adakah anda menawarkan korban lembu (qurban berkumpulan)?",
    faq10_a:      "Kami terutamanya menawarkan qurban kambing. Untuk korban lembu, yang membenarkan sehingga 7 peserta berkongsi seekor lembu, WhatsApp kami kerana ketersediaan bergantung pada musim.",
    faq11_q:      "Apa yang berlaku kepada daging selepas aqiqah atau qurban?",
    faq11_a:      "Daging diagihkan kepada anak yatim, keluarga susah, dan komuniti tempatan berhampiran ladang kami di Gunung Pulai. Untuk aqiqah, sebahagian boleh disimpan untuk keluarga anda. Dokumentasi foto dan video penuh dihantar ke emel anda dalam masa 10 hari selepas sembelihan.",
    faq13_q:      "Berapa jauh Bani Ibrahim Farms dari Johor Bahru?",
    faq13_a:      "Ladang kami di Gunung Pulai lebih kurang 35 hingga 45 minit dengan kereta dari pusat bandar Johor Bahru, dan sekitar 3 hingga 3.5 jam dari Kuala Lumpur. Kami hantar lokasi GPS tepat melalui WhatsApp apabila anda menempah.",
    faq14_q:      "Apakah baka kambing yang ada di ladang?",
    faq14_a:      "Kami ada pelbagai baka untuk aqiqah, qurban, dan jualan hidup. Ketersediaan berbeza mengikut musim. WhatsApp kami untuk stok dan harga semasa.",
    faq15_q:      "Bolehkah bukan Muslim melawat ladang?",
    faq15_a:      "Ya. Bukan Muslim dialu-alukan untuk lawatan ladang. Terbuka untuk keluarga, kumpulan sekolah, dan organisasi. WhatsApp kami untuk mengatur.",
    faq16_q:      "Adakah anda menyediakan bukti aqiqah?",
    faq16_a:      "Ya. Kami hantar foto dan video sembelihan dan pengagihan daging ke emel anda dalam masa 10 hari selepas sembelihan. Itu bukti aqiqah telah dilakukan dengan betul bagi pihak anda.",

    // OWNERSHEEP
    os_label:       "Pemilikan Ternakan",
    os_h2:          "Program OwnerSheep",
    os_sub:         "Bani Ibrahim Farms adalah ladang kluster yang disahkan dalam rangkaian ternakan halal serantau yang terkemuka merentasi Asia Tenggara. Miliki biri-biri. Kami urus untuk anda.",
    os_about_h:     "Apakah Ini?",
    os_about_p:     "Anda beli biri-biri. Kami jaga, uruskan, dan biakkan di ladang kami di Gunung Pulai. Pemilikan penuh kekal dengan anda. Kami kendalikan semua operasi ladang, disokong oleh rangkaian serantau yang profesional.",
    os_obj_h:       "Faedah Anda",
    os_b1:          "Biri-biri anda diberi makan dengan baik dan dipelihara dengan integriti",
    os_b2:          "Sebahagian daripada rantaian bekalan serantau yang aktif di Asia Tenggara",
    os_b3:          "Biri-biri anda dijual melalui rangkaian kami apabila kontrak tamat. Nilai jualan dipindahkan kepada anda.",
    os_b4:          "Kemas kini kesihatan dan pertumbuhan tahunan untuk biri-biri anda",
    os_how_h:       "Cara Ia Berfungsi",
    os_step1_h:     "Pemilihan Pakej",
    os_step1_p:     "Pilih pakej anda. Minimum 4 ekor biri-biri. Kami nasihatkan pilihan terbaik untuk situasi anda.",
    os_step2_h:     "Penandatanganan Kontrak",
    os_step2_p:     "Tandatangan perjanjian pemilikan dan buat pembayaran. Biri-biri anda didaftarkan atas nama anda.",
    os_step3_h:     "Penjagaan dan Pembiakan",
    os_step3_p:     "Pakar veterinar dan profesional ladang kami uruskan biri-biri anda di ladang Gunung Pulai kami. Kemas kini tahunan dihantar kepada anda.",
    os_step4_h:     "Penyempurnaan Kontrak",
    os_step4_p:     "Apabila kontrak tamat, biri-biri anda dijual melalui rangkaian ternakan serantau kami. Nilai jualan dipindahkan kepada anda.",
    os_net_label:   "Disokong oleh Rangkaian Serantau",
    os_net_p:       "Bani Ibrahim Farms adalah ladang kluster yang disahkan dalam rangkaian ternakan halal profesional yang aktif merentasi Asia Tenggara. Piawaian tertinggi dalam penjagaan haiwan, etika, dan integriti rantaian bekalan.",
    os_cta:         "Tanya via WhatsApp",

    // QUICK ANSWERS
    qa_label:     "Tentang Ladang",
    qa_h2:        "Jawapan Ringkas Tentang Ladang Kami",
    qa1_q:        "Apa yang ditawarkan Bani Ibrahim Farms?",
    qa1_a:        "Kami adalah ladang halal keluarga di Gunung Pulai, Johor. Kami ternakan biri-biri dan kambing makan rumput, tanam sayur bebas pestisid, dan jual potongan daging premium. Kami juga uruskan aqiqah dan qurban dengan pematuhan Syariah penuh dan dokumentasi foto. Anda berurusan terus dengan keluarga kami. Tiada ejen.",
    qa2_q:        "Apa yang biri-biri kami makan, dan apa bezanya?",
    qa2_a:        "Biri-biri kami makan rumput segar, sayur dan jagung dari ladang kami sendiri, dicampur menjadi silaj. Bukan dedak murah sahaja. Pemakanan yang baik bermakna daging tidak berbau hamis, rasa bersih, dan tekstur lebih baik. Itulah cara biri-biri sepatutnya dibesarkan. Apa yang dimakan oleh makanan anda itu penting.",
    qa3_q:        "Bagaimana saya nak buat tempahan atau pesan?",
    qa3_a:        "Semua melalui WhatsApp. Beritahu kami apa yang anda perlukan: potongan daging, biri-biri atau kambing hidup, aqiqah, qurban, sayur, baja, atau lawatan ladang. Kami sahkan ketersediaan, beri harga semasa, dan uruskan selebihnya. Tiada borang. Tiada tunggu lama. Terus dari ladang.",

    // CONTACT
    contact_label:  "Hubungi Kami",
    contact_h2:     "Hubungi Kami Sekarang",
    contact_sub:    "Aqiqah, qurban, lawatan ladang, atau kambing hidup: cukup satu mesej WhatsApp. Kami balas dengan cepat.",
    contact_loc_l:  "Lokasi",
    contact_loc_v:  "Gunung Pulai, Johor",
    contact_hrs_l:  "Waktu",
    contact_hrs_v:  "Setiap hari, 8pg hingga 6ptg",
    contact_wa:     "WhatsApp Bani Ibrahim Farms",

    // FOOTER
    footer_loc:     "Gunung Pulai, Johor, Malaysia",
    footer_halal:   "Halal Disahkan",
    footer_copy:    "© 2026 Bani Ibrahim Farms. Hak cipta terpelihara.",
  }
};

// ── STATE ─────────────────────────────────────────────────────
let lang = localStorage.getItem('bif_lang') || 'en';

// ── APPLY TRANSLATIONS ────────────────────────────────────────
function applyLang(l) {
  lang = l;
  localStorage.setItem('bif_lang', l);
  const t = T[l];

  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  document.querySelectorAll('[data-href-en]').forEach(el => {
    el.href = l === 'en' ? el.dataset.hrefEn : el.dataset.hrefMs;
  });

  // Update lang toggle buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === l);
  });

  // Update html lang attribute
  document.documentElement.lang = l === 'ms' ? 'ms' : 'en';
}

// ── NAVBAR SCROLL ─────────────────────────────────────────────
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── MOBILE MENU ───────────────────────────────────────────────
const hamburger = document.querySelector('.nav-hamburger');
const mobileNav = document.querySelector('.nav-mobile');

hamburger?.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-mobile a').forEach(a => {
  a.addEventListener('click', () => mobileNav.classList.remove('open'));
});

// ── FAQ ACCORDION ─────────────────────────────────────────────
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── LANG TOGGLE INIT ──────────────────────────────────────────
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

// ── INIT ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyLang(lang);
});
