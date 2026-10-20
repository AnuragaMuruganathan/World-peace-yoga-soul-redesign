export const LIVE = "https://worldpeaceyogaschool.com";

// Public URL of this Next.js site (canonicals, sitemap, structured data).
// Set NEXT_PUBLIC_SITE_URL once a custom domain is attached; Vercel fills in the production domain otherwise.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

/** Pages rebuilt in this project resolve locally; everything else points at the live site. */
const LOCAL = new Set([
  "yoga-teacher-training-in-bali",
  "100-hour-yoga-teacher-training-in-bali",
  "200-hour-yoga-teacher-training-in-bali",
  "300-hour-yoga-teacher-training-in-bali",
  "500-hour-yoga-teacher-training-in-bali",
  "100-hour-kundalini-yoga-teacher-training-in-bali",
  "200-hour-kundalini-yoga-teacher-training-in-bali",
  "300-hour-kundalini-yoga-teacher-training-in-bali",
  "500-hour-kundalini-yoga-teacher-training-in-bali",
]);

export function href(page: string) {
  if (page.startsWith("http") || page.startsWith("#") || page.startsWith("tel:") || page.startsWith("mailto:")) return page;
  const slug = page.replace(/^\//, "").replace(/\.php$/, "");
  if (slug === "yoga-teacher-training-in-bali") return "/";
  if (LOCAL.has(slug)) return `/${slug}`;
  return `${LIVE}/${page.replace(/^\//, "")}`;
}

export const contact = {
  phone: "+91-9105127694",
  tel: "tel:+919105127694",
  whatsapp: "https://wa.me/919105127694",
  email: "info@worldpeaceyogaschool.com",
  address: "No 77 A, Jl. Bisma, Ubud, Gianyar, Bali 80571, Indonesia",
  map: "https://maps.app.goo.gl/wA6LcGEQC653x9o27",
  instagramBali: "https://www.instagram.com/bali.worldpeaceyogaschool/",
  apply: href("apply-now.php"),
  contactPage: href("contact.php"),
};

export const socials = [
  { name: "Facebook", url: "https://www.facebook.com/worldpeaceyogaschool/" },
  { name: "Instagram", url: "https://www.instagram.com/bali.worldpeaceyogaschool/" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UCJtQPrDOerHjFUsPFt7QSVA" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/world-peace-yoga-school-rishikesh" },
  { name: "Twitter", url: "https://twitter.com/WorldPeaceIndia" },
] as const;

export type NavLink = { label: string; page: string };
export type NavGroup = { title?: string; titlePage?: string; links: NavLink[] };
export type NavItem = { label: string; page?: string; groups?: NavGroup[] };

export const nav: NavItem[] = [
  { label: "Home", page: "/" },
  {
    label: "About",
    groups: [
      {
        links: [
          { label: "About WPYS", page: "about-wpys.php" },
          { label: "Our Founder", page: "wpys-founder.php" },
          { label: "Food & Facility", page: "food-and-accommodation.php" },
          { label: "Our Teachers", page: "wpys-teachers.php" },
          { label: "Gallery", page: "wpys-gallery.php" },
          { label: "Blog", page: "blog" },
          { label: "Satsang", page: "satsang.php" },
          { label: "Drop-in Classes", page: "drop-in-class.php" },
          { label: "Reviews", page: "wpys-reviews.php" },
          { label: "FAQs", page: "frequently-asked-questions.php" },
        ],
      },
    ],
  },
  {
    label: "Rishikesh",
    groups: [
      {
        title: "Multi-Style YTTC",
        links: [
          { label: "100 Hour Multi-Style YTTC", page: "100-hours-yoga-teacher-training-in-rishikesh-india.php" },
          { label: "200 Hour Multi-Style YTTC", page: "200-hours-yoga-teacher-training-in-india.php" },
          { label: "300 Hour Multi-Style YTTC", page: "300-hours-yoga-teacher-training-in-rishikesh-india.php" },
          { label: "500 Hour Multi-Style YTTC", page: "500-hours-yoga-teacher-training-in-rishikesh-india.php" },
        ],
      },
      {
        title: "Kundalini YTTC",
        links: [
          { label: "100 Hour Kundalini YTTC", page: "100-hours-kundalini-yttc-rishikesh.php" },
          { label: "200 Hour Kundalini YTTC", page: "kundalini-yoga-teacher-training-in-rishikesh.php" },
          { label: "300 Hour Kundalini YTTC", page: "300-hour-kundalini-yoga-teacher-training-in-rishikesh.php" },
          { label: "500 Hour Kundalini YTTC", page: "500-hours-kundalini-yttc-rishikesh.php" },
          { label: "50 Hour Tantra Yoga TTC", page: "50-hour-tantra-yoga-teacher-training-rishikesh.php" },
          { label: "50 Hour Das Mahavidya Course", page: "50-hour-das-mahavidya-sadhana-course-rishikesh.php" },
        ],
      },
      {
        title: "Combo Courses",
        links: [
          { label: "Multi-Style / Kundalini + Yin", page: "multi-style-kundalini-yin-yoga-teacher-training-rishikesh.php" },
          { label: "Multi-Style / Kundalini + Prenatal", page: "multi-style-kundalini-prenatal-yoga-teacher-training-rishikesh.php" },
          { label: "Multi-Style / Kundalini + Tantra", page: "multi-style-kundalini-tantra-yoga-teacher-training-rishikesh.php" },
          { label: "Yoga TTC with Panchakarma", page: "yoga-teacher-training-with-panchakarma-rishikesh.php" },
        ],
      },
      {
        title: "Post TTC",
        links: [
          { label: "200 Hour Yoga Therapy & Ayurveda TTC", page: "200-hour-yoga-therapy-and-wellness-teacher-training-course-in-rishikesh.php" },
          { label: "50 Hour Meditation & Mindfulness TTC", page: "mindfulness-meditation-teacher-training-in-rishikesh.php" },
          { label: "50 Hour Yoga Nidra TTC", page: "50-hour-yoga-nidra-teacher-training-rishikesh.php" },
          { label: "50 Hour Yin Yoga TTC", page: "yin-yoga-ttc-in-rishikesh.php" },
          { label: "Prenatal Yoga TTC", page: "pre-natal-yoga-ttc.php" },
          { label: "Aerial Yoga TTC", page: "aerial-yoga-teacher-training-in-rishikesh.php" },
        ],
      },
    ],
  },
  {
    label: "Bali",
    groups: [
      {
        title: "Multi-Style YTTC",
        titlePage: "yoga-teacher-training-in-bali.php",
        links: [
          { label: "5 Days 50 Hour Multi-Style Course", page: "5-days-50-hour-multi-style-yoga-course-bali.php" },
          { label: "10 Days 100 Hour Multi-Style YTTC", page: "100-hour-yoga-teacher-training-in-bali.php" },
          { label: "20 Days 200 Hour Multi-Style YTTC", page: "200-hour-yoga-teacher-training-in-bali.php" },
          { label: "300 Hour Multi-Style YTTC", page: "300-hour-yoga-teacher-training-in-bali.php" },
          { label: "500 Hour Multi-Style YTTC", page: "500-hour-yoga-teacher-training-in-bali.php" },
        ],
      },
      {
        title: "Kundalini YTTC",
        links: [
          { label: "5 Days 50 Hour Kundalini Course", page: "5-days-50-hour-kundalini-yoga-course-bali.php" },
          { label: "100 Hour Kundalini YTTC", page: "100-hour-kundalini-yoga-teacher-training-in-bali.php" },
          { label: "200 Hour Kundalini YTTC", page: "200-hour-kundalini-yoga-teacher-training-in-bali.php" },
          { label: "300 Hour Kundalini YTTC", page: "300-hour-kundalini-yoga-teacher-training-in-bali.php" },
          { label: "500 Hour Kundalini YTTC", page: "500-hour-kundalini-yoga-teacher-training-in-bali.php" },
          { label: "50 Hour Meditation TTC / Retreat", page: "mindfulness-meditation-teacher-training-in-bali.php" },
          { label: "100 Hour Yoga Therapy & Ayurveda TTC", page: "yoga-therapy-and-wellness-ttc-in-bali.php" },
        ],
      },
      {
        title: "Combo Courses",
        links: [
          { label: "200 / 300 YTTC + 50 Hour Yin", page: "yoga-teacher-training-yin-yoga-bali.php" },
          { label: "200 / 300 YTTC + 85 Hour Prenatal", page: "yoga-teacher-training-prenatal-yoga-ttc-bali.php" },
          { label: "200 / 300 YTTC + Sound Healing", page: "yoga-teacher-training-sound-healing-course-bali.php" },
          { label: "200 + 300 + Yin + Sound Healing", page: "yoga-teacher-training-yin-yoga-sound-healing-bali.php" },
          { label: "Host Your Retreat", page: "host-your-retreat-in-bali.php" },
        ],
      },
      {
        title: "Wellness & Retreat",
        links: [
          { label: "New Age Vipassana Retreat", page: "new-age-vipassana-retreat-bali.php" },
          { label: "Reiki Master Course", page: "reiki-master-course-bali.php" },
          { label: "Sound Healing Course", page: "sound-healing-course-bali.php" },
          { label: "Handpan Course", page: "handpan-course-bali.php" },
          { label: "3 Days Yoga & Wellness Retreat", page: "3-days-yoga-wellness-retreat-bali.php" },
          { label: "6 Days Yoga & Detox Retreat", page: "6-days-yoga-detox-retreat-bali.php" },
        ],
      },
      {
        title: "Short Courses",
        links: [
          { label: "Yin Yoga TTC", page: "yin-yoga-teacher-training-in-bali.php" },
          { label: "Prenatal Yoga TTC", page: "prenatal-yoga-teacher-training-in-bali.php" },
          { label: "Aerial Yoga TTC", page: "aerial-yoga-teacher-training-in-bali.php" },
          { label: "Trika Tantra Yoga TTC", page: "trika-yoga-teacher-training-course-bali.php" },
        ],
      },
    ],
  },
  {
    label: "Thailand",
    groups: [
      {
        title: "Multi-Style YTTC",
        titlePage: "yoga-teacher-training-in-thailand.php",
        links: [
          { label: "100 Hour Multi-Style YTTC", page: "100-hour-yoga-teacher-training-in-thailand.php" },
          { label: "200 Hour Multi-Style YTTC", page: "200-hour-yoga-teacher-training-in-thailand.php" },
          { label: "300 Hour Multi-Style YTTC", page: "300-hour-yoga-teacher-training-in-thailand.php" },
          { label: "500 Hour Multi-Style YTTC", page: "500-hour-yoga-teacher-training-in-thailand.php" },
        ],
      },
      {
        title: "Kundalini YTTC",
        links: [
          { label: "100 Hour Kundalini YTTC", page: "100-hour-kundalini-yoga-teacher-training-in-thailand.php" },
          { label: "200 Hour Kundalini YTTC", page: "200-hour-kundalini-yoga-teacher-training-in-thailand.php" },
          { label: "300 Hour Kundalini YTTC", page: "300-hour-kundalini-yoga-teacher-training-in-thailand.php" },
          { label: "500 Hour Kundalini YTTC", page: "500-hour-kundalini-yoga-teacher-training-in-thailand.php" },
        ],
      },
      {
        title: "Retreats & Wellness",
        links: [
          { label: "New Age Vipassana Retreat", page: "new-age-vipassana-retreat-in-thailand.php" },
          { label: "Yoga, Meditation & Wellness Retreat", page: "yoga-meditation-and-wellness-retreat-in-thailand.php" },
          { label: "Kundalini Sadhana Retreat", page: "kundalini-sadhana-retreat-in-thailand.php" },
          { label: "Detox & Ayurveda Panchakarma", page: "ayurveda-detox-panchakarma-program-thailand.php" },
          { label: "Thai Massage Course", page: "thai-massage-thailand.php" },
        ],
      },
    ],
  },
  {
    label: "Online",
    groups: [
      {
        title: "Online Multi-Style YTTC",
        links: [
          { label: "100 Hour Multi-Style YTTC", page: "100-hour-online-yoga-teacher-training.php" },
          { label: "200 Hour Multi-Style YTTC", page: "online-yoga-teacher-training.php" },
          { label: "300 Hour Multi-Style YTTC", page: "300-hour-online-yoga-teacher-training.php" },
          { label: "500 Hour Multi-Style YTTC", page: "500-hour-online-yoga-teacher-training-course.php" },
        ],
      },
      {
        title: "Online Kundalini YTTC",
        links: [
          { label: "100 Hour Kundalini YTTC", page: "100-hour-online-kundalini-yoga-teacher-training.php" },
          { label: "200 Hour Kundalini YTTC", page: "online-kundalini-yoga-teacher-training.php" },
          { label: "300 Hour Kundalini YTTC", page: "300-hour-online-kundalini-yoga-teacher-training.php" },
          { label: "500 Hour Kundalini YTTC", page: "500-hour-online-kundalini-yoga-teacher-training-course.php" },
        ],
      },
      {
        title: "Other Online Courses",
        links: [
          { label: "100 Hour Yoga Nidra TTC", page: "100-hour-yoga-nidra-online-teacher-training-course.php" },
          { label: "85 Hour Prenatal YTTC", page: "85-hours-online-pre-natal-yoga-ttc.php" },
          { label: "50 Hour Ashtanga Primary Series", page: "ashtanga-primary-series-course.php" },
          { label: "50 Hour Classical Hatha Yoga", page: "classical-hatha-yoga-course.php" },
          { label: "50 Hour Pranayama Course", page: "pranayama-online-teacher-training-course.php" },
          { label: "50 Hour Ayurveda Course", page: "50-hour-online-ayurveda-yttc.php" },
        ],
      },
    ],
  },
  {
    label: "Locations",
    groups: [
      {
        title: "Kerala",
        titlePage: "kerala.php",
        links: [
          { label: "200 Hour Yoga TTC in Kerala", page: "200-hour-yoga-teacher-training-in-kerala.php" },
          { label: "200 Hour Kundalini YTTC in Kerala", page: "kundalini-yoga-teacher-training-in-kerala.php" },
          { label: "200 Hour Ayurveda YTTC in Kerala", page: "200-hour-yoga-ayurveda-teacher-training-course-in-kerela.php" },
        ],
      },
      {
        title: "Goa & Nepal",
        titlePage: "goa.php",
        links: [
          { label: "200 Hour YTTC in Goa", page: "200-hour-yoga-teacher-training-in-goa.php" },
          { label: "200 Hour Multi-Style YTTC in Nepal", page: "200-hour-yoga-teacher-training-in-nepal.php" },
        ],
      },
      {
        title: "Other Languages",
        links: [
          { label: "200 Hour YTTC in Russian", page: "200-hours-yoga-teacher-training-course-russian.php" },
          { label: "200 Hour YTTC in Spanish", page: "200-hours-yoga-teacher-training-course-spanish.php" },
          { label: "200 Hour YTTC in French", page: "200-hours-yoga-teacher-training-in-india-french.php" },
          { label: "200 Hour Kundalini in Chinese", page: "kundalini-yoga-teacher-training-in-rishikesh-chinese.php" },
          { label: "200 Hour Kundalini in Italian", page: "kundalini-yoga-teacher-training-in-rishikesh-italian.php" },
        ],
      },
    ],
  },
  { label: "Ayurveda", page: "https://nighantuayurveda.com/" },
  { label: "Payment", page: "yoga-ttc-fees.php" },
];

export const quickLinks: NavLink[] = [
  { label: "About Us", page: "about-wpys.php" },
  { label: "Our Founder", page: "wpys-founder.php" },
  { label: "Payment", page: "yoga-ttc-fees.php" },
  { label: "Apply Now", page: "apply-now.php" },
  { label: "Refund Policy", page: "refund-policy.php" },
  { label: "Contact Us", page: "contact.php" },
  { label: "Privacy Policy", page: "privacy-policy.php" },
  { label: "FAQs", page: "frequently-asked-questions.php" },
  { label: "Terms & Conditions", page: "terms-and-conditions.php" },
];

export const registeredWith = [
  { src: "/images/yoga-alliance.png", alt: "Yoga Alliance" },
  { src: "/images/200-rys.webp", alt: "RYS 200" },
  { src: "/images/300-rys.webp", alt: "RYS 300" },
  { src: "/images/500-rys.webp", alt: "RYS 500" },
  { src: "/images/rpyt.webp", alt: "RPYT (Registered Prenatal Yoga Teacher)" },
  { src: "/images/approved4.png", alt: "Yoga Alliance International (YAI)" },
];

export const locations = [
  { name: "Bali", page: "yoga-teacher-training-in-bali.php", img: "/images/wpys-other-location4.jpg" },
  { name: "Rishikesh", page: "200-hours-yoga-teacher-training-in-india.php", img: "/images/wpys-other-location1.jpg" },
  { name: "Goa", page: "goa.php", img: "/images/wpys-other-location5.jpg" },
  { name: "Nepal", page: "200-hour-yoga-teacher-training-in-nepal.php", img: "/images/wpys-other-location3.jpg" },
  { name: "Kerala", page: "kerala.php", img: "/images/wpys-other-location2.jpg" },
  { name: "Thailand", page: "yoga-teacher-training-in-thailand.php", img: "/images/wpys-thailand-yttc.jpg" },
];
