// All copy comes from skyyogaandmeditation.com (see docs/source-audit/data/site-content.json).
// Nothing here is invented; condensed lines keep the source wording.

export const CONTACT = {
  address: "Pejeng Village, Ubud, Bali 80552",
  email: "hello@skyyogaandmeditation.com",
  whatsapp: [
    { topic: "Yoga Teacher Training", number: "+62 813 5303 955", wa: "628135303955" },
    { topic: "Sound Healing", number: "+62 813 5302 150", wa: "628135302150" },
    { topic: "Daily Classes", number: "+62 822 5788 1756", wa: "6282257881756" },
  ],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/sky_yoga_meditation/" },
    { label: "Facebook", href: "https://www.facebook.com/skyyogaandmeditationubud" },
    { label: "YouTube", href: "https://www.youtube.com/@SkyYogaMeditation" },
    { label: "TikTok", href: "https://www.tiktok.com/@skyyogaandmeditation" },
  ],
};

export const NAV = [
  { href: "#trainings", label: "Trainings" },
  { href: "#day", label: "A Day at SKY" },
  { href: "#stay", label: "Stay" },
  { href: "#teachers", label: "Teachers" },
  { href: "#voices", label: "Voices" },
];

export const HERO = {
  title: "The Most Authentic Yoga Teacher Training in Bali",
  lead: "Indian Tradition, Bali Culture. Traditional Hatha Yoga from India, taught in our jungle eco-village in Ubud. We do not simply teach you how to teach Yoga, we teach you to understand Yoga.",
  images: ["hero-shala", "hero-fire", "hero-circle", "hero-villa"],
  facts: [
    { label: "Max 15 students", note: "Small group learning", href: "#trainings" },
    { label: "Yoga Alliance US & YAI India", note: "Fully accredited", href: "#teachers" },
    { label: "Free 3-day Sound Healing", note: "After every YTT", href: "#trainings" },
    { label: "All inclusive", note: "In Ubud’s jungle", href: "#stay" },
  ],
};

// Prices: [full, 10% early bird] in EUR
export const COURSES = [
  {
    id: "200h", tab: "200H YTT", name: "200-hour Yoga Teacher Training",
    meta: "24 days and 23 nights, all inclusive",
    overview: "The most authentic and comprehensive foundation in traditional Yoga, while preparing you to confidently teach modern Yoga classes anywhere in the world. A no-nonsense program about holistic academic studies, deep practice and genuine self-transformation.",
    highlights: [
      ["Sound Healing", "Free 3-day Sound Healing course straight after your YTT"],
      ["Balinese rituals", "Balinese water purification ritual & traditonal fire ceremony"],
      ["Yoga Alliance", "Fully accredited by both Yoga Alliance (US) & YAI (India)"],
      ["Daily meditation", "1h theory and 30min practice daily"],
      ["All inclusive", "Small group in total immersion in our eco-village"],
    ],
    hours: [["Asana and Asana Lab", "65h"], ["Meditation and Meditation Lab", "27h"], ["Pranayama, shuddi kriyas, mantra", "19h"], ["Foundation of Yoga", "10h"], ["Anatomy & Physiology", "10h"], ["Patanjali Yoga Sutra", "9h"], ["Teaching methodology", "9h"], ["Hatha Yoga texts", "8h"], ["Prana & Kundalini", "6h"], ["Presentations, exams, revision, self-study", "35h"]],
    price: { from: 1900, early: 1710, note: "Course only, without food. All-inclusive rooms from €2,550." },
    img: "t200-main", inset: "t200-inset", book: "200H",
  },
  {
    id: "300h", tab: "300H YTT", name: "Advanced 300-hour Yoga Teacher Training",
    meta: "31 days and 30 nights, after a 200-hour YTT",
    overview: "Designed for yogis who have already completed a 200-hour YTT and are ready to deepen their knowledge and elevate their practice and their teaching. Accredited by Yoga Alliance.",
    highlights: [
      ["Sound Healing", "Free 3-day Sound Healing course straight after your YTT"],
      ["Intro to Ayurveda", "8 Expert-led module to discover the sister system of Yoga"],
      ["Yoga Nidra course", "Learn to teach Yoga Nidra with a 1 week course in your YTT"],
      ["Daily meditation", "1h theory and 1h practice daily"],
      ["All inclusive", "Small group in total immersion in our eco-village"],
    ],
    hours: [["Asana", "50h"], ["Pranayama, Shuddhi Kriya, Mantra", "33h"], ["Asana Lab", "25h"], ["Meditation", "25h"], ["Meditation Lab", "20h"], ["Foundation of Yoga", "17h"], ["Hatha Yoga Texts", "15h"], ["Pantajali Yoga Sutras", "14h"], ["Anatomy & Physiology", "10h"], ["Teaching Methodology", "8h"], ["Introduction to Ayuverda", "8h"]],
    price: { from: 2500, early: 2250, note: "Course only, without food. All-inclusive rooms from €3,100." },
    img: "t300-main", inset: "t300-inset", book: "300H",
  },
  {
    id: "100h", tab: "100H YTT", name: "100-hour Yoga & Meditation Teacher Training",
    meta: "14 days and 13 nights of traditional Hatha Yoga",
    overview: "A harmonious balance of theory, practice and tutorials. While this course doesn’t certify you as a professional Yoga teacher (you’ll need a 200-hour YTT for that), it serves as the perfect foundation to explore authentic Yoga and deepen your personal practice.",
    highlights: [
      ["Beyond the poses", "A clear understanding of what Yoga truly is"],
      ["Course option", "Course + Food + 2 Sunday's Excursions"],
      ["Celebration", "A celebratory dinner on your last day (Friday)"],
      ["Toward certification", "A foundation for a full 200-hour training"],
    ],
    hours: [["Asana", "22h"], ["Asana Lab", "12h"], ["Pranayama, Shuddhi Kriya, Mantra", "12h"], ["Hatha Yoga texts", "9h"], ["Prana & Kundalini", "9h"], ["Meditation Lab", "9h"], ["Pantajali Yoga Sutras", "8h"], ["Anatomy & Physiology", "6h"], ["Yoga philosophy", "5h"], ["Meditation", "5h"]],
    price: null, priceText: "2027 dates and price on request",
    img: "t100-main", inset: "t100-inset", book: "100H",
  },
  {
    id: "sound", tab: "Sound Healing", name: "3-day Sound Healing Course",
    meta: "3 days, free after every SKY YTT",
    overview: "The art of Tibetan singing bowls, combining ancient vibrational wisdom with hands-on practice, in a dedicated sound dome with remarkable acoustics. You receive a course manual and a SKY Sound Healing Certificate. The course focuses exclusively on Tibetan singing bowls.",
    highlights: [
      ["Module 1", "Introduction"],
      ["Module 2", "How to Play The Bowls"],
      ["Module 3", "Group Sound Bath"],
      ["Module 4", "One-to-One Sound Healing"],
      ["Module 5", "Prepare and Teach Your Session"],
    ],
    hours: null,
    hoursNote: "All course have a 3-days sound healing course starting the day after every YTT. You can stay for these extra days free of charge as SKY YTT students.",
    price: { from: 300, early: null, note: "Day student, without food. With a room from €400." },
    img: "tsound-main", inset: "tsound-inset", book: "Sound Healing",
  },
  {
    id: "5day", tab: "5-Day Course", name: "5-Day Yoga and Meditation Course",
    meta: "Monday 6:30 am – Friday 7 pm, no accommodation",
    overview: "An immersive introduction to authentic Hatha Yoga, combining theory, cleansing practices, pranayama, mantra and meditation in an intimate jungle eco-village setting. Groups are intentionally small (5–15 participants).",
    highlights: [
      ["Asana", "Ten one-hour asana (posture) classes"],
      ["Meditation", "Over seven hours of dedicated practice and tutorial time"],
      ["Cleansing", "Jala Neti and Kapalbhati shuddhi kriyas"],
      ["Mantra", "Om, So Ham and the Bija mantras"],
    ],
    hours: [["Asana Lab", "6h"], ["Pranayama, Shuddhi Kriya, Mantra", "5h"], ["Yoga philosophy", "4h"], ["Hatha Yoga texts", "4h"], ["Prana & Kundalini", "4h"], ["Pantajali Yoga Sutras", "4h"], ["Meditation Lab", "4h"], ["Meditation", "3h"]],
    price: null, priceText: "Dates and price on request",
    img: "t5day-main", inset: "t5day-inset", book: "5-Day Course",
  },
  {
    id: "daily", tab: "Daily Classes", name: "Daily Yoga & Meditation Classes",
    meta: "Drop in at our shala in Pejeng (Ubud)",
    overview: "The first Yoga studio with daily classes in Pejeng. No need to book anything: come in minimum 5mins before the start time and simply take a mat in the shala. Pay on-site in our restaurant, in cash or by bank transfer. Mats provided.",
    week: [["Monday", ["Hatha Yoga", "Focused Meditation"]], ["Tuesday", ["Pranayama & Meditation"]], ["Wednesday", ["Vinyasa Flow", "Pranayama", "Sound Healing"]], ["Thursday", ["Hatha Flow", "Hatha Yoga + 15 mins Sound Healing"]], ["Friday", ["Ancient Balinese Yoga", "Swara Shadanam Meditation"]]],
    prices: [["Drop in 1h class", "150,000 IDR"], ["Drop in 1.5h class", "200,000 IDR"], ["Sound healing & kirtan", "200,000 IDR"], ["Unlimited per week", "400,000 IDR"], ["Unlimited per month", "1,500,000 IDR"]],
    discount: "20% off all classes and memberships for KITAS holders, Indonesian citizens and Green Lion local international schools",
    pdf: "/docs/sky-drop-in-timetable-28-oct-19-dec.pdf",
    img: "tdaily-main", inset: "tdaily-inset", book: null,
  },
];

// A day at SKY. Times in minutes from midnight (start) for positioning on the sun arc.
export const DAY = {
  "200H": [
    { t: 360, time: "06.00 am", end: "06.15 am", name: "Detox tea", line: "A detox ginger tea to awaken your energy.", img: "day-tea" },
    { t: 375, time: "06.15 am", end: "07.15 am", name: "Asana", img: "day-asana" },
    { t: 435, time: "07.15 am", end: "08.15 am", name: "Shuddi Kriyas, Pranayama, Mantra", img: "day-kriya" },
    { t: 495, time: "08.15 am", end: "09.15 am", name: "Breakfast", line: "A one-hour break.", img: "day-meal" },
    { t: 555, time: "09.15 am", end: "10.15 am", name: "Foundation of Yoga, Patanjali Yoga Sutras", img: "day-sutras" },
    { t: 615, time: "10.15 am", end: "10.45 am", name: "Group discussion", img: "day-discussion" },
    { t: 660, time: "11.00 am", end: "12.30 pm", name: "Asana Lab", img: "day-lab" },
    { t: 750, time: "12.30 pm", end: "02.30 pm", name: "Lunch", line: "A two-hour break.", img: "day-meal" },
    { t: 870, time: "02.30 pm", end: "03.30 pm", name: "Hatha Yoga Texts, Prana & Kundalini", img: "day-texts" },
    { t: 930, time: "03.30 pm", end: "05.00 pm", name: "Meditation Lab", img: "day-meditation" },
    { t: 1020, time: "05.00 pm", end: "06.45 pm", name: "Asana", img: "day-evening" },
    { t: 1140, time: "07.00 pm", end: "08.00 pm", name: "Dinner", line: "Freshly prepared vegetarian meals, vegan on request.", img: "day-dinner" },
  ],
  "300H": [
    { t: 360, time: "06.00 am", end: "06.15 am", name: "Detox tea", line: "A detox ginger tea to awaken your energy.", img: "day-tea" },
    { t: 375, time: "06.15 am", end: "07.15 am", name: "Asana", img: "day-asana" },
    { t: 435, time: "07.15 am", end: "08.15 am", name: "Shuddi Kriyas, Pranayama, Mantra", img: "day-kriya" },
    { t: 495, time: "08.15 am", end: "09.15 am", name: "Breakfast", line: "A one-hour break.", img: "day-meal" },
    { t: 555, time: "09.15 am", end: "10.15 am", name: "Foundation of Yoga, Patanjali Yoga Sutras", img: "day-sutras" },
    { t: 615, time: "10.15 am", end: "10.45 am", name: "Group discussion", img: "day-discussion" },
    { t: 660, time: "11.00 am", end: "12.30 pm", name: "Asana Lab", img: "day-lab" },
    { t: 750, time: "12.30 pm", end: "02.30 pm", name: "Lunch", line: "A two-hour break.", img: "day-meal" },
    { t: 870, time: "02.30 pm", end: "03.30 pm", name: "Hatha Yoga Texts, Ayurveda", img: "day-texts" },
    { t: 930, time: "03.30 pm", end: "05.00 pm", name: "Meditation Lab", img: "day-meditation" },
    { t: 1020, time: "05.00 pm", end: "06.30 pm", name: "Asana", img: "day-evening" },
    { t: 1110, time: "06.30 pm", end: "07.00 pm", name: "Self-Meditation", img: "day-self" },
    { t: 1140, time: "07.00 pm", end: "08.00 pm", name: "Dinner", line: "Freshly prepared vegetarian meals, vegan on request.", img: "day-dinner" },
  ],
  saturday: {
    "200H": "Saturday is all about anatomy and teaching methodology (04.30 pm finish).",
    "300H": "Saturday is all about anatomy and teaching & business (04.30 pm finish).",
  },
  inclusions: ["Accommodation (24 days or 27 days with sound healing)", "Course with Yoga Alliance diploma", "200+ pages comprehensive manual", "Vegetarian meals", "Weekly sound baths", "Free 3 days sound healing course", "Welcome ‘goody’ bag with ceramic Neti pot", "Unlimited fast wifi", "2 Sunday excursions", "Balinese water purification ritual", "Balinese traditional fire ceremony"],
};

export const ROOMS = [
  { id: "suite", name: "The Suite", villa: "Mela Villa", type: "Private, closed walls", bath: "Attached private bathroom", img: "room-suite",
    points: ["Super King bed (2m x 2m) and a living room with sofa", "You share this huge villa, including pool, open living room and kitchen, with 1 other person only", "Designed for people who crave for exclusivity and comfort!"],
    videos: [["Watch room video", "suite"]], price: { "200H": [4400, 3960], "300H": [5200, 4680], "Sound Healing": [650] } },
  { id: "luxury", name: "Luxury Room", villa: "SKY Villa and House of Harmony", type: "Private, closed walls", bath: "Attached private bathroom", img: "room-luxury",
    points: ["Working space with desk and relaxing space with lounge chair", "Designed for couples or someone who likes comfort, privacy and extra large bed!", "Option to upgrade (€200) to our only room with XXL bathroom with luxury bathtub"],
    videos: [["Watch room video", "luxury"], ["Bathtub upgrade", "luxury-bathtub"]], price: { "200H": [3900, 3510], "300H": [4700, 4230], "Sound Healing": [580] } },
  { id: "openbamboo", name: "Open Bamboo", villa: "SKY Villa", type: "Private, open air", bath: "Detached bathroom shared with 1 other person only", img: "room-openbamboo",
    points: ["Private room in an open ceiling bamboo shala with jungle or eco-village views", "Best compromise for great value room without having to share", "€200 upgrade available for our only 1 double bedroom with larger bed"],
    videos: [["Jungle view video", "openbamboo-jungle"], ["Village view video", "openbamboo-village"]], price: { "200H": [3000, 2700], "300H": [3600, 3240], "Sound Healing": [430] } },
  { id: "treehouse", name: "Treehouse", villa: "House of Harmony", type: "Private, open air", bath: "Detached shared bathroom, just down the stairs", img: "room-treehouse",
    points: ["Queen bed, bedside cabinet for clothing and bedside table", "Designed for those who want a unique jungle immersion, on top of a treehouse!"],
    videos: [["Watch room video", "treehouse"]], price: { "200H": [2550, 2295], "300H": [3500, 3150], "Sound Healing": [420] } },
  { id: "deluxe", name: "Deluxe Room", villa: "House of Harmony", type: "Shared, closed walls", bath: "Attached shared bathroom with 2 sinks", img: "room-deluxe",
    points: ["2 Queen beds separated by a divider and curtains for extra privacy", "2 wardrobes with coat rail", "Designed for people who like their confort but are also mindful of the budget"],
    videos: [["Watch room video", "deluxe"]], price: { "200H": [2900, 2610], "300H": [4000, 3600], "Sound Healing": [470] } },
  { id: "shared", name: "Shared Bamboo", villa: "House of Harmony", type: "Shared, open air", bath: "Detached shared bathroom", img: "room-shared",
    points: ["2 Queen beds separated by curtains for extra privacy", "Shared wardrobe but private bedside cabinet", "Designed for people who want to enjoy the balinese bamboo-hut life"],
    videos: [["Watch room video", "shared"]], price: { "200H": [2550, 2295], "300H": [3100, 2790], "Sound Healing": [400] } },
];

export const NO_ROOM = { "200H": [[2400, 2160], [1900, 1710]], "300H": [[3000, 2700], [2500, 2250]], "Sound Healing": [[340], [300]] };

export const VILLAS = [
  { name: "House of Harmony", rooms: "Luxury (bathtub), Deluxe, Shared Bamboo, Treehouse", img: "villa-harmony", video: "villa-harmony" },
  { name: "SKY Villa", rooms: "Luxury, Open Bamboo", img: "villa-sky", video: "villa-sky" },
  { name: "Mela Villa", rooms: "The Suite", img: "villa-mela", video: "villa-mela" },
];

export const TEACHERS = [
  { id: "simon", name: "Simon", role: "Meditation for 200H & 300H YTT, and the Sound Healing Course", img: "teacher-simon",
    bio: "After 20 years living between England, India and Australia, Simon shifted from his French national championship gymnast background to traditional Yoga. He holds a Bachelor of Psychology (high distinction) and a Post Graduate Diploma in Yoga Education from Kaivalyadhama College. Ninth generation of a family of traditional bone-setting healers, he completed Levels I, II and III of Tibetan Singing Bowl Therapy in Rishikesh.",
    more: "He has taught Yoga classes and workshops daily for eight years in London and Sydney, sometimes to more than 150 students a week. Passionate about sharing authentic and traditional yogic knowledge, he founded SKY to inspire students worldwide to understand what Yoga really means." },
  { id: "dipali", name: "Dipali", role: "Pranayama and Philosophy for 200H & 300H YTT", img: "teacher-dipali",
    bio: "An Indian Yogic philosophy and pranayama teacher with over 10 years of work experience in the field of Yoga. She ranked first place in her Post-Graduate Diploma in Yoga Education and graduated from her Master degree in Yoga from Kavikulguru Kalidas Sanskrit University. She also completed elementary Sanskrit, a foundation in Vedanta philosophy and a 200h YTT from the Sivananda Vedanta center.",
    more: "Dipali was a Yoga lecturer at the prestigious Kaivalyadhama College in Lonavla, teaching both Bachelor of Yoga and Masters of Yoga programs. She teaches Foundation of Yoga, Patanjali and Hatha Yoga texts here at SKY alongside the daily early morning pranayama classes." },
  { id: "shailesh", name: "Shailesh", role: "Asana Lab & Teaching Methodology", img: "teacher-shailesh",
    bio: "Born and raised in Rishikesh, the ‘Yoga capital of the World’, with over eight years of teaching and personal practice. He holds a Bachelor’s degree in Yoga Sciences from Swami Rama Himalayan University and a post-graduate diploma in Yoga education from the 100 years old Kaivalyadham Yoga Institute, including a six-month Yoga therapy internship in the Himalayan Hospital in Dehradun.",
    more: "He then became a Lead Teacher at Yogpeeth, one of Rishikesh’s oldest and most renowned Yoga schools, a position he held for 3 years before moving to Bali. His teaching blends classical yogic wisdom with a modern, accessible approach focused on breath awareness, alignment, mindful movement and inner balance." },
  { id: "dharma", name: "Dharma", role: "Balinese Yoga", img: "teacher-dharma",
    bio: "A Balinese Yoga teacher who graduated from Gusti Bagus Sugriwa State Hindu University with a Bachelor’s degree in Yoga and Health. Having learned the Watukaru Traditional Yoga, an ancient Balinese practice of chanting, meditation and physical postures, his Ancient Balinese Yoga classes focus on the spiritual and traditional side of Yoga.",
    more: "He is an active member of the National Yoga Asana Competition Committee and trains young students for the SDN 17 Dauh Puri Yoga competition in Bali. His classes also work on the lymphatic system, body balance and core strength to promote overall health and healing." },
  { id: "made", name: "Made", role: "Hatha Yoga", img: "teacher-made",
    bio: "A Balinese Yoga Instructor and Healing Practitioner trained under Mr. Ida Rsi Putra at the Gandhi Puri Ashram. He holds certifications from Yogmantra School Bali (200-hour) and Sattva Yoga Academy in India (500-hour TTC), with specialised trainings in Kundalini Yoga and Sound Healing, and placed 3rd at the World Asian Yogasana Sports Championship.",
    more: "He received the Asian Diamond International Award (2022), served as President of BYSF Indonesia (2023), and was honoured as Brand Ambassador of the Year 2023 by the Universal Yoga Sports Federation." },
];

export const COMMUNITY = [
  ["Free Yoga for locals", "All our daily Yoga classes in Pejeng are completely free for Balinese residents."],
  ["Free Kids’ Yoga", "Every Saturday, a complimentary Kids’ Yoga class in Bahasa Indonesia."],
  ["YTT sponsorships", "Full YTT sponsorships for local Balinese students, free of charge."],
  ["Local employment", "An all-Indonesian office team and more than 15 local staff."],
];

export const VIDEOS = [
  { id: "SzcyJKY-ZEQ", title: "Inside Week 1 of Our 200hr Yoga Teacher Training", img: "v-week1" },
  { id: "iK2oe9nckIY", title: "Is Yoga Teacher Training Worth It? 15 Honest Student Reviews", img: "v-worth" },
  { id: "s-g3ufX8E3o", title: "30 days. 300 hours. A lifetime of growth", img: "v-300" },
  { id: "f0wgNLyUyCs", title: "Sound Healing Training Bali: From Curiosity to Calling", img: "v-sound" },
  { id: "H7g6yZorpI8", title: "Why Camille Chose This YTT: Student Story from France", img: "v-camille" },
  { id: "12i3NJia_f4", title: "From Student to Yoga Teacher! Monica’s YTT Graduation", img: "v-monica" },
  { id: "g4gzuQ8qf_Q", title: "Life at SKY", img: "v-life" },
];

// Google reviews (Trustindex widget on the source home page), English ones only.
export const REVIEWS = [
  { name: "Rachel Slidell", date: "May 2026", text: "Completed my 200hr YTT at sky and stayed for the sound healing and all of it was such an incredible experience!!! If you want great teachers, great food, and great atmosphere, while learning what yoga TRULY is, SKY is for you. Not a modernized approach to yoga, really learning and diving into the philosophy meditation and lifestyle of what yoga originally was meant to be." },
  { name: "Abi", date: "April 2026", text: "Did the 3 day sound healing course with Simon, and it was everything I hoped for! He is a genuine, professional teacher with teaching rooted in tradition and made for modern practices too. It’s rare to find a yoga space in Ubud that feels authentic and not gimmicky, and the eco village and everything here aligns with the yogic values which I appreciated!" },
  { name: "Charlotte", date: "May 2026", text: "Finished the 200h YTT and would definitely do it again! Small group, amazing venue and food! If you want to learn about the theory, philosophy and meet like minded people, sky is the right place" },
  { name: "Carmen Moreno Salcedo", date: "May 2026", text: "This sound healing course was so much more than just learning techniques — it felt like a deep journey of connection, healing and self-discovery. The space itself is incredibly peaceful and grounding. The teachers were amazing: so knowledgeable, patient and genuine." },
  { name: "Best Life By Candy", date: "April 2026", text: "Lovely people, beautiful, peaceful villas, yummy restaurant. Took the sound healing course with Simon… one morning, at 6:30am yoga… the yoga shala, the jungle backdrop behind him, the birds and sounds and beauty of Bali… it was all too much, and brought me to tears! Unexpected magical moment." },
  { name: "Yun Lin", date: "May 2026", text: "best yoga school in Bali !" },
  { name: "Piseto Janai", date: "April 2026", text: "Great time doing both yoga and meditation there. Will return" },
];

export const INTAKES = [
  { id: "200-jan", course: "200H", dates: "Jan 17 – Feb 9, 2027", status: "Almost sold out" },
  { id: "200-feb", course: "200H", dates: "Feb 14 – Mar 9, 2027", status: "Almost sold out" },
  { id: "200-mar", course: "200H", dates: "Mar 14 – Apr 6, 2027", status: "Available" },
  { id: "200-apr", course: "200H", dates: "Apr 18 – May 11, 2027", status: "Available" },
  { id: "300-may", course: "300H", dates: "May 16 – Jun 15, 2027", status: "Available" },
  { id: "200-jul", course: "200H", dates: "Jul 25 – Aug 17, 2027", status: "Available" },
  { id: "200-aug", course: "200H", dates: "Aug 22 – Sep 14, 2027", status: "Available" },
  { id: "200-sep", course: "200H", dates: "Sep 19 – Oct 12, 2027", status: "Available" },
  { id: "200-oct", course: "200H", dates: "Oct 24 – Nov 16, 2027", status: "Available" },
  { id: "300-nov", course: "300H", dates: "Nov 21 – Dec 20, 2027", status: "Available" },
];

export const FAQ = [
  ["Is Bali a good place to do a Yoga Teacher Training?", "Yes. Ubud, Bali is one of the world’s most sought-after destinations for YTTs because of its nature-rich environment, spiritual culture, experienced teachers, and peaceful atmosphere. SKY offers an immersive eco-village setting ideal for deep study and self-inquiry."],
  ["Are SKY’s Yoga Teacher Trainings internationally recognised?", "Yes. SKY is certified with Yoga Alliance US and Yoga Alliance International, and all graduates receive a globally recognised certificate that allows them to teach worldwide."],
  ["Do SKY’s YTTs include accommodation and meals?", "Yes. Our all-inclusive packages include accommodation, plant-based meals (with vegan options available), course materials, certification, excursions, and access to all eco-village facilities. Course-only and food-only options are also available."],
  ["How far is the SKY campus from Ubud and the airport?", "SKY is located in Pejeng, Ubud — about 20 minutes from Central Ubud and 1.5 hours from Denpasar Airport. Airport pickup can be arranged upon request."],
  ["Can I bring a guest?", "We do accept couples for €100 extra per room and we do accept couple in The Suite only if 1 person is not taking the course."],
  ["When do I need to pay the course's full balance?", "The full course’s balance, due 1 month before the course start, is non-refundable but if you are not able to attend the dates you originally booked, the full payment can be transferred to any other course in the future up to 1 month before the course start date."],
  ["Can I get my money back if I cancel my booking?", "The deposit is non-refundable but if you are not able to attend the dates you originally booked, the deposit can be transferred to any other course in the future up to 1 month before the course start date. If you need to cancel the course within 1 month of arrival, the full payment can be transferred for any course in the future but a €200 re-booking will be added."],
];

export const PRIVACY = [
  ["", "We value your privacy and are committed to protecting your personal information. This Privacy Policy outlines how we collect, use, and safeguard your data when you visit our website."],
  ["Information We Collect", "We may collect personal information that you voluntarily provide when you book a yoga or meditation session, class, or workshop, or contact us via forms, email, or customer service channels. This may include your name, email address, phone number, billing information, and any personal messages or health/fitness details you choose to share with us regarding your practice."],
  ["How We Use Your Information", "To provide, maintain, and personalize our yoga and meditation services; process bookings and payments; send administrative emails, updates and class schedules (you can opt out at any time); improve our website; and protect against fraud."],
  ["Third-Party Services", "We do not sell, trade, or rent your personal identification information to others. We may share limited information with trusted third-party service providers who assist us in operating our website, conducting our business, or serving our clients, provided those parties agree to keep this information confidential."],
  ["Data Security", "We implement reasonable technical and organizational security measures to protect your personal information. However, no method of transmission over the internet or electronic storage is 100% secure."],
  ["Your Rights", "Depending on your location, you may have the right to access, update, or request deletion of your personal information, opt out of promotional communications, and restrict or object to how we process your data."],
  ["Contact Us", "If you have any questions about this Privacy Policy, please email hello@skyyogaandmeditation.com."],
];
