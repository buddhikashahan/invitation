/* =====================================================================
   WEDDING DETAILS — edit everything about your day here.
   Every text has an English (en) and Sinhala (si) version.
   ===================================================================== */
window.WEDDING = {
  couple: {
    groom: { en: "Buddhika", si: "බුද්ධික" },
    bride: { en: "Udula", si: "උදුලා" },
    initials: "B&U",
    hashtag: "#BuddhikaUdula2027",
  },

  // Parents — shown on the couple cards.
  parents: {
    groom: {
      en: ["Mr. Jayarathne", "& Mrs. Thilakalatha"],
      si: ["ජයරත්න මහතා", "සහ තිලකලතා මහත්මිය"],
    },
    bride: {
      en: ["Mr. Ranjith kumara", "& Mrs. Susila Nandani"],
      si: ["රංජිත් කුමාර මහතා", "සහ සුසිලා නන්දනී මහත්මිය"],
    },
  },

  // Date & times (Sri Lanka time, 24h "HH:MM").
  date: "2027-07-20",
  startTime: "09:30",
  endTime: "16:30",
  poruwaTime: "11:00", // the auspicious time — the countdown counts down to this moment
  timezoneOffset: "+05:30",

  // The wedding is at the bride's family home.
  venue: {
    name: { en: "Udula's Home", si: "උදුලාගේ නිවස" },
    address: { en: "No. 69, Nindagampelessa, Embilipitiya.", si: "අංක 69, නින්දගම්පෑලැස්ස, ඇඹිලිපිටිය." }, // ← put the full home address here
    text: {
      en: "Our wedding will be celebrated at the bride's family home — an intimate, traditional day surrounded by the people we love most.",
      si: "අපගේ මංගල උත්සවය මනාලියගේ නිවසේදී පැවැත්වේ — අප වඩාත් ආදරය කරන සැමත් සමඟ ගෙවෙන සාම්ප්‍රදායික, සමීප දිනයක්.",
    },
    // Paste a Google Maps share link (Maps → Share → Copy link). Empty = button hidden.
    mapsUrl: "",
    // Address or "lat,lng" for the embedded map, e.g. "7.2906,80.6337". Empty = map hidden.
    mapQuery: "",
    // Optional photo of the house; empty shows an "Ayubowan" welcome card instead.
    photo: "",
  },

  rsvpDeadline: { en: "20th June 2027", si: "2027 ජුනි 20" },

  // Where RSVPs & wishes go:
  // 1) Paste your Google Apps Script web-app URL here (see google-apps-script.gs), OR
  // 2) leave it empty and replies open WhatsApp to the number below.
  submitEndpoint: "",
  whatsappNumber: "94766866297", // e.g. "94771234567" (country code, no + or spaces). Empty = guest picks a contact.

  // Order of the day — a traditional Sri Lankan wedding.
  schedule: [
    {
      time: "09:30", icon: "users",
      en: "Welcome of Guests", si: "අමුත්තන් පිළිගැනීම",
      desc: { en: "Tea and traditional sweets as you arrive.", si: "පැමිණෙන ඔබට තේ පැන් සහ සාම්ප්‍රදායික රසකැවිලි." },
    },
    {
      time: "10:15", icon: "drum",
      en: "Arrival of the Groom", si: "මනාලයාගේ පැමිණීම",
      desc: { en: "The groom's party is welcomed with Magul Bera drums.", si: "මංගල බෙර හඬ මැද මනාල පාර්ශ්වය පිළිගැනීම." },
    },
    {
      time: "11:00", icon: "lotus", highlight: true,
      en: "Poruwa Ceremony", si: "පෝරුවේ චාරිත්‍රය",
      desc: { en: "At the auspicious time, with Jayamangala Gatha and the tying of the little fingers.", si: "සුබ නැකතට, ජයමංගල ගාථා හඬ මැද සුළැඟිලි බැඳීමේ චාරිත්‍රය." },
    },
    {
      time: "12:30", icon: "utensils",
      en: "Kiribath & Wedding Lunch", si: "කිරිබත් සහ දිවා භෝජනය",
      desc: { en: "Sharing milk rice and a traditional feast together.", si: "කිරිබත් සහ සාම්ප්‍රදායික භෝජන සංග්‍රහය." },
    },
    {
      time: "14:30", icon: "cake",
      en: "Cake & Celebrations", si: "කේක් කැපීම සහ සැමරුම්",
      desc: { en: "Toasts, laughter and photos with family and friends.", si: "පවුලේ අය සහ මිතුරන් සමඟ සතුට බෙදාගැනීම." },
    },
    {
      time: "16:30", icon: "car",
      en: "Going Away", si: "ගමන් යාම",
      desc: { en: "Bidding farewell as the newlyweds leave for their new home.", si: "නව යුවළ නව නිවසට පිටත්ව යාම." },
    },
  ],

  // Our story. Drop photos into media/story/ with these names — until then a
  // decorative placeholder is shown.
  story: [
    {
      photo: "media/story/1.jpg", icon: "bag",
      title: { en: "Where It All Began", si: "සියල්ල ඇරඹුණු තැන" },
      text: {
        en: "A chance meeting at CIB Shopping Centre — one small conversation that quietly changed both our lives.",
        si: "CIB සාප්පු සංකීර්ණයේදී අහම්බෙන් සිදුවූ හමුවීමක්. ඒ කුඩා කතාබහ නිහඬවම අප දෙදෙනාගේ ජීවිත වෙනස් කළා.",
      },
    },
    {
      photo: "media/story/2.jpg", icon: "heart",
      title: { en: "Falling in Love", si: "හමුවීම ආදරයක් වුණු හැටි" },
      text: {
        en: "Conversations turned into long calls, little moments turned into memories, and friendship blossomed into love.",
        si: "කතාබහ දිගු දුරකථන ඇමතුම් බවට පත් වුණා. පුංචි මොහොතවල් මතක බවට පත් වුණා. පුංචි හමුවීමක්, ආදරයක් බවට හැරවුණා.",
      },
    },
    {
      photo: "media/story/3.jpg", icon: "ring", date: "2026-11-05",
      title: { en: "The Engagement", si: "විවාහ ගිවිසගැනීම" },
      text: {
        en: "With the blessings of our families, we promised each other forever.",
        si: "දෙපාර්ශ්වයේ පවුල්වල ආශිර්වාදය මැද, අපි එකිනෙකාට සදාකාලික පොරොන්දුවක් දුන්නා.",
      },
    },
    {
      photo: "media/couple-illustration.webp", icon: "lotus", date: "2027-05-20",
      title: { en: "Our Wedding Day", si: "අපගේ මංගල දිනය" },
      text: {
        en: "And now, on the Poruwa, we begin our new life together — with you by our side.",
        si: "දැන්, ඔබ අප අසල සිටිද්දී, පෝරුව මත අපගේ නව ජීවිතය එකට ඇරඹේ.",
      },
    },
  ],

  // Photo gallery. Put photos in media/gallery/ named 1.jpg, 2.jpg … (or edit this list).
  // Missing photos show as soft floral tiles. Captions are optional.
  gallery: [
    { src: "media/gallery/1.jpg" },
    { src: "media/gallery/2.jpg" },
    { src: "media/gallery/3.jpg" },
    { src: "media/gallery/4.jpg" },
    { src: "media/gallery/5.jpg" },
    { src: "media/gallery/6.jpg" },
    { src: "media/gallery/7.jpg" },
  ],

  media: {
    music: "media/music.mp3",
    introVideo: "media/intro.mp4",
    archBackground: "media/arch-bg.webp",
    illustration: "media/couple-illustration.webp",
    orchid: "media/orchid.webp",
    orchidCorner: "media/orchid-corner.webp",
  },
};
