import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Sprout, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ChevronRight, 
  ChevronDown, 
  ChevronUp, 
  Leaf, 
  TrendingUp, 
  DollarSign, 
  Globe, 
  ArrowRight, 
  Phone, 
  Mail, 
  User, 
  Users, 
  HelpCircle, 
  Images, 
  Target, 
  Award, 
  Droplet, 
  Compass, 
  Search,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import AnimatedCounter from '../components/AnimatedCounter';
import { Breadcrumbs } from '../components/ProfessionalUtilities';

// Define localized content for the entire page to support WWF's bilingual feature set
const LOCALIZED_CONTENT = {
  en: {
    heroTitle: "10,000 Walnut Tree Plantation Initiative",
    heroSub: "Green Waziristan Campaign • Agrarian Sustainability Program",
    heroSummary: "Waziristan Welfare Foundation has launched a large-scale agricultural initiative by planting 10,000 premium walnut seeds on leased land in Waziristan. Our mission is to raise healthy saplings and distribute them free of cost to local families, schools, and farmers, securing sustainable livelihoods and fighting regional climate change.",
    ctaButton: "Support This Project",
    viewTimeline: "View Implementation Timeline",
    
    overviewTitle: "Project Overview & Framework",
    overviewHeading: "Cultivating Self-Reliance in Khyber Pakhtunkhwa",
    overviewText1: "The Walnut Tree Plantation Initiative is a landmark agro-forestry program designed to address economic hardships and environmental degradation in North and South Waziristan. By utilizing fertile yet underutilized land, WWF is cultivating 10,000 high-quality walnut seeds in a controlled nursery environment.",
    overviewText2: "Upon reaching optimal maturity, these saplings will be gifted directly to impoverished households, marginal farmers, rural public schools, and community hubs. This ensures that the long-term cash flow from walnut harvests benefits those who need it most.",
    missionLabel: "Our Mission",
    missionText: "To nurture 10,000 premium walnut trees that empower local farming families, create sustainable cash-crop incomes, and reverse environmental deforestation in the tribal districts.",
    objectivesLabel: "Strategic Objectives",
    objectives: [
      "Distribute 10,000 walnut saplings with zero cost to low-income recipients.",
      "Introduce advanced organic pest-control and drip irrigation training to 200+ local farmers.",
      "Increase regional tree cover to enhance biodiversity and prevent hazardous soil erosion.",
      "Establish a permanent community seed bank to ensure long-term agricultural resilience."
    ],

    whyWalnutTitle: "Why Walnut Trees?",
    whyWalnutSub: "The Perfect Crop for Waziristan's Climate & Economy",
    whyCards: [
      {
        title: "Environmental Benefits",
        desc: "Walnut trees possess deep, robust root systems that bind mountainous soil, preventing devastating landslides and erosion during monsoons. They act as exceptional carbon sinks, restoring regional forest covers.",
        icon: "sprout"
      },
      {
        title: "Economic Benefits",
        desc: "A single mature walnut tree can yield high-value nuts for up to 100 years. This offers a steady, multi-generational cash crop that commands premium prices in national and international wholesale markets.",
        icon: "trend"
      },
      {
        title: "Community Benefits",
        desc: "By gifting saplings to schools and community centers, we foster collaborative agricultural care. Kids learn sustainable farming while securing future funds for public school maintenance.",
        icon: "users"
      }
    ],

    nurseryTitle: "Scientific Nursery Development",
    nurserySub: "Step-by-Step Care from Soil Prep to Distribution",
    nurserySteps: [
      {
  title: "Seed Selection & Preparation",
  desc: "...",
  img: "/images/walnut-seed-selection.jpg"
},
{
  title: "Land Leasing & Preparation",
  desc: "...",
  img: "/images/walnut-land-preparation.jpg"
},
{
  title: "Sowing & Irrigation",
  desc: "...",
  img: "/images/walnut-irrigation.jpg"
},
{
  title: "Growth Monitoring & Auditing",
  desc: "...",
  img: "/images/walnut-growth-monitoring.jpg"
}
    ],

    statsSeeds: "Seeds Planted & Growing",
    statsSaplings: "Expected Free Saplings",
    statsFamilies: "Beneficiary Families",
    statsArea: "Acres Under Nursery",

    timelineTitle: "Project Roadmap & Timeline",
    timelineSub: "A Transparent, Measured Implementation Plan",
    timelineSteps: [
      {
        phase: "Phase 1",
        date: "March - May 2026",
        title: "Initiative Launch & Land Lease",
        desc: "Secured fertile agricultural land on long-term lease. Sourced 10,000 certified high-yield walnut seeds and initiated cold stratification."
      },
      {
        phase: "Phase 2",
        date: "June - July 2026",
        title: "Sowing & Solar Well Setup",
        desc: "Completed primary tillage and bed formation. Sowed all 10,000 seeds. Completed solar micro-sprinkler irrigation commissioning."
      },
      {
        phase: "Phase 3",
        date: "August - Oct 2026",
        title: "Active Nursery Nurturing",
        desc: "Current phase. Ongoing organic pest prevention, manual weeding, moisture regulation, and monthly soil enrichment audits."
      },
      {
        phase: "Phase 4",
        date: "Nov 2026 - Jan 2027",
        title: "Maturity & Recipient Auditing",
        desc: "The saplings enter dormancy. Our community outreach officers verify registered poor families, school grounds, and smallholder farmers."
      },
      {
        phase: "Phase 5",
        date: "Feb - March 2027",
        title: "Free Sapling Distribution",
        desc: "Distribution camps in key towns (Miranshah, Razmak, Makeen, Sararogha). Each recipient receives training guides and organic manure packs."
      }
    ],

    beneficiaryTitle: "Beneficiary Allocation Framework",
    beneficiarySub: "Ensuring Absolute Transparency & Fair Selection",
    beneCards: [
      {
        title: "Target Communities",
        desc: "Priority is given to families registered under provincial welfare databases, low-income smallholder farmers with under 2 acres, public schools with active grounds, and remote community councils.",
        icon: "target"
      },
      {
        title: "Distribution Protocol",
        desc: "Each household is eligible to receive 5 to 10 saplings. This quantity is ideal for backyards or small orchards, providing a powerful cash supplement without overloading family labor resources.",
        icon: "sprout"
      },
      {
        title: "Farmer Training & Support",
        desc: "We supply a simplified Urdu/Pashto illustrated manual on pruning, winter shielding, and soil nutrition. WWF agronomists will perform bi-annual checkups to verify sapling survival rates.",
        icon: "award"
      }
    ],

    galleryTitle: "Project Gallery",
    gallerySub: "Real Field Records & On-Ground Operations",
    galleryItems: [
      { title: "Walnut seed preparation & beds setup", desc: "Our field team laying down the nursery beds", img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800" },
      { title: "Solar water irrigation system", desc: "Micro-sprinklers running on clean, renewable energy", img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800" },
      { title: "Agronomy team inspecting soil pH", desc: "Evaluating soil moisture content and health indices", img: "https://images.unsplash.com/photo-1463123081488-729f51173668?auto=format&fit=crop&q=80&w=800" },
      { title: "Community coordination gathering", desc: "Meeting local tribal elders to brief them on distribution", img: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800" }
    ],

    futureTitle: "Future Goals & Expansion",
    futureSub: "Towards a Truly Green and Sustainable Waziristan",
    futureText: "Our initial target of 10,000 walnut trees is only the baseline. As the nursery infrastructure stabilizes, the Waziristan Welfare Foundation aims to transition this into a self-replicating agricultural cooperative. We seek to incorporate more cash-yielding varieties and expand the geographical reach to the most remote borders of the province.",
    futureGoals: [
      { title: "50,000 Trees Target", desc: "Scale up operations by leasing additional plots in Razmak and Shawal to plant 50,000 mixed olive and walnut trees by 2028." },
      { title: "Local Processing Cooperative", desc: "Establish a central community nut sorting, shelling, and organic cold-press packaging facility to bypass middle-men." },
      { title: "Solar Drip Irrigation Grants", desc: "Directly fund micro-drip solar irrigation kits for 100 poor farmers who successfully keep their gifted trees alive for 1 year." }
    ],

    faqTitle: "Frequently Asked Questions",
    faqSub: "Understand the Operational Details of the Initiative",
    faqs: [
      { q: "Why did WWF choose walnut trees instead of standard seasonal crops?", a: "Seasonal crops provide temporary relief, but trees represent a permanent asset. Walnut trees thrive in Waziristan's temperate alpine climate, consume moderate water, and yield valuable nuts for generations, creating long-term financial security." },
      { q: "How can a local family apply to get free walnut saplings?", a: "Families can register at our regional offices in Miranshah, Makeen, or Sararogha, or apply through local community elders. Selection is based strictly on income, land suitability, and water access to ensure survival." },
      { q: "Where is the leased nursery located, and can I visit it?", a: "The nursery is located on the outskirts of South Waziristan, utilizing a secure, fertile tract of rented agricultural land. We welcome local farmers, donors, and school delegations for educational visits. Please arrange a visit via our contact details." },
      { q: "How is WWF funding the land lease and solar irrigation costs?", a: "This project is funded through voluntary contributions from the Waziristan diaspora, private green grants, and local sponsors. 100% of labeled donations go straight to seed sourcing, land rent, solar equipment, and community manuals." }
    ],

    donateTitle: "Support the Walnut Tree Plantation",
    donateHeading: "Sponsor a Tree, Secure a Family's Future",
    donateText: "Every walnut tree we plant is a living, breathing investment in Waziristan's children. By contributing today, you cover the exact cost of certified seed stratification, soil tillage, solar irrigation water, organic fertilizers, and home delivery of mature saplings.",
    donateCardTitle: "Plantation Sponsoring Rates",
    donateRates: [
      { count: "5 Trees", price: "$25 / PKR 7,000", desc: "Sponsor a small backyard orchard for a poor widow's household." },
      { count: "20 Trees", price: "$100 / PKR 28,000", desc: "Sponsor a sustainable forest patch for a rural primary public school." },
      { count: "100 Trees", price: "$500 / PKR 140,000", desc: "Sponsor a massive, high-yield community plot with solar drip kit." }
    ],
    donateNotice: "To donate, please transfer directly to our transparent HBL Bank Account or contact our program coordinator below. Mark your deposit reference as 'WALNUT PLANTATION'.",

    coordTitle: "Project Coordination Office",
    coordName: "Engr. Najeeb Ullah Khan",
    coordRole: "Director of Programs & Agricultural Outreach",
    coordPhone: "+92 300 1234567",
    coordEmail: "najeeb@waziristanwelfare.org",
    coordOffice: "WWF Agricultural Node Office, Main Bypass Road, Miranshah, North Waziristan, Pakistan",
    coordAvailability: "Available Monday - Friday (09:00 AM - 04:00 PM PKT) for farmer registries and donor audits."
  },
  ur: {
    heroTitle: "10,000 اخروٹ کے درخت لگانے کا منصوبہ",
    heroSub: "سبز وزیرستان مہم • پائیدار زرعی ترقیاتی پروگرام",
    heroSummary: "وزیرستان ویلفیئر فاؤنڈیشن نے وزیرستان میں کرائے پر حاصل کی گئی زرعی زمین پر 10,000 اعلیٰ معیار کے اخروٹ کے بیج لگا کر ایک بڑے پیمانے پر زرعی مہم کا آغاز کیا ہے۔ ہمارا مقصد ان بیجوں سے صحت مند پودے تیار کرنا اور انہیں غریب خاندانوں، مقامی کسانوں اور اسکولوں میں بالکل مفت تقسیم کرنا ہے تاکہ ان کے روزگار کو بہتر بنایا جا سکے اور ماحولیاتی تحفظ کو یقینی بنایا جا سکے۔",
    ctaButton: "اس منصوبے کا حصہ بنیں",
    viewTimeline: "منصوبے کے مراحل اور ٹائم لائن",
    
    overviewTitle: "منصوبے کا جائزہ اور فریم ورک",
    overviewHeading: "خیبر پختونخوا میں خود انحصاری کی کاشت",
    overviewText1: "اخروٹ کی شجرکاری کا یہ منصوبہ شمالی اور جنوبی وزیرستان میں معاشی چیلنجز اور زمین کی زرخیزی کی بحالی کے لیے شروع کیا گیا ہے۔ وزیرستان کی انتہائی زرخیز زمینوں کا بہترین استعمال کرتے ہوئے، ہماری فاؤنڈیشن اخروٹ کے 10,000 بیجوں کی نرسری میں سائنسی بنیادوں پر پرورش کر رہی ہے۔",
    overviewText2: "جب یہ پودے کافی حد تک بڑے اور مضبوط ہو جائیں گے، تو انہیں براہ راست ضرورت مند کسانوں، بیواؤں کے خاندانوں اور مقامی اسکولوں کو تحفے میں دیا جائے گا، تاکہ ان کے ذریعے حاصل ہونے والی آمدنی براہ راست غریب طبقے تک پہنچ سکے۔",
    missionLabel: "ہمارا مشن",
    missionText: "10,000 اعلیٰ نسل کے اخروٹ کے پودے تیار کرنا جو وزیرستان کے کسانوں کو خود کفیل بنائیں، پائیدار آمدنی کے مواقع پیدا کریں اور مقامی جنگلات کی بحالی کا سبب بنیں۔",
    objectivesLabel: "منصوبے کے اہم مقاصد",
    objectives: [
      "بغیر کسی قیمت کے 10,000 اخروٹ کے پودے مستحق خاندانوں میں تقسیم کرنا۔",
      "مقامی کسانوں کو جدید آبپاشی اور قدرتی کھادوں کے استعمال کی تربیت فراہم کرنا۔",
      "جنگلات کے رقبے میں اضافہ کرنا تاکہ زمین کے کٹاؤ اور سیلاب کے خطرات کو کم کیا جا سکے۔",
      "وزیرستان میں طویل مدتی زرعی خود کفالت کے لیے بیجوں کا کمیونٹی بینک قائم کرنا۔"
    ],

    whyWalnutTitle: "اخروٹ کے درخت ہی کیوں؟",
    whyWalnutSub: "وزیرستان کے موسم اور معیشت کے لیے موزوں ترین فصل",
    whyCards: [
      {
        title: "ماحولیاتی فوائد",
        desc: "اخروٹ کے درختوں کی جڑیں زمین میں بہت گہرائی تک جاتی ہیں، جو پہاڑی مٹی کو مضبوطی سے جکڑ لیتی ہیں۔ یہ بارشوں اور برف باری کے دوران مٹی کے کٹاؤ اور لینڈ سلائیڈنگ کو روکنے میں مددگار ثابت ہوتے ہیں۔",
        icon: "sprout"
      },
      {
        title: "معاشی فوائد",
        desc: "ایک بار جب اخروٹ کا درخت جوان ہو جائے، تو یہ 100 سال تک پھل دے سکتا ہے۔ یہ کسانوں کی کئی نسلوں کو پائیدار معاشی تحفظ فراہم کرتا ہے، کیونکہ اخروٹ کی قیمتیں مارکیٹ میں ہمیشہ بہترین رہتی ہیں۔",
        icon: "trend"
      },
      {
        title: "کمیونٹی فوائد",
        desc: "جب اسکولوں میں یہ پودے لگائے جاتے ہیں، تو بچے خود شجرکاری اور ان کی دیکھ بھال سیکھتے ہیں۔ مستقبل میں ان درختوں کی آمدنی اسکولوں کی بہتری اور غریب بچوں کے تعلیمی اخراجات کے لیے استعمال ہوگی۔",
        icon: "users"
      }
    ],

    nurseryTitle: "جدید سائنسی نرسری کی ترقی",
    nurserySub: "بیج کی تیاری سے لے کر پودوں کی تقسیم تک کے مراحل",
    nurserySteps: [
      {
  title: "بیجوں کا انتخاب اور تیاری",
  desc: "ہم نے سرد موسم اور پہاڑی علاقوں کے لیے انتہائی موزوں اور بیماریوں سے پاک بیج حاصل کیے ہیں۔ ان بیجوں کو خاص درجہ حرارت پر تیار کیا گیا تاکہ پودے صحت مند پیدا ہوں۔",
  img: "/images/walnut-seed-selection.jpg"
},
{
  title: "زرعی زمین کا حصول اور تیاری",
  desc: "جنوبی وزیرستان میں ایک زرخیز زرعی زمین طویل مدتی لیز پر حاصل کی گئی۔ مٹی کا معائنہ کرنے کے بعد اس میں قدرتی کھادیں شامل کی گئیں تاکہ مٹی کی زرخیزی بہترین ہو سکے۔",
  img: "/images/walnut-land-preparation.jpg"
},
{
  title: "کاشت کاری اور آبپاشی",
  desc: "بیجوں کو زمین میں مناسب فاصلے اور گہرائی پر لگایا گیا۔ پانی کی بچت اور بہترین نمی برقرار رکھنے کے لیے شمسی توانائی سے چلنے والا مائیکرو اسپرنکلر سسٹم نصب کیا گیا ہے۔",
  img: "/images/walnut-irrigation.jpg"
},
{
  title: "نمو کی نگرانی اور آڈٹ",
  desc: "ہمارے زرعی ماہرین ہفتہ وار بنیادوں پر پودوں کا معائنہ کرتے ہیں۔ پودوں کے پتوں اور جڑوں کی صحت کو برقرار رکھنے کے لیے نیم کے درخت سے بنی قدرتی جراثیم کش ادویات استعمال کی جاتی ہیں۔",
  img: "/images/walnut-growth-monitoring.jpg"
}
    ],

    statsSeeds: "لگائے گئے بیج",
    statsSaplings: "توقع کردہ پودے",
    statsFamilies: "مستفید کسان اور خاندان",
    statsArea: "نرسری کا رقبہ (ایکڑ)",

    timelineTitle: "منصوبے کا روڈ میپ اور ٹائم لائن",
    timelineSub: "انتہائی شفاف اور مرحلہ وار عمل درآمد کا منصوبہ",
    timelineSteps: [
      {
        phase: "پہلا مرحلہ",
        date: "مارچ - مئی 2026",
        title: "منصوبے کا آغاز اور زمین کی لیز",
        desc: "زرخیز زمین طویل مدتی لیز پر حاصل کی گئی۔ اخروٹ کے 10,000 تصدیق شدہ بیج حاصل کیے گئے اور ان کی درجہ حرارت کے مطابق ابتدائی تیاری مکمل کی گئی۔"
      },
      {
        phase: "دوسرا مرحلہ",
        date: "جون - جولائی 2026",
        title: "بیجوں کی بوائی اور سولر کنویں کی تنصیب",
        desc: "زمین کی ہل چلائی اور کیاریاں بنانے کا عمل مکمل ہوا۔ تمام 10,000 بیج لگا دیے گئے۔ شمسی توانائی سے چلنے والے اسپرنکلر سسٹم کو فعال کیا گیا۔"
      },
      {
        phase: "تیسرا مرحلہ",
        date: "اگست - اکتوبر 2026",
        title: "نرسری کی فعال دیکھ بھال اور نمو",
        desc: "موجودہ مرحلہ۔ پودوں کی جڑی بوٹیوں کی تلفی، نمی کا کنٹرول، قدرتی کھادوں کی فراہمی اور ماہرین کے ذریعے باقاعدہ ہفتہ وار معائنہ جاری ہے۔"
      },
      {
        phase: "چوتھا مرحلہ",
        date: "نومبر 2026 - جنوری 2027",
        title: "پودوں کی پختگی اور خاندانوں کا انتخاب",
        desc: "پودے مکمل تیار ہو کر سردی کے پرسکون دور میں داخل ہوں گے۔ ہمارے فیلڈ آفیسرز غریب کسانوں، اسکولوں اور خاندانوں کی تصدیق کا عمل مکمل کریں گے۔"
      },
      {
        phase: "پانچواں مرحلہ",
        date: "فروری - مارچ 2027",
        title: "مفت پودوں کی باقاعدہ تقسیم",
        desc: "میرانشاہ، رزمک، مکین اور سراروگہ میں پودوں کی تقسیم کے کیمپ لگائے جائیں گے۔ ہر کسان کو پودوں کی دیکھ بھال کی معلوماتی کتابچہ بھی فراہم کیا جائے گا۔"
      }
    ],

    beneficiaryTitle: "مستحقین کے انتخاب کا فریم ورک",
    beneficiarySub: "انتہائی شفاف اور منصفانہ طریقہ کار کی ضمانت",
    beneCards: [
      {
        title: "مستفید ہونے والی برادریاں",
        desc: "پہلی ترجیح ان کسانوں کو دی جائے گی جن کی اپنی زمین 2 ایکڑ سے کم ہے، بیوہ خواتین کے سربراہ خاندانوں، اور ایسے سرکاری اسکولوں کو جن کے پاس وافر جگہ موجود ہے۔",
        icon: "target"
      },
      {
        title: "تقسیم کا طریقہ کار",
        desc: "ہر منتخب خاندان کو ان کی زمین کی گنجائش کے مطابق 5 سے 10 پودے تحفے میں دیے جائیں گے۔ یہ تعداد گھر کے پچھواڑے یا چھوٹے باغات کے لیے بہترین ہے جس پر محنت کم لگتی ہے۔",
        icon: "sprout"
      },
      {
        title: "کسانوں کی تربیت اور مدد",
        desc: "ہم کسانوں کو اردو اور پشتو زبان میں تصویری معلوماتی گائیڈ بک فراہم کریں گے۔ وزیرستان ویلفیئر فاؤنڈیشن کے ماہرین سال میں دو بار ان درختوں کی صحت کا جائزہ لیں گے۔",
        icon: "award"
      }
    ],

    galleryTitle: "منصوبے کی تصویری گیلری",
    gallerySub: "فیلڈ کی حقیقی اور تازہ ترین تصاویر",
    galleryItems: [
      { title: "اخروٹ کے بیجوں کی کیاریاں", desc: "ہماری فیلڈ ٹیم نرسری کی تیاری میں مصروف ہے", img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800" },
      { title: "سولر اسپرنکلر آبپاشی کا نظام", desc: "شمسی توانائی پر چلنے والا پانی کا جدید نظام", img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800" },
      { title: "مٹی کی زرخیزی کی جانچ", desc: "ہماری ٹیم کسانوں کی زمین کی پی ایچ کی جانچ کر رہی ہے", img: "https://images.unsplash.com/photo-1463123081488-729f51173668?auto=format&fit=crop&q=80&w=800" },
      { title: "برادری کے بڑوں کا اجلاس", desc: "مقامی مشران کو پودوں کی منصفانہ تقسیم پر بریفنگ دی جا رہی ہے", img: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800" }
    ],

    futureTitle: "مستقبل کے اہداف اور مہم کا پھیلاؤ",
    futureSub: "ایک سرسبز اور خود کفیل وزیرستان کی جانب پیش قدمی",
    futureText: "ہماری شروعات 10,000 اخروٹ کے درختوں سے ہوئی ہے لیکن یہ صرف شروعات ہے۔ جیسے ہی نرسری کا یہ ماڈل کامیاب ہوگا، وزیرستان ویلفیئر فاؤنڈیشن اسے ایک بڑے زرعی کارپوریشن میں بدلنا چاہتی ہے۔ ہم دیگر پھلوں کے پودوں کو بھی شامل کریں گے تاکہ معاشی فوائد کو مزید پھیلایا جا سکے۔",
    futureGoals: [
      { title: "50,000 درختوں کا ہدف", desc: "رزمک اور شوال میں مزید اراضی حاصل کر کے زیتون اور اخروٹ کے 50,000 درختوں کی نرسری قائم کی جائے گی۔" },
      { title: "مقامی مینوفیکچرنگ یونٹ", desc: "اخروٹ کو صاف کرنے، پیک کرنے اور نامیاتی مصنوعات بنانے کے لیے مقامی سطح پر یونٹ قائم کیا جائے گا تاکہ کسانوں کو پوری قیمت مل سکے۔" },
      { title: "سولر ڈرپ آبپاشی گرانٹس", desc: "ان غریب کسانوں کو مفت سولر ڈرپ کٹس دی جائیں گی جو اپنے پودوں کو ایک سال تک کامیابی سے زندہ رکھنے میں کامیاب ہوں گے۔" }
    ],

    faqTitle: "اکثر پوچھے جانے والے سوالات",
    faqSub: "شجرکاری منصوبے کے تفصیلی اور اہم امور کو سمجھیں",
    faqs: [
      { q: "فاؤنڈیشن نے دیگر عام فصلوں کے بجائے اخروٹ کا ہی کیوں انتخاب کیا؟", a: "عام فصلیں عارضی فائدہ دیتی ہیں، لیکن درخت ایک دیرپا سرمایہ ہیں۔ اخروٹ کا درخت وزیرستان کے سرد موسم میں بہت اچھے طریقے سے اگتا ہے، اسے پانی بھی کم چاہیے اور یہ کسانوں کو نسل در نسل منافع دے سکتا ہے۔" },
      { q: "مقامی خاندان پودے حاصل کرنے کے لیے خود کو کیسے رجسٹر کروا سکتے ہیں؟", a: "خاندان میرانشاہ، مکین یا سراروگہ میں ہمارے فیلڈ دفاتر کا دورہ کر سکتے ہیں، یا مقامی مشران کے ذریعے درخواست جمع کروا سکتے ہیں۔ انتخاب کا معیار آمدنی اور مٹی کی زرخیزی پر ہوگا۔" },
      { q: "اخروٹ کی نرسری کہاں واقع ہے اور کیا ہم وہاں جا سکتے ہیں؟", a: "اخروٹ کی نرسری جنوبی وزیرستان کے بیرونی علاقے میں واقع ہے، جہاں فاؤنڈیشن نے زمین کرائے پر لے رکھی ہے۔ ہم کسانوں، طلبہ اور عطیہ دہندگان کے معلوماتی دوروں کا خیرمقدم کرتے ہیں۔" },
      { q: "نرسری کی زمین کے کرائے اور اخراجات کا انتظام کیسے ہو رہا ہے؟", a: "یہ منصوبہ پوری دنیا میں بسنے والے وزیرستان کے مخیر حضرات، نجی زراعتی گرانٹس اور فاؤنڈیشن کے ممبران کے مالی تعاون سے چل رہا ہے۔ تمام تر فنڈز براہ راست نرسری کے کاموں پر خرچ ہوتے ہیں۔" }
    ],

    donateTitle: "اخروٹ شجرکاری مہم کی مدد کریں",
    donateHeading: "ایک درخت لگائیں، کسی خاندان کا مستقبل سنواریں",
    donateText: "ہمارا لگایا ہوا ہر ایک اخروٹ کا درخت وزیرستان کے بچوں کے لیے ایک شاندار تحفہ ہے۔ آج آپ کی چھوٹی سی مدد بیجوں کے حصول، ہل چلانے، مائیکرو آبپاشی، قدرتی کھادوں اور پودوں کی کسانوں تک محفوظ منتقلی کے اخراجات کو پورا کرے گی۔",
    donateCardTitle: "درختوں کی اسپانسرشپ کی تفصیلات",
    donateRates: [
      { count: "5 درخت", price: "$25 / 7,000 روپے", desc: "کسی غریب خاندان یا بیوہ کے گھر کے پچھواڑے کے باغیچے کو اسپانسر کریں۔" },
      { count: "20 درخت", price: "$100 / 28,000 روپے", desc: "کسی دیہی اسکول میں پائیدار شجرکاری اور پھلوں کے پیچ کو اسپانسر کریں۔" },
      { count: "100 درخت", price: "$500 / 140,000 روپے", desc: "سولر آبپاشی کے آلات کے ساتھ کسانوں کی ایک پوری کمیونٹی اراضی کو اسپانسر کریں۔" }
    ],
    donateNotice: "عطیہ کرنے کے لیے، براہ کرم براہ راست ہمارے بینک اکاؤنٹ میں منتقل کریں یا ہمارے کوآرڈینیٹر سے رابطہ کریں۔ ٹرانسفر کے وقت 'WALNUT PLANTATION' کا حوالہ ضرور دیں۔",

    coordTitle: "منصوبے کا کوآرڈینیشن آفس",
    coordName: "انجینئر نجیب اللہ خان",
    coordRole: "ڈائریکٹر پروگرامز اور زرعی آؤٹ ریچ",
    coordPhone: "+92 300 1234567",
    coordEmail: "najeeb@waziristanwelfare.org",
    coordOffice: "ڈبلیو ڈبلیو ایف زرعی سیل، مین بائی پاس روڈ، میرانشاہ، شمالی وزیرستان، پاکستان",
    coordAvailability: "کسانوں کی رجسٹریشن اور عطیہ دہندگان کے لیے پیر تا جمعہ (صبح 09:00 سے شام 04:00 بجے) تک دفتر کھلا رہتا ہے۔"
  }
};

interface WalnutPlantationProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function WalnutPlantation({ onNavigate }: WalnutPlantationProps) {
  const { language } = useApp();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  // Fallback check just in case
  const content = LOCALIZED_CONTENT[language] || LOCALIZED_CONTENT.en;

  // Render correct icon based on key helper
  const renderCardIcon = (iconName: string) => {
    switch (iconName) {
      case 'sprout':
        return <Sprout className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />;
      case 'trend':
        return <TrendingUp className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />;
      case 'users':
        return <Users className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <Leaf className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-3 sm:space-y-4 pb-16 overflow-hidden" id="walnut-plantation-page">
      {/* Compact Page Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-3 space-y-1" id="walnut-hero">
        <Breadcrumbs currentPage="walnut-plantation" onNavigate={onNavigate} />
        <motion.div 
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-1"
        >
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {content.heroTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-normal">
            {content.heroSummary}
          </p>
        </motion.div>
      </div>

      {/* 2. PROJECT OVERVIEW SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="plantation-overview">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Description Column */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest block">
                {content.overviewTitle}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {content.overviewHeading}
              </h2>
            </div>
            
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {content.overviewText1}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {content.overviewText2}
            </p>

            {/* Mission Sub-block */}
            <div className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-2.5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/10 rounded-full blur-2xl"></div>
              <div className="flex items-center gap-2 text-emerald-400">
                <Target className="h-5 w-5 shrink-0" />
                <h4 className="font-extrabold uppercase tracking-wider text-xs">{content.missionLabel}</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                {content.missionText}
              </p>
            </div>
          </motion.div>

          {/* Right Strategic Objectives Column */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-white dark:bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-sm space-y-6"
          >
            <h3 className="font-bold text-slate-900 dark:text-white text-lg border-b border-slate-100 dark:border-slate-800/80 pb-3">
              {content.objectivesLabel}
            </h3>
            <ul className="space-y-4">
              {content.objectives.map((obj, idx) => (
                <li key={`plantation-obj-${idx}`} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 3. WHY WALNUT TREES SECTION */}
      <section className="bg-slate-50 dark:bg-slate-950 py-16 border-y border-slate-200 dark:border-slate-800/80" id="why-walnut">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest">{content.whyWalnutTitle}</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{content.whyWalnutSub}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.whyCards.map((card, idx) => (
              <motion.div
                key={`plantation-why-${idx}`}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-all duration-300 space-y-4"
              >
                <div className="h-12 w-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center shrink-0 border border-emerald-100 dark:border-emerald-900/40">
                  {renderCardIcon(card.icon)}
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">{card.title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. IMPACT STATISTICS (ANIMATED COUNTERS) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="plantation-stats">
        <div className="rounded-2xl bg-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-80 h-80 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
            
            {/* Stat 1 */}
            <div className="pt-6 lg:pt-0">
              <span className="block text-3xl sm:text-4xl md:text-5xl font-black text-emerald-400 mb-2">
                <AnimatedCounter value={10000} formatter={(v) => v.toLocaleString()} />
              </span>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                {content.statsSeeds}
              </span>
            </div>

            {/* Stat 2 */}
            <div className="pt-6 lg:pt-0 lg:pl-4">
              <span className="block text-3xl sm:text-4xl md:text-5xl font-black text-emerald-400 mb-2">
                <AnimatedCounter value={10000} formatter={(v) => v.toLocaleString()} />
              </span>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                {content.statsSaplings}
              </span>
            </div>

            {/* Stat 3 */}
            <div className="pt-6 lg:pt-0 lg:pl-4">
              <span className="block text-3xl sm:text-4xl md:text-5xl font-black text-amber-400 mb-2">
                <AnimatedCounter value={800} formatter={(v) => `${v}+`} />
              </span>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                {content.statsFamilies}
              </span>
            </div>

            {/* Stat 4 */}
            <div className="pt-6 lg:pt-0 lg:pl-4">
              <span className="block text-3xl sm:text-4xl md:text-5xl font-black text-emerald-400 mb-2">
                <AnimatedCounter value={12} />
              </span>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                {content.statsArea}
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* 4. NURSERY DEVELOPMENT STEPS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12" id="nursery-development">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest">{content.nurseryTitle}</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{content.nurserySub}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.nurserySteps.map((step, idx) => (
            <motion.div
              key={`plantation-nursery-${idx}`}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col group"
            >
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                <img
                  src={step.img}
                  alt={step.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 h-7 w-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-xs font-extrabold shadow-sm">
                  0{idx + 1}
                </span>
              </div>
              <div className="p-5 space-y-2.5 flex-1 flex flex-col">
                <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-snug">{step.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. PROJECT TIMELINE */}
      <section className="bg-slate-50 dark:bg-slate-950 py-16 border-y border-slate-200 dark:border-slate-800/80" id="plantation-timeline">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest">{content.timelineTitle}</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{content.timelineSub}</h3>
          </div>

          <div className="relative max-w-3xl mx-auto pl-4 sm:pl-8 before:absolute before:inset-y-0 before:left-1.5 sm:before:left-3.5 before:w-0.5 before:bg-emerald-500/20">
            {content.timelineSteps.map((step, idx) => (
              <div key={`plantation-timeline-${idx}`} className="relative pb-10 last:pb-0 pl-6 sm:pl-10 group">
                {/* Timeline node */}
                <div className="absolute -left-[23px] sm:-left-[15px] top-1.5 h-4 w-4 rounded-full border-2 border-emerald-500 bg-white dark:bg-slate-950 transition-colors group-hover:bg-emerald-500" />
                
                <div className="space-y-2 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs group-hover:border-emerald-500/30 transition-all duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="text-[10px] uppercase font-black tracking-widest text-emerald-500">
                      {step.phase}
                    </span>
                    <span className="text-xs text-slate-400 font-bold">
                      {step.date}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-sm sm:text-base text-slate-950 dark:text-white">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. BENEFICIARY PROGRAM ALLOCATION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12" id="plantation-beneficiary">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest">{content.beneficiaryTitle}</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{content.beneficiarySub}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.beneCards.map((card, idx) => (
            <div
              key={`plantation-bene-${idx}`}
              className="bg-white dark:bg-slate-900/40 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-xs flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  {card.icon === 'target' ? <Target className="h-5 w-5" /> : card.icon === 'award' ? <Award className="h-5 w-5" /> : <Sprout className="h-5 w-5" />}
                </div>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">{card.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. GALLERY SECTION */}
      <section className="bg-slate-50 dark:bg-slate-950 py-16 border-y border-slate-200 dark:border-slate-800/80" id="plantation-gallery">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest">{content.galleryTitle}</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{content.gallerySub}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.galleryItems.map((item, idx) => (
              <motion.div
                key={`plantation-gallery-${idx}`}
                whileHover={{ scale: 1.02 }}
                onClick={() => setZoomImage(item.img)}
                className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xs cursor-zoom-in group"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden relative">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Compass className="h-6 w-6 text-white stroke-[2]" />
                  </div>
                </div>
                <div className="p-4 space-y-1 bg-white dark:bg-slate-900">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">{item.title}</h4>
                  <p className="text-[10px] text-slate-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. FUTURE GOALS & EXPANSION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12" id="plantation-future-goals">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="space-y-2">
              <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest block">
                {content.futureTitle}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {content.futureSub}
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {content.futureText}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {content.futureGoals.map((goal, idx) => (
              <div
                key={`plantation-future-${idx}`}
                className="flex gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs"
              >
                <div className="h-8 w-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 text-xs font-black">
                  {idx + 1}
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{goal.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{goal.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="bg-slate-50 dark:bg-slate-950 py-16 border-y border-slate-200 dark:border-slate-800/80" id="plantation-faq">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest">{content.faqTitle}</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{content.faqSub}</h3>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {content.faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={`plantation-faq-${idx}`}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 dark:text-white transition-colors hover:bg-slate-50 dark:hover:bg-slate-850"
                  >
                    <span className="text-sm sm:text-base">{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-emerald-600" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`faq-ans-${idx}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-800/80 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50/50 dark:bg-slate-900/30">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 11. DONATION CTA */}
      <section className="mx-auto max-w-4xl px-4" id="plantation-donation-cta">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-800 to-teal-900 text-white p-8 sm:p-12 shadow-2xl space-y-8 relative overflow-hidden text-center border border-white/5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="mx-auto h-14 w-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Heart className="h-7 w-7 fill-white/10 text-white" />
          </div>

          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-emerald-300 text-xs font-black uppercase tracking-widest block">
              {content.donateTitle}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              {content.donateHeading}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed font-medium">
              {content.donateText}
            </p>
          </div>

          {/* Sponsoring Rate Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-left">
            {content.donateRates.map((rate, idx) => (
              <div
                key={`plantation-rate-${idx}`}
                className="bg-slate-900/60 border border-white/10 p-5 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase font-black tracking-wider text-emerald-400">Sponsorship</span>
                  <h4 className="text-lg font-black text-white">{rate.count}</h4>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">{rate.desc}</p>
                </div>
                <div className="pt-4 border-t border-white/10 mt-4">
                  <span className="text-xs font-mono font-black text-emerald-400">{rate.price}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-slate-950/40 rounded-2xl border border-white/10 text-xs text-emerald-100/90 leading-relaxed text-center max-w-xl mx-auto">
            {content.donateNotice}
          </div>

          <div className="pt-4 flex justify-center">
            <button
              onClick={() => onNavigate('donate')}
              className="rounded-xl bg-white px-8 py-4 text-xs sm:text-sm font-black text-emerald-900 hover:bg-emerald-50 transition-all shadow-lg"
            >
              See HBL bank transfer details →
            </button>
          </div>
        </div>
      </section>

      {/* 12. PROJECT COORDINATOR INFO */}
      <section className="mx-auto max-w-4xl px-4" id="plantation-coordinator">
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="h-16 w-16 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-100 dark:border-emerald-900/40">
              <User className="h-8 w-8 stroke-[1.5]" />
            </div>
            <div className="space-y-4 flex-1 text-center md:text-left">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 block">{content.coordTitle}</span>
                <h4 className="font-extrabold text-base text-slate-950 dark:text-white mt-1">{content.coordName}</h4>
                <p className="text-xs text-slate-400 font-bold">{content.coordRole}</p>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {content.coordAvailability}
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-bold justify-center md:justify-start">
                <a href={`tel:${content.coordPhone}`} className="inline-flex items-center gap-1.5 text-emerald-600 hover:underline">
                  <Phone className="h-4 w-4" />
                  <span>{content.coordPhone}</span>
                </a>
                <a href={`mailto:${content.coordEmail}`} className="inline-flex items-center gap-1.5 text-emerald-600 hover:underline">
                  <Mail className="h-4 w-4" />
                  <span>{content.coordEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Modal */}
      <AnimatePresence>
        {zoomImage && (
          <div key="zoom-modal-overlay" className="fixed inset-0 z-[10005] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm" onClick={() => setZoomImage(null)}>
            <motion.div
              key={`zoom-modal-box-${zoomImage}`}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-4xl w-full max-h-[85vh] flex justify-center items-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setZoomImage(null)}
                className="absolute top-4 right-4 h-10 w-10 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-slate-800 transition-colors z-10"
              >
                ✕
              </button>
              <img
                src={zoomImage}
                alt="Zoomed field view"
                className="max-w-full max-h-[85vh] object-contain rounded-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
