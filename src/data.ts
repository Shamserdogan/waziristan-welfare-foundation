export interface AmbulanceService {
  id: string;
  name: string;
  location: string;
  shortDesc: string;
  vehicleNo: string;
  driverName: string;
  driverContact: string;
  serviceArea: string[];
  status: 'Available' | 'On Call' | 'Maintenance';
  images: string[];
  stats: {
    tripsThisMonth: number;
    totalPatientsSaved: number;
    responseTimeMins: number;
    runningKm: number;
  };
  dailyUpdates: {
    id: string;
    date: string;
    activity: string;
    patientDetails?: string;
    route?: string;
    status: string;
  }[];
}

export interface ActivityUpdate {
  id: string;
  title: string;
  date: string;
  location: string;
  serviceType: 'Healthcare' | 'Ambulance' | 'Agriculture' | 'Education';
  ambulanceUsed?: string;
  fromLocation?: string;
  toLocation?: string;
  shortDesc: string;
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const FOUNDATION_INFO = {
  name: "Waziristan Welfare Foundation",
  acronym: "WWF",
  tagline: "Serving Humanity, Empowering Waziristan",
  subTagline: "Waziristan Welfare Foundation works for healthcare, agriculture, education and community development.",
  phone: "+92 326 3580008",
  whatsapp: "+92 326 3580008",
  email: "shamserdogan926@gmail.com",
  address: "Quraishi Moor,University Road, D.I.Khan, KP, Pakistan",
  bankDetails: {
    bankName: "Habib Bank Limited (HBL)",
    branch: "Miranshah Branch",
    accountTitle: "Waziristan Welfare Foundation",
    accountNo: "1234-56789012-03",
    iban: "PK72 HABB 0012 3456 7890 1203",
    swiftCode: "HABBPKKX",
  }
};

export const SERVICES_CONTENT = {
  healthcare: {
    title: "Healthcare Services",
    tagline: "Bridging the gap in emergency and basic medical services.",
    description: "Our primary objective is to offer reliable, prompt medical care and support. Due to the unique topography and context of Waziristan, quick medical transit is a lifesaver. We work to facilitate medical support, organize health camps, and operate a responsive ambulance fleet.",
    projects: [
      {
        title: "Emergency Medical Aid Camps",
        desc: "Regular free health checkup camps in remote valleys of South and North Waziristan with free distribution of life-saving medicines."
      },
      {
        title: "Maternal & Child Health Support",
        desc: "Facilitating transport and medical subsidies for pregnant women and newborns to major regional health hubs."
      },
      {
        title: "First-Aid Training Programs",
        desc: "Empowering local youth with standard first-aid and CPR training to act as first responders in emergencies."
      }
    ]
  },
  agriculture: {
    title: "Agriculture Development",
    tagline: "Revitalizing livelihoods through modern, sustainable farming.",
    description: "Waziristan possesses rich land capable of producing premium quality fruits and vegetables. We assist local farmers by introducing high-yield seeds, training on modern farming techniques, setting up irrigation channels, and facilitating market connections.",
    projects: [
      {
        title: "Modern Olive & Fruit Orchards",
        desc: "Distributing high-quality olive, pine, and peach saplings to local farmers along with technical plantation training."
      },
      {
        title: "Water Conservation & Irrigation Channels",
        desc: "Rehabilitating micro-irrigation canals and deploying solar-powered water pumps to solve water shortages."
      },
      {
        title: "Farmer Advisory Services",
        desc: "Linking local landowners with agricultural scientists to enhance soil fertility and control seasonal crop diseases."
      }
    ]
  },
  education: {
    title: "Education Support",
    tagline: "Unlocking potential by removing barriers to quality learning.",
    description: "Education is the most powerful tool for sustainable development. We provide financial assistance, distribute school uniforms and textbooks, upgrade basic school infrastructure, and run scholarship programs for underprivileged students from Waziristan.",
    projects: [
      {
        title: "Waziristan Bright Minds Scholarship",
        desc: "Full and partial funding for talented students to pursue higher education in top Pakistani colleges and universities."
      },
      {
        title: "Primary School Renovation",
        desc: "Restoring basic facilities like solar power, clean drinking water, and standard furniture in rural schools."
      },
      {
        title: "Digital Literacy Initiative",
        desc: "Setting up computer labs and providing foundational digital skills training to youth in major towns."
      }
    ]
  }
};

export const AMBULANCE_SERVICES: AmbulanceService[] = [
  {
    id: "sararogha",
    name: "Tehsil Sararogha Ambulance Service",
    location: "Sararogha, South Waziristan",
    shortDesc: "Serving Sararogha and surrounding mountainous terrains with 24/7 critical emergency response.",
   vehicleNo: "WWF-AMB-01",
driverName: "Musa Khan",
driverContact: "+923351917835",
serviceArea: [
  "Sararogha Town",
  "Spinkai Raghzai",
  "Jandola",
  "Kotkai",
  "Kaniguram Border Area"
],
status: "Available",
images: [
  "/images/sararogha-ambulance.jpg"
],
    stats: {
      tripsThisMonth: 42,
      totalPatientsSaved: 1120,
      responseTimeMins: 18,
      runningKm: 24500
    },
    dailyUpdates: [
      {
        id: "s-1",
        date: "2026-07-20",
        activity: "Emergency patient transfer",
        patientDetails: "Elderly male patient with acute respiratory distress",
        route: "Village Spinkai to DHQ Hospital Tank",
        status: "Completed Successfully"
      },
      {
        id: "s-2",
        date: "2026-07-19",
        activity: "Maternal emergency transit",
        patientDetails: "Pregnant female requiring urgent C-section",
        route: "Sararogha Town to DHQ Hospital D.I. Khan",
        status: "Completed Successfully"
      },
      {
        id: "s-3",
        date: "2026-07-17",
        activity: "Accident response & transport",
        patientDetails: "Two individuals injured in local vehicle slip",
        route: "Sararogha Bypass to Local Health Center",
        status: "Completed Successfully"
      }
    ]
  },
  {
    id: "shawal",
    name: "Tehsil Shawal Ambulance Service",
    location: "Shawal Valley, North/South Waziristan Border",
    shortDesc: "High-altitude ready 4x4 ambulance offering medical transport in Shawal's remote pine-forest regions.",
    vehicleNo: "WWF-AMB-02",
    driverName: "Zahid Wazir",
    driverContact: "+92 300 9876542",
    serviceArea: ["Shawal Valley", "Dattakhel", "Razmak", "Mana Outposts", "Lowara Border"],
    status: "On Call",
    images: [
  "/images/shawal-ambulance.jpeg"
],
    stats: {
      tripsThisMonth: 31,
      totalPatientsSaved: 840,
      responseTimeMins: 25,
      runningKm: 19800
    },
    dailyUpdates: [
      {
        id: "sh-1",
        date: "2026-07-21",
        activity: "Cardiac emergency dispatch",
        patientDetails: "Adult male with symptoms of myocardial infarction",
        route: "Shawal Valley to DHQ Hospital Miranshah",
        status: "In Progress"
      },
      {
        id: "sh-2",
        date: "2026-07-18",
        activity: "Child healthcare emergency",
        patientDetails: "5-year old child with high typhoid fever",
        route: "Mana Village to Miranshah Field Hospital",
        status: "Completed Successfully"
      }
    ]
  },
  {
    id: "makeen",
    name: "Tehsil Makeen Ambulance Service",
    location: "Makeen, South Waziristan",
    shortDesc: "Centrally located fleet service supporting major towns with quick connection to regional hospitals.",
    vehicleNo: "WWF-AMB-03",
    driverName: "Sher Ali Wazir",
    driverContact: "+92 300 9876543",
    serviceArea: ["Makeen Town", "Ladha", "Shakai", "Kaniguram", "Wana Bypass"],
    status: "Available",
   images: [
  "/images/makeen-ambulance.jpeg"
],
    stats: {
      tripsThisMonth: 56,
      totalPatientsSaved: 1450,
      responseTimeMins: 15,
      runningKm: 31200
    },
    dailyUpdates: [
      {
        id: "m-1",
        date: "2026-07-20",
        activity: "Referral transportation",
        patientDetails: "Post-surgery patient follow-up transfer",
        route: "Ladha Village to DHQ Hospital Wana",
        status: "Completed Successfully"
      },
      {
        id: "m-2",
        date: "2026-07-19",
        activity: "Severe burn injury response",
        patientDetails: "Female patient with domestic burn injuries",
        route: "Makeen Town to Burn Center Peshawar",
        status: "Completed Successfully"
      },
      {
        id: "m-3",
        date: "2026-07-16",
        activity: "Fracture trauma transit",
        patientDetails: "Construction worker with leg fracture",
        route: "Makeen Market to Wana Hospital",
        status: "Completed Successfully"
      }
    ]
  }
];

export const DAILY_UPDATES: ActivityUpdate[] = [
  {
    id: "upd-1",
    title: "Critical Cardiac Patient Transferred from Shawal",
    date: "2026-07-21",
    location: "Shawal Valley",
    serviceType: "Ambulance",
    ambulanceUsed: "Tehsil Shawal Ambulance Service",
    fromLocation: "Mana Village, Shawal",
    toLocation: "DHQ Hospital Miranshah",
    shortDesc: "A patient experiencing acute cardiac symptoms was swiftly stabilized and transported through mountainous terrain during heavy rain. Safely arrived within golden hours.",
    image: "/images/shawal-patient-transfer.jpeg"
  },
  {
    id: "upd-2",
    title: "Distribution of Olive Saplings to Waziristan Farmers",
    date: "2026-07-20",
    location: "Makeen & Ladha Villages",
    serviceType: "Agriculture",
    shortDesc: "In our ongoing Green Waziristan Campaign, over 1,200 olive and peach saplings were distributed to 45 local farming families to promote sustainable high-value horticulture.",
    image: "/images/olive-saplings.jpeg"
  },
  {
    id: "upd-3",
    title: "Maternal Health Emergency Safely Responded in Sararogha",
    date: "2026-07-20",
    location: "Sararogha",
    serviceType: "Ambulance",
    ambulanceUsed: "Tehsil Sararogha Ambulance Service",
    fromLocation: "Spinkai Raghzai Village",
    toLocation: "DHQ Hospital Tank",
    shortDesc: "A mother in severe labor distress was transported from her remote home to DHQ Tank. Both mother and newborn are healthy and stable. Our service saved critical hours.",
    image: "/images/patient1-sararogha.jpeg"
  },
  {
    id: "upd-4",
    title: "Higher Education Scholarship Grants Distributed",
    date: "2026-07-18",
    location: "Miranshah",
    serviceType: "Education",
    shortDesc: "WWF awarded fully-funded educational support scholarships to 15 brilliant but underprivileged college students from North and South Waziristan to continue their BS programs.",
    image: "/images/education-scholarship.jpeg"
  },
  {
    id: "upd-5",
    title: "Solar Water Well Commissioned in Remote Shawal Hamlet",
    date: "2026-07-15",
    location: "Shawal Valley Outskirts",
    serviceType: "Agriculture",
    shortDesc: "A newly completed solar-powered water well now provides clean drinking water and secondary small-scale kitchen garden irrigation for 35 mountain households.",
    image: "/images/solar-water-well.png"
  }
];

export const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Ambulance fleet lineup in Miranshah",
    category: "Healthcare",
    image: "/images/gallery-ambulance-fleet.jpeg"
  },
  {
    id: "gal-2",
    title: "Local farmers olive plantation training session",
    category: "Agriculture",
    image: "/images/gallery-olive-training.jpg"
  },
  {
    id: "gal-3",
    title: "Primary school kids receiving books and stationery",
    category: "Education",
    image: "/images/gallery-student-books.jpeg"
  },
  {
    id: "gal-4",
    title: "Medical camp in Sararogha, free medicine checkup",
    category: "Healthcare",
    image: "/images/gallery-medical-camp.jpeg"
  },
  {
    id: "gal-5",
    title: "Irrigation channel rehabilitation project",
    category: "Agriculture",
    image: "/images/gallery-irrigation-project.jpg"
  },
  {
    id: "gal-6",
    title: "Student support scholarships award ceremony",
    category: "Education",
    image: "/images/gallery-scholarship-award.jpeg"
  }
];
export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Irfan Ullah Mehsood",
    role: "President",
    image: "/images/president.jpg",
    bio: "Irfan Ullah Mehsood serves as the President of Waziristan Welfare Foundation, supporting the foundation's mission of community welfare, healthcare services, education support, and sustainable development initiatives."
  },
  {
    name: "Inam Ullah",
    role: "Chairman",
    image: "/images/chairman.jpeg",
    bio: "Inam Ullah serves as the Chairman of Waziristan Welfare Foundation, providing leadership, strategic guidance, and support for humanitarian projects across Waziristan."
  },
  {
    name: "Shams Ud Din",
    role: "Press Secretary",
    image: "/images/press-secretary.jpg",
    bio: "Shams Ud Din serves as the Press Secretary of Waziristan Welfare Foundation, managing communication, media coordination, and public information to highlight the foundation's welfare initiatives."
  }
];

export interface Campaign {
  id: string;
  title: string;
  category: 'Healthcare' | 'Agriculture' | 'Education' | 'Emergency';
  desc: string;
  image: string;
  raised: number;
  goal: number;
  urgency: 'Critical' | 'High' | 'Medium';
}

export interface SuccessStory {
  id: string;
  name: string;
  role: string;
  story: string;
  achievement: string;
  image: string;
  category: 'Patient Saved' | 'Thriving Farmer' | 'Graduate Scholar';
}

export interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  desc: string;
  slots: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  desc: string;
}

export interface AwardItem {
  year: string;
  title: string;
  issuer: string;
  desc: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  fileSize: string;
  fileType: 'PDF' | 'ZIP' | 'DOCX';
  downloads: number;
  category: 'Annual Report' | 'Information Brochure' | 'Financial Audit';
}

export const CAMPAIGNS: Campaign[] = [
  {
    id: "camp-1",
    title: "Green Olive Valley Campaign",
    category: "Agriculture",
    desc: "Distributing 15,000 premium olive saplings, setting up micro-irrigation lines, and delivering technical agronomy training to 200 mountain families to foster cash-crop independence.",
    image: "/images/green-olive-campain.jpeg",
    raised: 18500,
    goal: 25000,
    urgency: "High"
  },
  {
    id: "camp-2",
    title: "Emergency Oxygen & ICU Transport Gear",
    category: "Healthcare",
    desc: "Upfitting our three 4x4 ambulance vehicles with automated digital oxygen concentrators, advanced trauma boards, and infant warmers for long mountain-pass transits.",
    image: "/images/emergency-medical-equipment.jpeg",
    raised: 12400,
    goal: 15000,
    urgency: "Critical"
  },
  {
    id: "camp-3",
    title: "Bright Minds Digital Hubs",
    category: "Education",
    desc: "Establishing three community computer literacy centers in Miranshah, Wana, and Razmak. Providing solar backup, furniture, and BS-prep reference libraries.",
    image: "/images/digital-education-hub.jpeg",
    raised: 9200,
    goal: 18000,
    urgency: "Medium"
  }
];

export const EMERGENCY_APPEAL = {
  title: "Urgent Medical Transits and Winterization Fuel Fund",
  desc: "With heavy monsoon and landslide risks across Shawal and Sararogha passes, fuel costs have tripled. We are appealing for immediate support to guarantee uninterrupted, 24/7 free 4x4 patient rescues. Your emergency gift goes directly into vehicle fuel tanks and life-saving ambulance consumables.",
  raised: 7850,
  goal: 10000,
  urgency: "CRITICAL APPEAL"
};

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "story-1",
    name: "Zaitoon Bibi",
    role: "Mother of Four, Shawal Valley",
    category: "Patient Saved",
    story: "Zaitoon developed dangerous labor complications during an intense midnight snowstorm in Shawal Valley. Main bypass roads were completely blocked. Our 4x4 Shawal Ambulance navigated frozen trails and transported her to DHQ Miranshah within 2 hours. Today, baby Ibrahim is healthy.",
    achievement: "Emergency transport completed in 2.5 hours through heavy snow",
    image: "/images/patient1-shawal.jpg"
  },
  {
    id: "story-2",
    name: "Malik Khan",
    role: "Olive Farmer, Makeen",
    category: "Thriving Farmer",
    story: "Malik struggled with depleted potato crops. WWF provided him with 150 disease-resistant olive saplings and solar drip-irrigation support. Three years later, his organic olive orchard is yielding cold-pressed oil, tripling his household livelihood and funding his children's school fees.",
    achievement: "Tripled annual farming income via premium olive harvesting",
   image: "/images/olive-saplings.jpeg"
  },
  {
    id: "story-3",
    name: "Sajid Wazir",
    role: "WWF Scholar, BS Software Engineering",
    category: "Graduate Scholar",
    story: "Coming from a family of local woodcutters in Sararogha, Sajid had no means to pay university fees. Through the Bright Minds Scholarship, WWF funded his full tuition and hostel expenses at FAST-NUCES Peshawar. He is now a junior developer and mentors other youth from Waziristan.",
    achievement: "Secured software engineering role at a leading technology firm",
    image: "/images/sajid-wazir-scholar-story.jpg"
  }
];

export const TESTIMONIALS = [
  {
    quote: "During emergencies, every single minute is the difference between life and death. The 4x4 ambulance fleet run by Waziristan Welfare Foundation has bridged a critical healthcare gap in our mountainous terrains where standard cars cannot drive.",
    author: "Dr. Fazal-ur-Rehman",
    role: "Senior Medical Officer, DHQ Hospital Miranshah",
    location: "North Waziristan"
  },
  {
    quote: "WWF agronomists didn't just dump seeds; they stood on our fields for months, taught us solar water pump conservation, and linked our olive yield to main Peshawar markets. It's a genuine revolution for local growers.",
    author: "Haji Gulistan",
    role: "President, Farmers Council of South Waziristan",
    location: "Sararogha"
  },
  {
    quote: "My dream of studying computer science would have died in our small village. WWF not only paid my fees but kept checking on my progress. They treated me like their own family.",
    author: "Zarmina Wazir",
    role: "Scholarship Recipient, Peshawar University",
    location: "Razmak"
  }
];

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: "ev-1",
    title: "Free Cardiology & Pediatric Mobile Health Camp",
    date: "Aug 05, 2026",
    time: "09:00 AM - 05:00 PM",
    location: "Government High School, Spinkai Raghzai",
    desc: "Providing free specialized heart screenings, basic maternal checkups, and free pediatric medicines. Five regional consultants are volunteering.",
    slots: 250
  },
  {
    id: "ev-2",
    title: "Olive Orchards Solar Irrigation Workshop",
    date: "Aug 18, 2026",
    time: "10:00 AM - 02:00 PM",
    location: "WWF Agronomy Training Center, Makeen",
    desc: "A hands-on workshop guiding local landowners on setting up low-cost micro solar pumps and controlling seasonal tree scale infections.",
    slots: 60
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "How is Waziristan Welfare Foundation funded, and where does my money go?",
    answer: "We are funded purely by voluntary individual contributions, expatriate donations, and localized community sponsorships. We maintain a zero-administrative-fee policy on dedicated emergency campaigns, meaning 100% of your specified donations go directly into buying medicines, fuel for active ambulances, school books, or olive saplings."
  },
  {
    id: "faq-2",
    question: "Are the emergency ambulance services completely free for everyone?",
    answer: "Yes, absolutely. Our ambulance services are completely free for any medical emergency. Whether it is maternal transport, trauma rescue, or critical referrals to DHQ Hospitals in Miranshah, Wana, Tank, or Peshawar, we cover fuel and driver costs completely so families don't face financial distress during a crisis."
  },
  {
    id: "faq-3",
    question: "How do you select students for the Waziristan Bright Minds Scholarship?",
    answer: "We employ a strict merit-and-needs-based selection system. Applicants must hold a domicile of North/South Waziristan and provide proof of household income. A local education committee evaluates college admission offers and transcripts, prioritizing students from remote villages who have no other financial sponsors."
  },
  {
    id: "faq-4",
    question: "Can I register as a volunteer if I live outside Waziristan?",
    answer: "Yes! We welcome physical volunteers on-ground in Waziristan (for medical camps and sapling plantations) as well as virtual volunteers who assist us in bookkeeping, grant writing, digital literacy mentoring, and report formatting from any part of the world."
  },
  {
    id: "faq-5",
    question: "How does the olive distribution program work?",
    answer: "Local agronomists survey land suitability and water access. Registered farming families receive free premium saplings alongside training. To prevent sapling neglect, our team performs quarterly field monitoring audits to check irrigation, soil treatment, and tree growth."
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "2020",
    title: "The Inception and First Ambulance",
    desc: "Waziristan Welfare Foundation registered with PDMA. Launched the first 4x4 mountain ambulance in Tehsil Sararogha, North/South Waziristan, answering a critical maternal transport gap."
  },
  {
    year: "2022",
    title: "Olive Orchards and Solar Pumps",
    desc: "Launched the Green Waziristan Agriculture node. Distributed 5,000 olive saplings and successfully rehabilitated three damaged gravity-flow mountain irrigation canals."
  },
  {
    year: "2024",
    title: "Bright Minds & Fleet Expansion",
    desc: "Expanded our fleet to three emergency 4x4 vehicles (Sararogha, Shawal, Makeen). Commenced the higher education scholarship fund, sponsoring 25 students in premier Pakistani universities."
  },
  {
    year: "2026",
    title: "Going Digital and Regional Support",
    desc: "Commissioned the first digital school lab. Today, we stand as one of the most trusted community welfare coalitions in the tribal districts, saving over 3,400 patients."
  }
];

export const AWARDS_RECOGNITION: AwardItem[] = [
  {
    year: "2025",
    title: "District Excellence in Humanitarian Action",
    issuer: "KP Provincial Disaster Management Authority (PDMA)",
    desc: "Awarded for outstanding speed and resilience in delivering emergency trauma and maternal patient transports in border regions."
  },
  {
    year: "2024",
    title: "Sustainable Agriculture Community Champion",
    issuer: "Pakistan Agricultural Research Council (PARC)",
    desc: "Recognized for introducing high-yield olive crop practices and restoring micro-irrigation lines in semi-arid zones."
  },
  {
    year: "2023",
    title: "Transparent NGO Governance Certificate",
    issuer: "District Coordination Committee (Waziristan Region)",
    desc: "Granted after an independent fiscal audit verified 100% direct-delivery allocation for local community aid donations."
  }
];

export const REPORTS_DOWNLOADS: DownloadItem[] = [
  {
    id: "dl-1",
    title: "WWF Annual Progress & Impact Report 2025",
    fileSize: "4.8 MB",
    fileType: "PDF",
    downloads: 1240,
    category: "Annual Report"
  },
  {
    id: "dl-2",
    title: "Independent Financial Audit & Balance Sheets 2025",
    fileSize: "2.1 MB",
    fileType: "PDF",
    downloads: 410,
    category: "Financial Audit"
  },
  {
    id: "dl-3",
    title: "Waziristan Olive Farming Advisory Handbook 2026",
    fileSize: "8.4 MB",
    fileType: "PDF",
    downloads: 2150,
    category: "Information Brochure"
  },
  {
    id: "dl-4",
    title: "Emergency Rescue Guidelines & First-Aid Manual",
    fileSize: "3.2 MB",
    fileType: "PDF",
    downloads: 980,
    category: "Information Brochure"
  }
];

export const PARTNERS = [
  { name: "KP Provincial Health Department", logoText: "KPHD", category: "Government" },
  { name: "Pakistan Agricultural Research Council", logoText: "PARC", category: "Research" },
  { name: "Peshawar Medical College (PMC)", logoText: "PMC", category: "Medical" },
  { name: "Pakistan Olive Oil Association", logoText: "POOA", category: "Agricultural" }
];

export const SPONSORS = [
  { name: "Waziristan Diaspora Alliance (UK/USA)", location: "International" },
  { name: "Tawheed Foundation", location: "National" },
  { name: "Indus Trust Network", location: "Regional" },
  { name: "Al-Khair Medical Corporation", location: "Corporate" }
];

