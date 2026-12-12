// Centralized site configuration and editorial content for Little Oak International School
// Covering Nursery, Kindergarten (LKG & UKG), and Classes 1 to 8

export const schoolContent = {
  brand: {
    name: "Little Oak",
    fullName: "Little Oak International School",
    tagline: "Learn · Play · Grow · Flourish",
    badge: "Admissions Open 2026–27",
    established: "2008",
    affiliation: "CBSE & Cambridge Early Years Framework",
    address: {
      street: "Plot 42, Knowledge Park III, Sector 12",
      city: "Metro City",
      state: "MH",
      pincode: "400076",
      landmark: "Opposite Botanical Gardens"
    },
    contact: {
      phone: "+91 98200 12345",
      alternatePhone: "+91 98200 67890",
      email: "admissions@littleoakschool.edu",
      infoEmail: "hello@littleoakschool.edu",
      whatsapp:
        "https://wa.me/919820012345?text=Hello%20Little%20Oak%20School,%20I%20would%20like%20to%20enquire%20about%20admissions.",
      hours: "Mon – Sat: 8:00 AM – 4:30 PM"
    },
    socials: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
      youtube: "https://youtube.com",
      linkedin: "https://linkedin.com"
    }
  },

  navigation: {
    links: [
      { label: "Sanctuary", href: "#services-story" },
      { label: "Milestone Path", href: "#learning-journey" },
      { label: "Programs", href: "#programs" },
      { label: "Outcomes", href: "#academics-data" },
      { label: "Daily Rhythm", href: "#daily-routine" },
      { label: "Campus", href: "#facilities" },
      { label: "Play Table", href: "#play-zone" }
    ],
    cta: {
      primary: "Apply for 2026–27",
      secondary: "Book Campus Tour",
      whatsapp: "Admissions Desk"
    }
  },

  marqueeItems: [
    "Nursery to Class 8",
    "4-Acre Botanical Campus",
    "1:12 Early Years Ratio",
    "Junior STEM & Robotics Atelier",
    "GPS-Monitored Bus Fleet",
    "100% Foundational Literacy",
    "Nutritionist Steam Kitchen",
    "Treehouse 12,000+ Book Library",
    "CBSE & Cambridge Aligned",
    "180+ Security Cameras"
  ],

  hero: {
    titlePrefix: "Where Curious Minds",
    titleHighlight: "Learn, Play & Flourish",
    subtitle:
      "From their very first nursery mornings under the oak canopy to confident middle school inquiry — a sunlit, deeply safe 4-acre sanctuary for children aged 3 to 14.",
    statsBanner: [
      { value: "18+", label: "Years of Trust", code: "EST. 2008" },
      { value: "1:12", label: "Early Years Ratio", code: "SMALL COHORTS" },
      { value: "100%", label: "Foundational Literacy", code: "AGES 4–7" },
      { value: "180+", label: "Campus CCTV & GPS", code: "ZERO BLIND SPOTS" }
    ]
  },

  servicesStory: [
    {
      id: "smart-classrooms",
      code: "01",
      title: "Smart Interactive Classrooms",
      benefit: "Cognitive Engagement",
      description:
        "Ergonomic birchwood furniture, 75-inch multi-touch 4K learning panels, circadian natural light, and acoustic timber ceilings turn abstract ideas into joyful hands-on discovery.",
      icon: "monitor",
      stat: "100% Digital Enabled"
    },
    {
      id: "safe-transport",
      code: "02",
      title: "GPS-Monitored Safe Transport",
      benefit: "Uncompromised Safety",
      description:
        "Air-conditioned bus fleet with live parent satellite tracking, onboard CCTV, RFID boarding alerts, speed governors, and trained female marshals on every route.",
      icon: "bus",
      stat: "Live Route Tracking"
    },
    {
      id: "cctv-security",
      code: "03",
      title: "360° CCTV & Controlled Access",
      benefit: "Zero Blind-Spot Security",
      description:
        "Over 180 high-resolution cameras, RFID campus gates, emergency panic chimes, and strictly background-verified educators create a protective cocoon.",
      icon: "shield",
      stat: "180+ Security Cameras"
    },
    {
      id: "hygienic-meals",
      code: "04",
      title: "Chef-Crafted Hygienic Meals",
      benefit: "Nutritional Vitality",
      description:
        "In-house stainless steam kitchen preparing balanced vegetarian breakfasts, warm lunches, and seasonal fruit bowls designed by paediatric nutritionists.",
      icon: "utensils",
      stat: "100% Organic & Fresh"
    },
    {
      id: "qualified-teachers",
      code: "05",
      title: "Certified & Caring Educators",
      benefit: "Empathetic Mentorship",
      description:
        "Faculty holding Montessori, ECCE, and B.Ed credentials completing 120+ hours of annual child-psychology and global inquiry pedagogy training.",
      icon: "award",
      stat: "10+ Yrs Avg Experience"
    },
    {
      id: "activity-sports",
      code: "06",
      title: "Sports Turf & Fine Arts Pods",
      benefit: "Physical & Creative Bloom",
      description:
        "All-weather FIFA-standard turf, 6-lane skating rink, acoustic music studios, pottery wheels, and outdoor mud-kitchen gardens for balanced multi-talent growth.",
      icon: "trophy",
      stat: "18+ Sports & Clubs"
    },
    {
      id: "parent-app",
      code: "07",
      title: "Real-Time Parent Chronicle",
      benefit: "Transparent Partnership",
      description:
        "Daily observation journals, classroom photo moments, homework logs, direct educator messaging, attendance alerts, and live bus maps in your pocket.",
      icon: "smartphone",
      stat: "Instant Daily Sync"
    },
    {
      id: "individual-attention",
      code: "08",
      title: "Personalized Learning Pathways",
      benefit: "Tailored Growth",
      description:
        "With intimate cohorts (1:12 in Nursery, 1:18 in Primary), every child is seen, heard, and gently stretched according to their unique curiosity.",
      icon: "heart",
      stat: "1:12 Nursery Ratio"
    }
  ],

  learningJourney: [
    {
      stage: "Stage 01",
      roman: "I",
      grade: "Nursery",
      ageRange: "Ages 3 to 4 Years",
      focus: "Wonder, Sensory Exploration & Warmth",
      description:
        "Transitioning gently from home to school. We nurture emotional security, sensory perception, motor coordination, and expressive vocabulary through guided play and musical storytelling.",
      milestones: [
        "Sensory tactile exploration (sand, water, natural clay)",
        "Jolly Phonics sounds & morning storytelling circles",
        "Fine motor pincer grasp & outdoor balance beam play",
        "Social sharing, emotion naming & gentle independence"
      ],
      icon: "smile",
      color: "#E89D16",
      surfaceBg: "#FAF0D7"
    },
    {
      stage: "Stage 02",
      roman: "II",
      grade: "Kindergarten (LKG & UKG)",
      ageRange: "Ages 4 to 6 Years",
      focus: "Foundational Literacy, Numeracy & Inquiry",
      description:
        "Shaping confident early readers and curious thinkers. Children decode CVC words, master concrete mathematical quantity, grow seeds in our courtyard, and present show-and-tell.",
      milestones: [
        "Independent phonetic word reading & emergent journaling",
        "Math manipulative counting, patterns & measurement",
        "Junior STEM curiosity: plants, weather & simple machines",
        "Bilingual expression, stage poise & group collaboration"
      ],
      icon: "book-open",
      color: "#2F855A",
      surfaceBg: "#E3F0E6"
    },
    {
      stage: "Stage 03",
      roman: "III",
      grade: "Primary School (Classes 1 to 5)",
      ageRange: "Ages 6 to 11 Years",
      focus: "Conceptual Mastery, Applied Inquiry & Sports",
      description:
        "Structured academic inquiry spanning English Literature, Singapore-style Mathematics, Environmental Sciences, Hindi/Languages, Scratch coding, Fine Arts, and team athletics.",
      milestones: [
        "Hands-on science discovery labs & experiential math",
        "Visual block coding (Scratch) & algorithmic puzzles",
        "Public speaking, creative writing & library honors",
        "Inter-house football, skating, music & swimming"
      ],
      icon: "compass",
      color: "#1D4ED8",
      surfaceBg: "#E1EFF7"
    },
    {
      stage: "Stage 04",
      roman: "IV",
      grade: "Middle School (Classes 6 to 8)",
      ageRange: "Ages 11 to 14 Years",
      focus: "Analytical Depth, Leadership & Board Readiness",
      description:
        "Equipping young adolescents with sharp conceptual clarity across Physics, Chemistry, Biology, Advanced Math, Humanities, Python Robotics, Foreign Languages, and civic debate.",
      milestones: [
        "Integrated STEM, Arduino Robotics & Python programming",
        "Model United Nations (MUN) & student leadership councils",
        "National Olympiad mentorship & analytical problem drills",
        "Design thinking projects, wellness & peer mentorship"
      ],
      icon: "award",
      color: "#D15B3B",
      surfaceBg: "#F7E6DF"
    }
  ],

  programs: [
    {
      id: "nursery",
      roman: "I.",
      wing: "Early Childhood",
      name: "Nursery",
      tagline: "First Steps into Lifelong Curiosity",
      age: "3.0 – 4.0 Years",
      timing: "9:00 AM – 12:30 PM",
      cohortSize: "12 Students · 2 Educators + 1 Caregiver",
      curriculum: "Montessori & Reggio Emilia Playway",
      highlights: [
        "Circle time songs & auditory phonemic awareness",
        "Sensory sand, water & natural clay stations",
        "Gross motor soft gymnasium & garden balance beams",
        "Mid-morning warm organic fruit & hydration checks"
      ],
      theme: "ochre"
    },
    {
      id: "kindergarten",
      roman: "II.",
      wing: "Foundational Stage",
      name: "Kindergarten (LKG & UKG)",
      tagline: "Confident Readers & Little Scientists",
      age: "4.0 – 6.0 Years",
      timing: "8:45 AM – 1:15 PM",
      cohortSize: "16 Students · 2 Educators",
      curriculum: "Blended Phonics, Singapore Math & Nature Inquiry",
      highlights: [
        "Reading 150+ decodable & sight vocabulary words",
        "Concrete-to-abstract number bonds & mental arithmetic",
        "Junior makerspace: gears, simple circuits & seed pots",
        "Weekly theatrical drama, music & roller skating"
      ],
      theme: "sage"
    },
    {
      id: "primary",
      roman: "III.",
      wing: "Preparatory Stage",
      name: "Primary Wing (Classes 1 – 5)",
      tagline: "Knowledge Foundations & Creative Expression",
      age: "6.0 – 11.0 Years",
      timing: "8:15 AM – 2:30 PM",
      cohortSize: "22 Students · Dedicated Homeroom Mentor",
      curriculum: "CBSE & Cambridge Primary Skill Standard",
      highlights: [
        "Experiential STEM & Discovery Laboratory modules",
        "Scratch visual coding & logical problem solving",
        "Fluency in English, Hindi & French/German options",
        "Mandatory daily sports coaching & ensemble music"
      ],
      theme: "sky"
    },
    {
      id: "middle",
      roman: "IV.",
      wing: "Middle School",
      name: "Middle School (Classes 6 – 8)",
      tagline: "Critical Thinkers & Future Leaders",
      age: "11.0 – 14.0 Years",
      timing: "8:00 AM – 3:15 PM",
      cohortSize: "24 Students · Subject Specialists",
      curriculum: "CBSE Advanced Inquiry & Design Thinking",
      highlights: [
        "Dedicated Physics, Chemistry & Biology laboratory benches",
        "Python programming, Arduino Robotics & 3D prototyping",
        "Student Council, Editorial Press, Debate & Model UN",
        "National Olympiad mentorship & career workshops"
      ],
      theme: "terracotta"
    }
  ],

  dailySchedule: {
    nurseryKindergarten: [
      {
        time: "08:45 AM",
        phase: "Morning Light",
        title: "Warm Arrival & Sensory Greeting",
        icon: "sun",
        desc: "Gentle welcome at the oak gate, cubby ritual, and calm morning play with wooden puzzles and botanical trays."
      },
      {
        time: "09:15 AM",
        phase: "Community",
        title: "Morning Circle & Rhyme Gathering",
        icon: "users",
        desc: "Welcome songs, weather wheel, calendar observation, and expressive circle storytelling."
      },
      {
        time: "09:45 AM",
        phase: "Literacy",
        title: "Phonics & Language Discovery",
        icon: "book",
        desc: "Tactile sandpaper letters, Jolly Phonics actions, puppet theatre, and early sound blending."
      },
      {
        time: "10:30 AM",
        phase: "Nourishment",
        title: "Wholesome Orchard Snack",
        icon: "coffee",
        desc: "Chef-prepared seasonal fruit bowls, warm organic milk, mindful table manners, and hydration."
      },
      {
        time: "11:00 AM",
        phase: "Outdoor Meadow",
        title: "Gross Motor & Botanical Sand Play",
        icon: "activity",
        desc: "Garden balance beams, tricycles, watering herb beds, and tactile water-and-sand engineering."
      },
      {
        time: "11:45 AM",
        phase: "Numeracy",
        title: "Manipulative Math & Pattern Atelier",
        icon: "grid",
        desc: "Golden bead counting, geometric wooden rods, balance scales, and spatial pattern puzzles."
      },
      {
        time: "12:30 PM",
        phase: "Expression",
        title: "Clay, Music & Safe Dispersal",
        icon: "sparkles",
        desc: "Natural clay sculpting, rhythm percussion, goodbye gratitude circle, and supervised dispersal."
      }
    ],
    primaryMiddle: [
      {
        time: "08:00 AM",
        phase: "Centering",
        title: "Courtyard Assembly & Mindful Focus",
        icon: "sun",
        desc: "Outdoor gathering under the oak, student news bulletin, and 5-minute calm breathing practice."
      },
      {
        time: "08:30 AM",
        phase: "Deep Inquiry",
        title: "Mathematics & Quantitative Logic",
        icon: "compass",
        desc: "Visual concept modeling, collaborative problem solving, and interactive math journals."
      },
      {
        time: "09:45 AM",
        phase: "Humanities",
        title: "Language Arts & World Literature",
        icon: "book",
        desc: "Critical reading circles, rhetoric, creative essays, and bilingual fluency workshops."
      },
      {
        time: "10:45 AM",
        phase: "Refuel",
        title: "Dining Hall & Courtyard Break",
        icon: "coffee",
        desc: "Warm freshly steamed meals in our sunlit dining hall followed by free court chatter."
      },
      {
        time: "11:15 AM",
        phase: "Innovation",
        title: "STEM Lab, Coding & Natural Sciences",
        icon: "cpu",
        desc: "Microscope observation, physics prototypes, Scratch/Python builds, and robotics challenges."
      },
      {
        time: "12:30 PM",
        phase: "Perspectives",
        title: "History, Geography & Civic Debate",
        icon: "globe",
        desc: "Historical role-play, cartography, environmental stewardship, and Socratic seminars."
      },
      {
        time: "01:30 PM",
        phase: "Athletics & Craft",
        title: "Turf Sports & Fine Arts Studios",
        icon: "trophy",
        desc: "Football, 6-lane skating, classical/western acoustics, ceramics kiln, and theatre rehearsal."
      },
      {
        time: "02:30 PM",
        phase: "Mentorship",
        title: "Reflection, Advisory & Clubs",
        icon: "heart",
        desc: "Small-group doubt clearing, reading loft journaling, and afternoon co-curricular societies."
      }
    ]
  },

  academicMetrics: {
    stats: [
      { label: "Enrolled Scholars", value: 1850, suffix: "+", change: "+14% YoY" },
      { label: "Nursery Cohort Ratio", value: 12, prefix: "1:", suffix: "", change: "2 Teachers + Aide" },
      { label: "Foundational Literacy", value: 100, suffix: "%", change: "Ages 4–7 Verified" },
      { label: "Olympiad Honors", value: 240, suffix: "+", change: "Last 3 Years" },
      { label: "Clubs & Sports", value: 28, suffix: "", change: "Daily Co-Curricular" },
      { label: "Parent Trust Index", value: 99.4, suffix: "%", change: "Annual Survey" }
    ],
    resultsComparison: [
      { subject: "English & Phonics", school: 96, benchmark: 74 },
      { subject: "Math & Logic", school: 94, benchmark: 71 },
      { subject: "Science Inquiry", school: 95, benchmark: 73 },
      { subject: "Coding & STEM", school: 92, benchmark: 62 },
      { subject: "Civic Awareness", school: 91, benchmark: 68 },
      { subject: "Arts & Expression", school: 98, benchmark: 76 }
    ],
    ratioDistribution: [
      { tier: "Nursery", ratio: 12, fill: "#E89D16" },
      { tier: "Kindergarten", ratio: 15, fill: "#2F855A" },
      { tier: "Classes 1–3", ratio: 18, fill: "#1D4ED8" },
      { tier: "Classes 4–5", ratio: 20, fill: "#6D28D9" },
      { tier: "Classes 6–8", ratio: 22, fill: "#D15B3B" }
    ],
    growthHistory: [
      { year: "2020", students: 920, applications: 1200 },
      { year: "2021", students: 1080, applications: 1450 },
      { year: "2022", students: 1250, applications: 1780 },
      { year: "2023", students: 1420, applications: 2100 },
      { year: "2024", students: 1610, applications: 2450 },
      { year: "2025", students: 1740, applications: 2780 },
      { year: "2026", students: 1850, applications: 3100 }
    ]
  },

  facilities: [
    {
      code: "F-01",
      title: "Sunlit Smart Classrooms",
      category: "Academic",
      description:
        "Equipped with 4K interactive touch panels, natural circadian daylighting, curved birchwood desks, and hospital-grade HEPA air filtration.",
      features: ["75\" 4K Touch Panels", "Ergonomic Birch Desks", "HEPA Air Purification"],
      tag: "Learning Studios"
    },
    {
      code: "F-02",
      title: "Junior STEM & Robotics Atelier",
      category: "Innovation",
      description:
        "Stocked with LEGO Education sets, micro:bit kits, Arduino benches, and child-safe maker tools for joyful hands-on engineering.",
      features: ["LEGO Education Kits", "Scratch & Python Pods", "Child-Safe Maker Bench"],
      tag: "STEM Lab"
    },
    {
      code: "F-03",
      title: "GPS-Monitored Bus Fleet",
      category: "Safety",
      description:
        "Fully air-conditioned buses covering every city corridor with live satellite telemetry, interior CCTV, and trained female marshals.",
      features: ["Live GPS Parent App", "RFID Boarding Scans", "Female Safety Marshals"],
      tag: "Transit"
    },
    {
      code: "F-04",
      title: "All-Weather Sports Meadow",
      category: "Athletics",
      description:
        "FIFA-certified mini turf for football, synthetic badminton courts, a 6-lane skating oval, and a summer splash play garden.",
      features: ["FIFA Certified Turf", "6-Lane Skating Rink", "Supervised Splash Deck"],
      tag: "Athletics"
    },
    {
      code: "F-05",
      title: "Organic Steam Kitchen & Hall",
      category: "Nutrition",
      description:
        "Paediatric-curated vegetarian breakfast, warm lunches, and orchard snacks prepared fresh in a zero-refined-sugar steam kitchen.",
      features: ["Zero Refined Sugar", "Seasonal Local Produce", "Allergy-Aware Prep"],
      tag: "Nourishment"
    },
    {
      code: "F-06",
      title: "Wonder Treehouse Library",
      category: "Literacy",
      description:
        "Over 12,000 illustrated storybooks, curved timber reading lofts, audio-story booths, and weekly visiting author circles.",
      features: ["12,000+ Curated Books", "Audio Story Booths", "Author Workshops"],
      tag: "Reading Loft"
    }
  ],

  testimonials: [
    {
      parent: "Dr. Ananya & Rohit Sen",
      child: "Parents of Aarav (Class 3) & Myra (Nursery)",
      text: "Little Oak transformed how our children feel about mornings. For Aarav, science means building hydraulic cranes with his own hands; Myra runs onto her school bus beaming every single day.",
      highlight: "Joyful discovery & genuine warmth"
    },
    {
      parent: "Priya & Vikram Malhotra",
      child: "Parents of Kabir (Class 7)",
      text: "The mentorship Kabir receives is extraordinary. When his teachers noticed his love for mathematics, they guided him patiently toward the International Olympiad without ever making him feel pressured.",
      highlight: "Personal mentorship & academic depth"
    },
    {
      parent: "Sarah & David Jenkins",
      child: "Parents of Liam (Kindergarten – UKG)",
      text: "Moving countries made choosing a school daunting. Within six months at Little Oak, Liam went from shy whispers to reading full illustrated stories aloud at dinner.",
      highlight: "Gentle transition & confident literacy"
    }
  ],

  faqs: [
    {
      question: "What is the age criteria for Nursery and Kindergarten admissions?",
      answer:
        "For Nursery, the child should complete 3 years by 31st March of the admission year. For LKG (Junior Kindergarten) 4 years, for UKG (Senior Kindergarten) 5 years, and for Class 1 applicants 6 years."
    },
    {
      question: "How does the school ensure child safety on campus and in transit?",
      answer:
        "We uphold a Zero-Blind-Spot Protocol: 180+ CCTV cameras monitored from our central control desk, police-verified background checks for 100% of staff, RFID campus gates, a full-time paediatric nurse on site, and GPS-tracked buses with female marshals."
    },
    {
      question: "What is the student-to-teacher ratio across wings?",
      answer:
        "In Nursery we guarantee a strict 1:12 ratio (with two credentialed educators and a caregiver per room). Kindergarten keeps 1:15, while Primary and Middle classes never exceed 22–24 scholars."
    },
    {
      question: "Does the school provide fresh meals and snacks?",
      answer:
        "Yes. Our stainless-steel steam kitchen prepares a mid-morning orchard fruit and milk snack plus a warm, freshly cooked vegetarian lunch planned weekly by paediatric nutritionists."
    },
    {
      question: "How do parents stay connected with daily classroom life?",
      answer:
        "Through our Little Oak Parent Chronicle app — delivering classroom photo notes, weekly curriculum logs, live school bus GPS coordinates, attendance confirmations, and one-tap teacher meetings."
    }
  ]
};
