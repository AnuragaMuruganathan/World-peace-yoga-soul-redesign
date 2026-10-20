export type CourseCard = {
  title: string;
  level: string;
  blurb: string;
  img: string;
  page: string;
};

export type CourseGroup = { key: string; label: string; courses: CourseCard[] };

const img = (n: number) => `/images/yttc-in-bali-wpys-display-course${n}.webp`;

export const courseGroups: CourseGroup[] = [
  {
    key: "multi",
    label: "Multi-Style",
    courses: [
      { title: "100 Hour Multi-Style YTTC", level: "Pre-Beginner", blurb: "Ashtanga, Hatha and Vinyasa rooted in ancient wisdom.", img: img(1), page: "100-hour-yoga-teacher-training-in-bali.php" },
      { title: "200 Hour Multi-Style YTTC", level: "Beginner", blurb: "Every practical and theoretical pillar of yoga, in one course.", img: img(2), page: "200-hour-yoga-teacher-training-in-bali.php" },
      { title: "300 Hour Multi-Style YTTC", level: "Advanced", blurb: "The advanced path for graduates of a 200 hour TTC.", img: img(19), page: "300-hour-yoga-teacher-training-in-bali.php" },
      { title: "500 Hour Multi-Style YTTC", level: "Advanced Combined", blurb: "200 + 300 combined. Train once, teach worldwide.", img: img(9), page: "500-hour-yoga-teacher-training-in-bali.php" },
    ],
  },
  {
    key: "kundalini",
    label: "Kundalini",
    courses: [
      { title: "100 Hour Kundalini YTTC", level: "Pre-Beginner", blurb: "Your first certified step into the teachings of Kundalini.", img: img(5), page: "100-hour-kundalini-yoga-teacher-training-in-bali.php" },
      { title: "200 Hour Kundalini YTTC", level: "Beginner", blurb: "Full certification, with free online training once you book.", img: img(6), page: "200-hour-kundalini-yoga-teacher-training-in-bali.php" },
      { title: "300 Hour Kundalini YTTC", level: "Advanced", blurb: "Advanced Kundalini principles, built to Yoga Alliance standards.", img: img(7), page: "300-hour-kundalini-yoga-teacher-training-in-bali.php" },
      { title: "500 Hour Kundalini YTTC", level: "Advanced Combined", blurb: "The complete Kundalini journey with our senior teachers.", img: img(8), page: "500-hour-kundalini-yoga-teacher-training-in-bali.php" },
    ],
  },
  {
    key: "pre",
    label: "Preparatory & Retreats",
    courses: [
      { title: "Pre 200 Hour Multi-Style Hybrid TTC", level: "Preparatory", blurb: "Build confidence before your teacher training.", img: img(3), page: "pre-200-hour-multi-style-hybrid-ttc-in-bali.php" },
      { title: "Online Preparatory Yoga TTC", level: "Preparatory", blurb: "Every yoga journey begins with the right preparation.", img: img(10), page: "online-preparatory-yoga-teacher-training-course.php" },
      { title: "Live Preparatory Kundalini Course", level: "Preparatory", blurb: "A guided start to the world of Kundalini Yoga.", img: img(11), page: "live-preparatory-course-for-kundalini-yoga-ttc.php" },
      { title: "Neo Vipassana Retreat", level: "Retreat", blurb: "A contemporary meditation retreat inspired by Osho.", img: img(12), page: "neo-vipassana-retreat-bali.php" },
      { title: "Himalayan Vipassana Retreat", level: "Retreat", blurb: "Silent meditation passed down by Himalayan masters.", img: img(13), page: "himalayan-vipassana-retreat-bali.php" },
      { title: "Buddhist Vipassana Retreat", level: "Retreat", blurb: "Mindfulness, silence and inner peace, as taught by the Buddha.", img: img(14), page: "buddhist-vipassana-retreat-bali.php" },
    ],
  },
  {
    key: "post",
    label: "Post TTC",
    courses: [
      { title: "Yoga Therapy & Wellness TTC", level: "10 Days · 100 Hour", blurb: "Therapeutic yoga and Ayurveda wellness for qualified teachers.", img: img(15), page: "yoga-therapy-and-wellness-ttc-in-bali.php" },
      { title: "Trika Tantra Yoga TTC", level: "Post TTC", blurb: "Authentic Trika Yoga with Indian masters of the tradition.", img: img(16), page: "trika-yoga-teacher-training-course-bali.php" },
      { title: "Meditation & Mindfulness TTC", level: "Post TTC", blurb: "Mentored training on the path of spiritual awakening.", img: img(17), page: "mindfulness-meditation-teacher-training-in-bali.php" },
      { title: "Das Mahavidya Course", level: "Post TTC", blurb: "Ten living currents of wisdom, power and transformation.", img: img(18), page: "das-mahavidya-course-bali.php" },
      { title: "Host Your Retreat in Bali", level: "Campus", blurb: "Our campus for your retreat, YTTC, workshop or classes.", img: img(4), page: "host-your-retreat-in-bali.php" },
    ],
  },
  {
    key: "short",
    label: "Short Courses",
    courses: [
      { title: "Yin Yoga TTC", level: "Short Course", blurb: "Deepen your practice and certify as a Yin teacher.", img: img(20), page: "yin-yoga-teacher-training-in-bali.php" },
      { title: "Aerial Yoga TTC", level: "5 Days", blurb: "Take your practice to new heights.", img: img(21), page: "aerial-yoga-teacher-training-in-bali.php" },
      { title: "Acro Yoga TTC", level: "Short Course", blurb: "The skills to certify as an Acro Yoga teacher.", img: img(22), page: "acro-yoga-teacher-training-in-bali.php" },
      { title: "Kids Yoga TTC", level: "Short Course", blurb: "Teach yoga to children with joy and care.", img: img(23), page: "kids-yoga-teacher-training-in-bali.php" },
      { title: "Prenatal Yoga TTC", level: "Short Course", blurb: "Support expectant mothers safely through pregnancy.", img: img(24), page: "prenatal-yoga-teacher-training-in-bali.php" },
    ],
  },
];

export const totalCourses = courseGroups.reduce((n, g) => n + g.courses.length, 0);
