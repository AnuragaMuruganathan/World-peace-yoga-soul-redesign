// Course page content for the Bali teacher trainings.
// Source: worldpeaceyogaschool.com/<slug>.php (extracted and condensed).

export type CoursePage = {
  slug: string;
  title: string;
  style: "Multi-Style" | "Kundalini";
  hours: 100 | 200 | 300 | 500;
  duration: string;
  level: string;
  certification: string;
  tagline: string;
  heroImage: string;
  overviewImage: string;
  /** Intrinsic size of overviewImage, so it is never displayed wider than its source. */
  overviewSize: [number, number];
  overview: string[];
  highlights: string[];
  dates: CourseDate[];
  fee: CourseFee;
  curriculum: { title: string; points: string[] }[];
  schedule: { time: string; activity: string }[];
  includes: string[];
  eligibility: string[];
  faqs: { q: string; a: string }[];
};

export type CourseDate = {
  /** Display start, shortened when it shares month/year with `end` ("1" + "20 Nov 2026"). */
  start: string;
  end: string;
  /** ISO dates for <time> and structured data. */
  startDate: string;
  endDate: string;
  shared?: string;
  private?: string;
  sharedUsd?: number;
  privateUsd?: number;
  seats?: string;
};

export type RoomOption = { label: string; price: number; regular?: number };

export type CourseFee = {
  /** Formatted 2-sharing price, e.g. "$1,699". */
  shared?: string;
  /** Formatted private-room price. */
  private?: string;
  sharedUsd?: number;
  privateUsd?: number;
  /** Every room type (shared first, private last) with its current and regular price. */
  rooms: RoomOption[];
  venuesNote?: string;
  note?: string;
};

const usdFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
/** Formats a whole-dollar price: 1699 -> "$1,699". */
export const usd = (n: number) => usdFormat.format(n);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const iso = (d: string) => {
  const [day, mon, year] = d.split(" ");
  return `${year}-${String(MONTHS.indexOf(mon) + 1).padStart(2, "0")}-${day.padStart(2, "0")}`;
};

/** One batch. Dates are given in full ("1 Nov 2026"); the display start drops the repeated month/year. */
const batch = (start: string, end: string, shared?: number, priv?: number, seats?: string): CourseDate => {
  const [sd, sm, sy] = start.split(" ");
  const [, em, ey] = end.split(" ");
  return {
    start: sy !== ey ? start : sm !== em ? `${sd} ${sm}` : sd,
    end,
    startDate: iso(start),
    endDate: iso(end),
    shared: shared ? usd(shared) : undefined,
    private: priv ? usd(priv) : undefined,
    sharedUsd: shared,
    privateUsd: priv,
    seats,
  };
};

type Price = [current: number, regular?: number];

/** Room ladder: private, 2-, 4- and 6-sharing. The 2-sharing price is the headline "shared" fee. */
const fee = (
  rooms: { private: Price; two: Price; four?: Price; six?: Price },
  extra: { venuesNote?: string; note?: string; sixWomenOnly?: boolean } = {},
): CourseFee => {
  const list: RoomOption[] = [{ label: "2-sharing room", price: rooms.two[0], regular: rooms.two[1] }];
  if (rooms.four) list.push({ label: "4-sharing room", price: rooms.four[0], regular: rooms.four[1] });
  if (rooms.six) list.push({ label: extra.sixWomenOnly ? "6-sharing room (women only)" : "6-sharing room", price: rooms.six[0], regular: rooms.six[1] });
  list.push({ label: "Private room", price: rooms.private[0], regular: rooms.private[1] });
  return {
    shared: usd(rooms.two[0]),
    private: usd(rooms.private[0]),
    sharedUsd: rooms.two[0],
    privateUsd: rooms.private[0],
    rooms: list,
    venuesNote: extra.venuesNote,
    note: extra.note,
  };
};

// Shared building blocks (identical across several pages)

const baseEligibility = [
  "Self-motivation and a commitment to the full schedule",
  "No meat, fish, eggs, black tea, coffee, alcohol, tobacco or drugs",
  "Nudity is strictly prohibited",
];

const standardIncludes = [
  "Air-conditioned accommodation",
  "Daily nutritious vegetarian meals",
  "Outdoor yoga classes",
  "Weekend excursions",
  "Yoga material",
  "Kirtan session",
  "Sacred fire ceremony",
  "Balinese culture experience",
  "Towels and bed sheets",
  "Pre-recorded preparatory course videos after booking",
];

const monthly = (
  months: string[],
  startDay: number,
  endDay: number,
  seats: number[],
  shared: number,
  priv: number,
) => months.map((m, i) => batch(`${startDay} ${m}`, `${endDay} ${m}`, shared, priv, `${seats[i]} seats left`));

const nov26toAug27 = [
  "Nov 2026",
  "Dec 2026",
  "Jan 2027",
  "Feb 2027",
  "Mar 2027",
  "Apr 2027",
  "May 2027",
  "Jun 2027",
  "Jul 2027",
  "Aug 2027",
];

export const coursePages: CoursePage[] = [
  // ───────────────────────── 100 HOUR MULTI-STYLE ─────────────────────────
  {
    slug: "100-hour-yoga-teacher-training-in-bali",
    title: "100 Hour Multi-Style Yoga TTC in Bali",
    style: "Multi-Style",
    hours: 100,
    duration: "10 Days",
    level: "Beginner",
    certification: "100-Hour Certificate · World Peace Yoga School",
    tagline: "Ten days of Hatha, Ashtanga and Vinyasa to ground your practice.",
    heroImage: "/images/100-hour-yoga-teacher-training-course-in-bali-indonesia.webp",
    overviewImage: "/images/100-hour-yoga-teacher-training-course-in-bali-indonesia-overview.webp",
    overviewSize: [900, 760],
    overview: [
      "A 10-day residential course in Ubud built on Hatha, Vinyasa and the Ashtanga Primary Series.",
      "Daily asana, pranayama, meditation, philosophy and anatomy lay the base for a safe, steady practice.",
      "Ideal for newcomers, or a first step towards the 200-hour training.",
    ],
    highlights: [
      "Hatha, Ashtanga and Vinyasa flow",
      "Free cooking class",
      "Free 100-hour online TTC",
      "Excursion included",
      "Small class sizes",
      "Sattvic meals from local ingredients",
    ],
    dates: monthly(nov26toAug27, 1, 10, [2, 4, 4, 4, 3, 5, 6, 6, 7, 5], 999, 1299),
    fee: fee({ private: [1299, 1699], two: [999, 1399] }),
    curriculum: [
      { title: "Hatha Yoga", points: ["Pavanmuktasana series 1–3", "Surya Namaskar", "Standing and kneeling series", "Forward and backward bends", "Inversions"] },
      { title: "Ashtanga Yoga", points: ["History and eight limbs", "Bandha and drishti", "Sun Salutation A & B", "Standing and seated series", "Finishing postures"] },
      { title: "Pranayama", points: ["Prana and the breath", "Nadi Shodhana", "Kapalbhati and Bhastrika", "Bhramari and Ujjayi", "Sheetali and Sheetkari"] },
      { title: "Meditation & Yoga Nidra", points: ["Foundations of meditation", "Trataka, Om and mantra meditation", "Breath awareness (Anapana)", "One day of silence", "Relaxation and visualisation Nidra"] },
      { title: "Mantra Chanting", points: ["Art and science of mantra", "Om chanting", "Gayatri mantra", "Guru and peace mantras"] },
      { title: "Yoga Philosophy", points: ["History and types of yoga", "Indian philosophy overview", "Patanjali’s Yoga Sutras", "Yamas and Niyamas", "Science of karma"] },
      { title: "Anatomy & Physiology", points: ["Body planes and movements", "Spine and skeletal system", "Muscular system", "Nadis, chakras and koshas"] },
      { title: "Cleansing, Mudra & Ayurveda", points: ["Jala Neti and Kapalbhati", "Dhauti practices", "Gyan and Vairagya mudras", "Doshas and your constitution"] },
      { title: "Alignment & Adjustment", points: ["Role of alignment", "Injury prevention", "Region-by-region alignment", "Safe hands-on adjustment", "Self-adjustment in postures"] },
    ],
    schedule: [
      { time: "05:30 AM", activity: "Self practice & self awareness" },
      { time: "06:15 AM", activity: "Pranayama & Shatkarma" },
      { time: "07:30 AM", activity: "Hatha Yoga" },
      { time: "09:00 AM", activity: "Breakfast" },
      { time: "10:45 AM", activity: "Yoga Anatomy" },
      { time: "12:00 PM", activity: "Alignment & Adjustment / Teaching Methodology" },
      { time: "01:15 PM", activity: "Lunch" },
      { time: "02:30 PM", activity: "Self study" },
      { time: "03:45 PM", activity: "Yoga Philosophy" },
      { time: "05:00 PM", activity: "Ashtanga Yoga" },
      { time: "07:00 PM", activity: "Dinner" },
      { time: "09:00 PM", activity: "Self reflection & meditation" },
    ],
    includes: [
      "Private or shared accommodation",
      "Three yogic meals a day",
      "Daily yoga classes",
      "Yoga mats and blocks",
      "Kirtan session",
      "Opening and graduation ceremony",
      "Local culture experience",
      "Clean towels and bed sheets",
      "Preparatory course videos",
    ],
    eligibility: [
      "Open to beginners and practitioners new to Ashtanga or Vinyasa",
      ...baseEligibility,
    ],
    faqs: [
      { q: "Will I be able to teach after this course?", a: "Not yet. The 100-hour course is a personal foundation; complete the 200-hour training to register with Yoga Alliance." },
      { q: "Is there an assessment?", a: "Yes, there are two exams at the end: one theory and one practical." },
      { q: "What should I wear in class?", a: "Anything comfortable. White clothing is needed for the opening and closing ceremonies." },
      { q: "Do you cater for vegans and allergies?", a: "Yes, vegan options are available. Please tell us about any allergies in advance." },
      { q: "Are raw-food meals available?", a: "We can’t prepare raw-food specialties, but vegetable and fruit salads are available." },
      { q: "What should I bring?", a: "A valid passport and visa, indoor slippers, any medication, sunscreen, a reusable bottle, plug adapters and mosquito repellent." },
    ],
  },

  // ───────────────────────── 100 HOUR KUNDALINI ─────────────────────────
  {
    slug: "100-hour-kundalini-yoga-teacher-training-in-bali",
    title: "100 Hour Kundalini Yoga TTC in Bali",
    style: "Kundalini",
    hours: 100,
    duration: "10 Days",
    level: "Beginner to Intermediate",
    certification: "100-Hour Certificate · World Peace Yoga School",
    tagline: "Awaken and balance your chakras through traditional Kundalini practice.",
    heroImage: "/images/100-hour-kundalini-yoga-teacher-training-course-in-bali-indonesia.webp",
    overviewImage: "/images/100-hour-kundalini-yoga-teacher-training-course-in-bali-indonesia-overview.webp",
    overviewSize: [1000, 621],
    overview: [
      "A 10-day immersion in Kundalini kriyas, pranayama, mantra, meditation and chakra work.",
      "Daily sadhana, sound healing and white-clothed group practice follow traditional Kundalini custom.",
      "A personal deep dive; teaching requires a further certificate such as the 200-hour.",
    ],
    highlights: [
      "Seven chakras activation practices",
      "Daily Kundalini sadhana",
      "Free cooking class",
      "Free 100-hour online Kundalini TTC",
      "Excursion included",
      "Sound healing and kirtan",
    ],
    dates: monthly(nov26toAug27, 1, 10, [2, 3, 4, 3, 3, 7, 5, 5, 5, 7], 999, 1299),
    fee: fee({ private: [1299, 1699], two: [999, 1399] }),
    curriculum: [
      { title: "Kundalini Asana & Joint Kriyas", points: ["Chakra-awakening postures", "Agnisar for Manipura", "Warm-up joint movements", "Hip, knee and spine mobility"] },
      { title: "Kriya Yoga for Awakening", points: ["Rules and preparation", "Chakra sadhana", "Practices for each chakra", "Ajna and Muladhara awakening"] },
      { title: "Kundalini Tantra Philosophy", points: ["Introduction to Kundalini", "Understanding the chakras", "Muladhara to Sahasrara", "Indian philosophy and history"] },
      { title: "Mantra & Chanting", points: ["Science of mantra", "Om and Kundalini", "Shiva and Durga mantras", "Heart-opening chants"] },
      { title: "Prana Kriya & Meditation", points: ["Prana and Pranayama basics", "Breath and energy", "Kundalini meditation foundations", "Concentration and visualisation"] },
      { title: "Hatha Yoga & Yoga Nidra", points: ["Pavanmuktasana series", "Surya Namaskar", "Basic relaxation", "Visualisation Yoga Nidra"] },
      { title: "Anatomy, Ayurveda & Mudra", points: ["Body structure and spine", "Fundamentals of Ayurveda", "Panchamahabhuta and doshas", "Gyan and Purna Gyan mudras"] },
      { title: "Cleansing, Alignment & Adjustment", points: ["Shatkarma preparation", "Jihwa Dhauti and Neti", "Alignment in the five koshas", "Injury prevention"] },
    ],
    schedule: [
      { time: "05:30 AM", activity: "Self practice & self awareness" },
      { time: "06:15 AM", activity: "Pranayama & Shatkarma" },
      { time: "07:30 AM", activity: "Hatha Yoga" },
      { time: "09:00 AM", activity: "Breakfast" },
      { time: "10:45 AM", activity: "Yoga Anatomy" },
      { time: "12:00 PM", activity: "Alignment & Adjustment / Teaching Methodology" },
      { time: "01:15 PM", activity: "Lunch" },
      { time: "02:30 PM", activity: "Self study" },
      { time: "03:45 PM", activity: "Yoga Philosophy" },
      { time: "05:00 PM", activity: "Kundalini Yoga" },
      { time: "07:00 PM", activity: "Dinner" },
      { time: "09:00 PM", activity: "Self reflection & meditation" },
    ],
    includes: [
      "Private or shared accommodation",
      "Three yogic meals a day",
      "Daily yoga classes",
      "Yoga mats and blocks",
      "Kirtan session",
      "Opening and graduation ceremony",
      "Local culture experience",
      "Clean towels and bed sheets",
      "Preparatory course videos",
    ],
    eligibility: [
      "Regular yoga practice and good physical and mental health",
      ...baseEligibility,
    ],
    faqs: [
      { q: "What is Kundalini Yoga?", a: "A spiritual practice using breathwork, postures, meditation and mantra to awaken latent energy and awareness." },
      { q: "Can I teach Kundalini Yoga after this course?", a: "Not on its own. You will need another yoga teaching certificate, such as the 200-hour." },
      { q: "Is accommodation included?", a: "Yes, the fee covers housing and meals in a shared or private room." },
      { q: "How big are the groups?", a: "Usually up to about 40 participants, so everyone gets time and support." },
      { q: "What if I miss a session?", a: "Tell the teachers in advance so a make-up session can be arranged." },
      { q: "What should I bring?", a: "Comfortable clothing, a yoga mat, a water bottle, a notebook and your personal supplies." },
    ],
  },

  // ───────────────────────── 200 HOUR MULTI-STYLE ─────────────────────────
  {
    slug: "200-hour-yoga-teacher-training-in-bali",
    title: "200 Hour Multi-Style Yoga TTC in Bali",
    style: "Multi-Style",
    hours: 200,
    duration: "20 Days",
    level: "Beginner & Intermediate",
    certification: "RYT 200 · Yoga Alliance USA",
    tagline: "Become a certified yoga teacher on the Island of the Gods.",
    heroImage: "/images/200-hour-yoga-ttc-apart-bali.webp",
    overviewImage: "/images/bali-multistyle-200-yttc-img-1.webp",
    overviewSize: [600, 696],
    overview: [
      "A 20-day residential Yoga Alliance course in Hatha, Ashtanga Vinyasa, pranayama, meditation and philosophy.",
      "Guided by Yogi Vishnu Panigrahi’s 25+ years of experience, it suits beginners and intermediate students alike.",
      "Graduates can register as RYT 200 and get free online course access for one year.",
    ],
    highlights: [
      "Yoga Alliance RYT 200 certification",
      "Free online access for one year",
      "Free cooking class",
      "Weekend excursions included",
      "Two Ubud venues to choose from",
      "Pool, three yoga shalas, rice fields",
    ],
    dates: [
      batch("1 Nov 2026", "20 Nov 2026", 1699, 2299, "2 seats left"),
      batch("11 Nov 2026", "30 Nov 2026", 1699, 2299, "2 seats left"),
      batch("1 Dec 2026", "20 Dec 2026", 1699, 2299, "3 seats left"),
      batch("11 Dec 2026", "30 Dec 2026", 1699, 2299, "2 seats left"),
      batch("1 Jan 2027", "20 Jan 2027", 1699, 2299, "3 seats left"),
      batch("11 Jan 2027", "30 Jan 2027", 1699, 2299, "2 seats left"),
      batch("1 Feb 2027", "20 Feb 2027", 1699, 2299, "4 seats left"),
      batch("11 Feb 2027", "28 Feb 2027", 1699, 2299, "3 seats left"),
      batch("1 Mar 2027", "20 Mar 2027", 1699, 2299, "3 seats left"),
      batch("11 Mar 2027", "30 Mar 2027", 1699, 2299, "3 seats left"),
      batch("1 Apr 2027", "20 Apr 2027", 1699, 2299, "4 seats left"),
      batch("11 Apr 2027", "30 Apr 2027", 1699, 2299, "4 seats left"),
      batch("1 May 2027", "20 May 2027", 1699, 2299, "4 seats left"),
      batch("11 May 2027", "30 May 2027", 1699, 2299, "5 seats left"),
      batch("1 Jun 2027", "20 Jun 2027", 1699, 2299, "4 seats left"),
      batch("11 Jun 2027", "30 Jun 2027", 1699, 2299, "4 seats left"),
      batch("1 Jul 2027", "20 Jul 2027", 1699, 2299, "5 seats left"),
      batch("11 Jul 2027", "30 Jul 2027", 1699, 2299, "4 seats left"),
    ],
    fee: fee(
      { private: [2299, 2699], two: [1699, 2099], four: [1399, 1799], six: [1299, 1699] },
      { venuesNote: "Batches starting on the 1st run at Bisma Sari; batches starting on the 11th run at Samadhi Yoga Ashram." },
    ),
    curriculum: [
      { title: "Hatha Yoga", points: ["Pavanmuktasana series", "Surya and Chandra Namaskar", "Standing and seated series", "Backbends and inversions", "Hatha mastery self-practice"] },
      { title: "Ashtanga Vinyasa", points: ["History and eight limbs", "Bandha and drishti", "Sun Salutation A & B", "Primary Series postures", "Mysore-style teaching practice"] },
      { title: "Pranayama & Meditation", points: ["Nadi Shodhana and Kapalbhati", "Bhastrika, Bhramari, Ujjayi", "Himalayan and Nada meditation", "Trataka and mantra meditation", "One day of silence"] },
      { title: "Mantra, Mudra & Bandha", points: ["Science of mantra and Om", "Gayatri and Guru mantras", "Key hand mudras", "Mula, Uddiyana and Jalandhara"] },
      { title: "Yoga Philosophy", points: ["History and paths of yoga", "Patanjali’s Yoga Sutras", "Eight limbs, Yamas and Niyamas", "Science of karma"] },
      { title: "Anatomy & Physiology", points: ["Skeletal and muscular systems", "Spine and joints", "Nadis and chakras", "Panchakosha"] },
      { title: "Yoga Nidra, Cleansing & Ayurveda", points: ["Relaxation and visualisation Nidra", "Shatkarma: Neti, Dhauti", "Ayurveda and the doshas", "Yoga therapy basics"] },
      { title: "Teaching Methodology", points: ["Sequencing classes", "Avoiding injuries", "Teaching all levels", "Alignment and adjustment", "Demonstration and observation"] },
      { title: "Evaluation & Certification", points: ["Attendance and conduct", "Practical asana test", "Written exam", "Performance during the course"] },
    ],
    schedule: [
      { time: "05:45 AM – 07:00 AM", activity: "Ashtanga Yoga" },
      { time: "07:00 AM – 07:30 AM", activity: "Ashtanga mastery (self practice)" },
      { time: "07:30 AM – 08:45 AM", activity: "Pranayama & Meditation" },
      { time: "08:45 AM – 09:15 AM", activity: "Fruits & tea" },
      { time: "09:30 AM – 10:45 AM", activity: "Anatomy & Alignment" },
      { time: "10:45 AM – 12:00 PM", activity: "Brunch" },
      { time: "12:00 PM – 01:00 PM", activity: "Self study" },
      { time: "01:00 PM – 02:15 PM", activity: "Teaching Methodology (Mon, Wed, Fri)" },
      { time: "02:30 PM – 03:45 PM", activity: "Yoga Philosophy" },
      { time: "04:00 PM – 05:15 PM", activity: "Hatha Yoga" },
      { time: "05:15 PM – 05:45 PM", activity: "Hatha mastery (self practice)" },
      { time: "05:45 PM – 06:30 PM", activity: "Yoga Sadhana (Mon–Wed)" },
      { time: "06:30 PM – 07:30 PM", activity: "Dinner" },
    ],
    includes: [
      "Air-conditioned accommodation",
      "Vegetarian and vegan meals",
      "Outdoor yoga classes",
      "Weekend excursions",
      "Yoga material, manuals and books",
      "Sacred fire ceremony",
      "Balinese culture experience",
      "Healthy cooking classes",
      "Sound healing or kirtan session",
      "Pre-recorded preparatory course videos",
    ],
    eligibility: [
      "Open to complete beginners and intermediate students",
      "Basic English required",
      "Preparatory course recommended before arrival",
      "Reduce meat and alcohol in the weeks before",
    ],
    faqs: [
      { q: "Can I teach anywhere after this course?", a: "Yes. You gain the foundation to teach and can register with Yoga Alliance at the RYT 200 level." },
      { q: "Do I need prior experience?", a: "No, complete beginners are welcome. We recommend doing the free preparatory course first." },
      { q: "Is the training physically demanding?", a: "Yes, it is intense, with physical challenges as well as mental and emotional release." },
      { q: "How long is the course?", a: "20 days at Bisma Sari, including check-in, ceremony and check-out. You also get the online 200-hour course free for one year." },
      { q: "What does RYT 200 mean?", a: "The school meets Yoga Alliance USA standards, so you can teach in studios, gyms and retreats worldwide." },
    ],
  },

  // ───────────────────────── 200 HOUR KUNDALINI ─────────────────────────
  {
    slug: "200-hour-kundalini-yoga-teacher-training-in-bali",
    title: "200 Hour Kundalini Yoga TTC in Bali",
    style: "Kundalini",
    hours: 200,
    duration: "20 Days",
    level: "Beginner to Intermediate",
    certification: "RYT 200 · Yoga Alliance USA",
    tagline: "Learn to teach Kundalini Yoga through chakra work and daily sadhana.",
    heroImage: "/images/200-hour-kundalini-yttc-in-bali-desc.webp",
    overviewImage: "/images/200-hour-kundalini-yttc-in-bali-overview.webp",
    overviewSize: [1000, 767],
    overview: [
      "A 20-day Yoga Alliance course in Kundalini kriyas, pranayama, mantra, meditation and the subtle body.",
      "Daily sadhana, sound healing and plenty of practice teaching build both your practice and your teaching.",
      "Graduates qualify as RYT 200 Kundalini Yoga teachers.",
    ],
    highlights: [
      "Yoga Alliance RYT 200 certification",
      "Chakra activation and Kundalini kriyas",
      "Daily sadhana and sound healing",
      "Free online preparatory course",
      "Sacred fire ceremony",
      "Accommodation and meals included",
    ],
    dates: monthly(
      ["Nov 2026", "Dec 2026", "Jan 2027", "Feb 2027", "Mar 2027", "Apr 2027", "May 2027", "Jun 2027", "Jul 2027"],
      1,
      20,
      [2, 2, 4, 4, 4, 5, 5, 6, 6],
      1799,
      2399,
    ),
    fee: fee({ private: [2399, 2799], two: [1799, 2199], four: [1499, 1899], six: [1299, 1699] }, { sixWomenOnly: true }),
    curriculum: [
      { title: "Kundalini Asana & Joint Kriyas", points: ["Chakra-awakening postures", "Agnisar Dhauti", "Joint warm-up sequences", "Spine and hip mobility"] },
      { title: "Kriya Yoga for Awakening", points: ["Rules and preparation", "Chakra sadhana", "Practices for each chakra", "Kundalini awakening safely"] },
      { title: "Mantra & Kundalini Tantra Philosophy", points: ["Science of mantra and Om", "Sound vibration", "Indian philosophy and history", "Chakras in tantra"] },
      { title: "Pranayama & Meditation", points: ["Breath retention with chakra awareness", "Chakra and Kundalini meditation", "Concentration techniques", "Mastery of the breath"] },
      { title: "Hatha Yoga & Yoga Nidra", points: ["Pavanmuktasana series", "Surya and Chandra Namaskar", "Chakra awareness Yoga Nidra", "Inner flame Yoga Nidra"] },
      { title: "Kundalini Anatomy & Ayurveda", points: ["Nadis and chakras", "Panchakosha", "Respiratory and nervous systems", "Tridosha"] },
      { title: "Mudra, Bandha & Cleansing", points: ["Tantra mudras", "Energy locks and knots", "Shatkarma practices", "Benefits and risks"] },
      { title: "Teaching, Alignment & Adjustment", points: ["Sequencing and injury prevention", "Teaching all levels", "Alignment in the koshas", "Hands-on adjustment"] },
      { title: "Evaluation & Certification", points: ["Attendance and behaviour", "Practical asana test", "Written exam"] },
    ],
    schedule: [
      { time: "05:45 AM – 07:15 AM", activity: "Kundalini Kriya" },
      { time: "07:30 AM – 08:45 AM", activity: "Pranayama & Meditation" },
      { time: "08:45 AM – 09:15 AM", activity: "Fruits & tea" },
      { time: "09:30 AM – 10:45 AM", activity: "Anatomy & Alignment" },
      { time: "10:45 AM – 12:00 PM", activity: "Brunch" },
      { time: "12:00 PM – 01:00 PM", activity: "Self study" },
      { time: "01:00 PM – 02:15 PM", activity: "Teaching Methodology" },
      { time: "02:30 PM – 03:45 PM", activity: "Philosophy" },
      { time: "04:00 PM – 05:15 PM", activity: "Hatha Yoga" },
      { time: "05:15 PM – 05:45 PM", activity: "Hatha mastery (self practice)" },
      { time: "05:45 PM – 06:30 PM", activity: "Yoga Sadhana / Kriya mantra practice" },
      { time: "06:30 PM – 07:30 PM", activity: "Dinner" },
    ],
    includes: standardIncludes,
    eligibility: [
      "Regular yoga practice and good physical and mental health",
      ...baseEligibility,
    ],
    faqs: [
      { q: "What is Kundalini Yoga?", a: "A spiritual practice combining movement, breathwork, meditation and chanting to awaken inner energy and consciousness." },
      { q: "Can I teach Kundalini Yoga after this course?", a: "Yes. You receive Yoga Alliance RYT 200 certification, which lets you teach Kundalini and other styles." },
      { q: "Is accommodation included?", a: "Yes, shared or private accommodation is included in the course fee." },
      { q: "How big are the groups?", a: "Typically up to around 40 participants, for personal attention and support." },
      { q: "What if I need to leave early?", a: "Fees are non-refundable. If you complete only half the course, you can finish it through our online course to get the certificate." },
      { q: "What should I bring?", a: "Comfortable yoga clothes, a yoga mat, a water bottle, a journal and personal items for your stay." },
    ],
  },

  // ───────────────────────── 300 HOUR MULTI-STYLE ─────────────────────────
  {
    slug: "300-hour-yoga-teacher-training-in-bali",
    title: "300 Hour Multi-Style Yoga TTC in Bali",
    style: "Multi-Style",
    hours: 300,
    duration: "26 Days",
    level: "Intermediate to Advanced",
    certification: "RYT 300 · Yoga Alliance USA",
    tagline: "Advance your teaching with deeper Hatha, Ashtanga and 50 hours of Yin.",
    heroImage: "/images/bali-multistyle-300-yttc-img-1.webp",
    overviewImage: "/images/bali-multistyle-300-yttc-img-2.webp",
    overviewSize: [600, 691],
    overview: [
      "An advanced residential course for RYT 200 graduates, deepening Hatha, Ashtanga, pranayama, meditation and Vedic philosophy.",
      "The first 20 days cover core advanced yoga; the last 5 days are a 50-hour Yin Yoga teacher training.",
      "Graduates qualify for RYT 300 and get free online access to the 300-hour course.",
    ],
    highlights: [
      "Yoga Alliance RYT 300 certification",
      "Includes 50-hour Yin Yoga TTC",
      "Intermediate and advanced asanas",
      "Free cooking class",
      "Free 300-hour online TTC",
      "Weekend excursions included",
    ],
    dates: monthly(nov26toAug27, 1, 26, [2, 3, 4, 4, 3, 6, 6, 5, 7, 5], 2099, 2699),
    fee: fee(
      { private: [2699, 3099], two: [2099, 2499], four: [1699, 2099], six: [1499, 1899] },
      { sixWomenOnly: true, note: "Final classes on the 25th; check-out on the 26th at 10:00 AM." },
    ),
    curriculum: [
      { title: "Advanced Hatha Yoga", points: ["Advanced joint and gland series", "Intermediate and advanced postures", "Philosophy of each asana", "Hatha Yoga and Kundalini"] },
      { title: "Ashtanga Yoga", points: ["Sun Salutation A & B", "Standing and seated postures", "Intermediate postures", "Finishing sequence"] },
      { title: "Pranayama & Bandha", points: ["Advanced breath practices", "Breathing for nadis and chakras", "Physiology of prana", "Unlocking the three granthis"] },
      { title: "Meditation & Silence", points: ["Advanced meditation techniques", "Kundalini meditation", "Nature of the mind", "Mindful Buddha walk", "Witness awareness"] },
      { title: "Mantra, Chakras & Mudra", points: ["Mantra diksha", "Mantras for healing", "Chakra sounds and colours", "Yoni, Bhairava and energy mudras"] },
      { title: "Anatomy & Physiology", points: ["Respiratory and digestive systems", "Circulatory system", "Hormones and yoga", "Physical transformation"] },
      { title: "Yoga Philosophy", points: ["Yoga and Samadhi", "States of the mind", "Controlling the mind", "Yoga discipline"] },
      { title: "Yoga Nidra, Kriya & Sadhana", points: ["Antar Mauna and 61-point Nidra", "Chakra awareness Nidra", "Shatkarma from classical texts", "Daily sadhana and classical dance"] },
      { title: "Evaluation & Certification", points: ["Full attendance required", "Written assignments", "Teach a full class", "Final exam"] },
    ],
    schedule: [
      { time: "05:45 AM – 07:00 AM", activity: "Ashtanga Yoga" },
      { time: "07:00 AM – 07:30 AM", activity: "Ashtanga mastery (self practice)" },
      { time: "07:30 AM – 08:45 AM", activity: "Pranayama & Meditation" },
      { time: "08:45 AM – 09:15 AM", activity: "Fruits & tea" },
      { time: "09:30 AM – 10:45 AM", activity: "Philosophy" },
      { time: "10:45 AM – 12:00 PM", activity: "Brunch" },
      { time: "12:00 PM – 01:00 PM", activity: "Self study" },
      { time: "01:00 PM – 02:15 PM", activity: "Teaching Methodology (Tue, Thu, Sat)" },
      { time: "02:30 PM – 04:00 PM", activity: "Alignment & Anatomy" },
      { time: "04:15 PM – 05:45 PM", activity: "Hatha Yoga" },
      { time: "05:45 PM – 06:30 PM", activity: "Yoga Sadhana (Mon–Wed)" },
      { time: "06:30 PM – 07:30 PM", activity: "Dinner" },
    ],
    includes: standardIncludes,
    eligibility: [
      "Completed 200-hour TTC (RYT 200) from a certified school",
      "Basic English required",
      ...baseEligibility,
    ],
    faqs: [
      { q: "Do I need a certificate to join?", a: "Yes. You must have completed a 200-hour course at a Yoga Alliance-recognised school." },
      { q: "Is there a rest day?", a: "Yes, Sunday is your rest day to explore nearby places or practise outdoors." },
      { q: "What will I learn?", a: "Mantra, Hatha, Ashtanga, pranayama, meditation, Yoga Nidra, cleansing, philosophy, anatomy, mudra, bandha, teaching methodology, alignment and adjustment." },
      { q: "Do I need a language other than English?", a: "No. Classes are taught in English." },
    ],
  },

  // ───────────────────────── 300 HOUR KUNDALINI ─────────────────────────
  {
    slug: "300-hour-kundalini-yoga-teacher-training-in-bali",
    title: "300 Hour Kundalini Yoga TTC in Bali",
    style: "Kundalini",
    hours: 300,
    duration: "26 Days",
    level: "Intermediate to Advanced",
    certification: "RYT 300 · Yoga Alliance USA",
    tagline: "Take your Kundalini practice and teaching to the next level.",
    heroImage: "/images/300-hour-kundalini-yttc-in-bali-desc.webp",
    overviewImage: "/images/300-hour-kundalini-yttc-in-bali-overview.webp",
    overviewSize: [1000, 667],
    overview: [
      "An advanced Kundalini course for 200-hour graduates: advanced kriyas, pranayama, chakra sound and tantra philosophy.",
      "The first 20 days deepen core practice; the last 5 days are a 50-hour Yin Yoga teacher training.",
      "Graduates qualify as RYT 300 with Yoga Alliance.",
    ],
    highlights: [
      "Yoga Alliance RYT 300 certification",
      "Includes 50-hour Yin Yoga TTC",
      "Advanced kriyas and chakra sounds",
      "Free cooking class",
      "Free 300-hour online Kundalini TTC",
      "Excursion included",
    ],
    dates: [
      batch("1 Aug 2027", "26 Aug 2027", 2199, 2799, "6 seats left"),
    ],
    fee: fee(
      { private: [2799, 3199], two: [2199, 2599], four: [1799, 2199], six: [1599, 1999] },
      { sixWomenOnly: true, note: "Final classes on the 25th; check-out on the 26th at 10:00 AM." },
    ),
    curriculum: [
      { title: "Advanced Kundalini Asana", points: ["Alignment, assists and adjustment", "Surya Namaskar", "Arm balances: Lolasana, Kukkutasana", "Joint kriya sequences"] },
      { title: "Kundalini Theory & Practice", points: ["Serpent power", "Why Kundalini sleeps", "Risks of awakening", "Food and Kundalini", "Tantric understanding"] },
      { title: "Kriya Yoga & Chakra Sound", points: ["Chakra sadhana", "Practices for each chakra", "Basic Sanskrit", "Bija mantras: Lam, Vam, Ram, Yam, Ham"] },
      { title: "Mantra & Tantra Philosophy", points: ["Science of mantra", "Sound vibration", "The chakras in depth", "Indian philosophy"] },
      { title: "Pranayama & Meditation", points: ["Breath retention with chakras", "Mastery of the breath", "Chakra and Kundalini meditation", "Concentration techniques"] },
      { title: "Hatha Yoga & Yoga Nidra", points: ["Pavanmuktasana series", "Surya and Chandra Namaskar", "Chakra awareness Nidra", "Inner flame Nidra"] },
      { title: "Anatomy, Ayurveda & Therapy", points: ["Nadis, chakras, koshas", "Respiratory and nervous systems", "Tridosha and Ayurveda", "Therapy for common diseases"] },
      { title: "Mudra, Bandha & Teaching", points: ["Tantra mudras", "Energy locks and knots", "Sequencing and safety", "Alignment and adjustment"] },
    ],
    schedule: [
      { time: "05:45 AM – 07:15 AM", activity: "Kundalini Kriya" },
      { time: "07:30 AM – 08:45 AM", activity: "Pranayama & Meditation" },
      { time: "08:45 AM – 09:15 AM", activity: "Fruits & tea" },
      { time: "09:30 AM – 10:45 AM", activity: "Philosophy" },
      { time: "10:45 AM – 12:00 PM", activity: "Brunch" },
      { time: "12:00 PM – 01:00 PM", activity: "Self study" },
      { time: "01:00 PM – 02:15 PM", activity: "Teaching Methodology" },
      { time: "02:30 PM – 04:00 PM", activity: "Alignment & Anatomy" },
      { time: "04:15 PM – 05:45 PM", activity: "Hatha Yoga" },
      { time: "05:45 PM – 06:30 PM", activity: "Yoga Sadhana / Kriya mantra practice" },
      { time: "06:30 PM – 07:30 PM", activity: "Dinner" },
    ],
    includes: standardIncludes,
    eligibility: [
      "Completed 200-hour yoga teacher training",
      ...baseEligibility,
    ],
    faqs: [
      { q: "What are the prerequisites?", a: "You need to have completed a 200-hour Yoga Teacher Training, as this course builds on it." },
      { q: "Can I teach Kundalini Yoga after this course?", a: "Yes. It adds advanced practice, philosophy and teaching skills on top of your 200-hour foundation." },
      { q: "Is accommodation included?", a: "Yes, shared or private accommodation is included in the course fee." },
      { q: "How big are the groups?", a: "Usually between 30 and 40 students, allowing one-to-one feedback and coaching." },
      { q: "What if I need to leave early?", a: "Fees are non-refundable. If you complete only half the course, you can finish it through our online course to get the certificate." },
      { q: "What should I bring?", a: "Comfortable yoga clothes, a yoga mat, a water bottle and a journal. These are also available at the local market." },
    ],
  },

  // ───────────────────────── 500 HOUR MULTI-STYLE ─────────────────────────
  {
    slug: "500-hour-yoga-teacher-training-in-bali",
    title: "500 Hour Multi-Style Yoga TTC in Bali",
    style: "Multi-Style",
    hours: 500,
    duration: "2 Months (2 Modules)",
    level: "Beginner to Advanced",
    certification: "RYT 500 · Yoga Alliance USA",
    tagline: "The complete 200 + 300 hour journey, from foundation to mastery.",
    heroImage: "/images/bali-multistyle-500-yttc-img-1.webp",
    overviewImage: "/images/bali-multistyle-500-yttc-img-2.webp",
    overviewSize: [600, 577],
    overview: [
      "Our 200-hour and 300-hour courses combined into one two-month training in Hatha, Ashtanga Primary and Intermediate Series, pranayama and meditation.",
      "Module one lasts 20 days, followed by a 10-day break (no food or accommodation) before module two.",
      "You earn two Yoga Alliance-approved certificates and qualify as RYT 500.",
    ],
    highlights: [
      "Two Yoga Alliance certificates (200 + 300)",
      "Includes 50-hour Yin Yoga TTC",
      "Ashtanga Primary and Intermediate Series",
      "Free cooking class",
      "Free 500-hour online TTC",
      "Weekly excursions and study trips",
    ],
    dates: [
      batch("1 Nov 2026", "26 Dec 2026", 3599, 4799, "2 seats left"),
      batch("1 Dec 2026", "26 Jan 2027", 3599, 4799, "3 seats left"),
      batch("1 Jan 2027", "26 Feb 2027", 3599, 4799, "3 seats left"),
      batch("1 Feb 2027", "26 Mar 2027", 3599, 4799, "3 seats left"),
      batch("1 Mar 2027", "26 Apr 2027", 3599, 4799, "3 seats left"),
      batch("1 Apr 2027", "26 May 2027", 3599, 4799, "6 seats left"),
      batch("1 May 2027", "26 Jun 2027", 3599, 4799, "7 seats left"),
      batch("1 Jun 2027", "26 Jul 2027", 3599, 4799, "7 seats left"),
      batch("1 Jul 2027", "26 Aug 2027", 3599, 4799, "6 seats left"),
      batch("1 Aug 2027", "26 Sep 2027", 3599, 4799, "7 seats left"),
    ],
    fee: fee({ private: [4799, 5399], two: [3599, 4199], four: [2899, 3499], six: [2499, 3099] }, { sixWomenOnly: true }),
    curriculum: [
      { title: "Hatha Yoga", points: ["Pavanmuktasana series", "Surya and Chandra Namaskar", "Advanced joint and gland series", "Philosophy of Hatha Yoga"] },
      { title: "Ashtanga Yoga", points: ["Sun Salutation A & B", "Primary Series", "Intermediate Series postures", "Mysore-style practice"] },
      { title: "Pranayama, Bandha & Mudra", points: ["Foundation to advanced pranayama", "Breathing for nadis and chakras", "Energy locks and granthis", "Hand and energy mudras"] },
      { title: "Meditation, Mantra & Silence", points: ["Himalayan and Nada meditation", "Kundalini meditation", "Mantra diksha", "Satsang and silence"] },
      { title: "Yoga Philosophy", points: ["Patanjali’s Yoga Sutras", "Eight limbs of yoga", "States of the mind", "Yoga and Samadhi"] },
      { title: "Anatomy & Physiology", points: ["Skeletal and muscular systems", "Respiratory and digestive systems", "Hormones and yoga", "Chakras and koshas"] },
      { title: "Yoga Nidra, Cleansing & Ayurveda", points: ["Antar Mauna and chakra Nidra", "Shatkarma practices", "Ayurveda and doshas", "Yoga therapy"] },
      { title: "Teaching Methodology", points: ["Lesson planning and sequencing", "Alignment and adjustment", "Props and modifications", "Small and large groups", "Finding your teaching style"] },
      { title: "Evaluation & Certification", points: ["Attendance and conduct", "Practical and written exams", "Teach a full class"] },
    ],
    schedule: [
      { time: "05:30 AM", activity: "Self practice & self awareness" },
      { time: "06:15 AM", activity: "Pranayama & Shatkarma" },
      { time: "07:30 AM", activity: "Hatha Yoga" },
      { time: "09:00 AM", activity: "Breakfast" },
      { time: "10:45 AM", activity: "Yoga Anatomy" },
      { time: "12:00 PM", activity: "Alignment & Adjustment / Teaching Methodology" },
      { time: "01:15 PM", activity: "Lunch" },
      { time: "02:30 PM", activity: "Self study" },
      { time: "03:45 PM", activity: "Yoga Philosophy" },
      { time: "05:00 PM", activity: "Ashtanga Yoga" },
      { time: "07:00 PM", activity: "Dinner" },
      { time: "09:00 PM", activity: "Self reflection & meditation" },
    ],
    includes: standardIncludes,
    eligibility: [
      "Intermediate Series only when physically ready",
      ...baseEligibility,
    ],
    faqs: [
      { q: "What is the 500-hour Multi-Style training?", a: "An advanced program covering several yoga styles that prepares you to become a skilled, certified teacher." },
      { q: "How is the course structured?", a: "Module one (200 hours) runs 20 days, followed by a 10-day break. Module two starts the next month." },
      { q: "Are food and accommodation provided during the break?", a: "No. Use the 10 days to explore Bali or join one of our short courses." },
      { q: "Which styles are taught?", a: "Mainly Hatha, Ashtanga and Vinyasa, plus a 50-hour Yin Yoga training at the end." },
      { q: "What do I do on free days?", a: "Sunday excursions are included, and Thursday study trips visit ashrams, temples, herbal gardens and the beach." },
      { q: "What if I need to leave early?", a: "The booking amount is non-refundable. If you complete only half the course, you can finish it online to get the certificate." },
    ],
  },

  // ───────────────────────── 500 HOUR KUNDALINI ─────────────────────────
  {
    slug: "500-hour-kundalini-yoga-teacher-training-in-bali",
    title: "500 Hour Kundalini Yoga TTC in Bali",
    style: "Kundalini",
    hours: 500,
    duration: "2 Months (2 Modules)",
    level: "Beginner to Advanced",
    certification: "RYT 500 · Yoga Alliance USA",
    tagline: "Connect with your boundless potential through Kundalini Tantra.",
    heroImage: "/images/500-hour-kundalini-yttc-in-bali-desc.webp",
    overviewImage: "/images/500-hour-kundalini-yttc-in-bali-overview.webp",
    overviewSize: [1000, 667],
    overview: [
      "The 200-hour and 300-hour Kundalini courses combined: asana, kriya, pranayama, mantra, meditation, anatomy and teaching.",
      "Module one lasts 20 days, followed by a 10-day break (no food or accommodation) before module two.",
      "You earn two Yoga Alliance-approved certificates and qualify as RYT 500.",
    ],
    highlights: [
      "Two Yoga Alliance certificates (200 + 300)",
      "Includes 50-hour Yin Yoga TTC",
      "Kundalini Tantra traditions",
      "Daily sadhana from 5:00 AM",
      "Free cooking class",
      "Free 500-hour online Kundalini TTC",
    ],
    dates: [
      batch("1 Jul 2027", "26 Aug 2027", 3699, 4899, "5 seats left"),
    ],
    fee: fee({ private: [4899, 5499], two: [3699, 4299], four: [2999, 3599], six: [2599, 3199] }, { sixWomenOnly: true }),
    curriculum: [
      { title: "Kundalini Asana & Joint Kriyas", points: ["Chakra-awakening postures", "Advanced arm balances", "Joint warm-up sequences", "Alignment and assists"] },
      { title: "Kriya Yoga & Kundalini Theory", points: ["Chakra sadhana", "Serpent power", "Risks of awakening", "Tantric understanding of Kundalini"] },
      { title: "Mantra & Chakra Sound", points: ["Science of mantra and Om", "Basic Sanskrit", "Bija mantras for each chakra", "Sound and music in practice"] },
      { title: "Pranayama & Meditation", points: ["Breath retention with chakras", "Mastery of the breath", "Chakra and Kundalini meditation", "Concentration techniques"] },
      { title: "Kundalini Tantra Philosophy", points: ["Indian philosophy and history", "Chakras in depth", "Kundalini mythology and symbolism"] },
      { title: "Hatha Yoga & Yoga Nidra", points: ["Pavanmuktasana series", "Surya and Chandra Namaskar", "Chakra awareness Nidra", "Inner flame Nidra"] },
      { title: "Anatomy, Ayurveda & Therapy", points: ["Nadis, chakras, koshas", "Respiratory and nervous systems", "Tridosha and Ayurveda", "Therapy for common diseases"] },
      { title: "Mudra, Bandha & Cleansing", points: ["Tantra mudras", "Energy locks and knots", "Shatkarma practices"] },
      { title: "Teaching Methodology", points: ["Sequencing and safety", "Teaching all levels", "Alignment and adjustment", "Ethics and business of yoga"] },
    ],
    schedule: [
      { time: "05:00 AM – 06:00 AM", activity: "Kundalini Sadhana" },
      { time: "06:15 AM – 07:15 AM", activity: "Kundalini Pranayama & Meditation" },
      { time: "07:30 AM – 09:00 AM", activity: "Kundalini Theory & Asana" },
      { time: "09:00 AM – 09:45 AM", activity: "Breakfast" },
      { time: "10:45 AM – 11:45 AM", activity: "Yoga Anatomy" },
      { time: "12:00 PM – 01:00 PM", activity: "Alignment & Adjustment / Teaching Methodology" },
      { time: "01:00 PM – 02:00 PM", activity: "Lunch" },
      { time: "02:00 PM – 03:30 PM", activity: "Self study" },
      { time: "03:30 PM – 04:30 PM", activity: "Kundalini Philosophy" },
      { time: "04:30 PM – 06:00 PM", activity: "Classical Hatha Yoga" },
      { time: "06:00 PM – 07:00 PM", activity: "Dinner" },
      { time: "07:00 PM – 08:00 PM", activity: "Self meditation" },
    ],
    includes: standardIncludes,
    eligibility: [
      "Open to all; the course builds from foundations",
      ...baseEligibility,
    ],
    faqs: [
      { q: "What is Kundalini?", a: "A primordial energy said to rest at the base of the spine. It rises through the chakras when awakened by yoga, meditation or mantra." },
      { q: "Who can enrol?", a: "Anyone can enrol, as the course builds from foundational knowledge and skills." },
      { q: "How is the course structured?", a: "A 20-day 200-hour module, a 10-day break without food or accommodation, then the 300-hour module." },
      { q: "Can I teach Kundalini Yoga afterwards?", a: "Yes. The course provides advanced practice, philosophy and teaching methodology for teaching Kundalini Yoga." },
      { q: "How big are the groups?", a: "Usually between 30 and 40 students, allowing one-to-one feedback and coaching." },
      { q: "What should I bring?", a: "Suitable yoga clothes, a yoga mat, a water bottle and a diary. These are also sold at the local market." },
    ],
  },
];

export const getCoursePage = (slug: string) => coursePages.find((c) => c.slug === slug);
