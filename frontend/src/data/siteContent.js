/**
 * ALL public website content lives here.
 *
 * Everything below was collected from the original website
 * https://sudhaninfotech.com/ (and /digital.html). Wording is preserved.
 * Images are loaded directly from the original site (hotlinked), so the real
 * assets are used without copying them. To host them yourself, download the
 * files and change the `IMG` base URL below.
 *
 * Anything that could NOT be retrieved is marked with  MISSING:  so it is easy
 * to find and fill in (search this file for "MISSING").
 */

const IMG = "https://sudhaninfotech.com/images/";
export const img = (file) => encodeURI(IMG + file);

export const company = {
  name: "Sudhan Infotech Pvt Ltd",
  shortName: "S Infotech",
  established: 2019,
  tagline:
    "Transforming ideas into powerful digital solutions that drive growth and innovation",
  footerTagline: "Empowering businesses with innovative technology solutions since 2019.",
  logo: img("2feda302-8b62-45db-aa49-3e7453da8145.jpg"), // the logo shown in the original footer
  heroImage: img("IT.jpg"),
  poweredBy: [
    { name: "Startup India", image: img("startup india.png") },
    { name: "Startup TN", image: img("startup tn.png") },
  ],
};

export const contact = {
  branchOffice: {
    label: "Branch Office",
    address:
      "B.O: 143, 2nd Floor, Fareed & Faseel Mall, New Bus Stand Road, Thiruthuraipoondi-614713, Thiruvarur",
    phone: "+91 9940691232",
  },
  headOffice: {
    label: "Head Office",
    address:
      "Second Floor, Spencer Plaza Complex, Shop No. 37, Anna Salai, Satya Murthy Nagar, Teynampet, Chennai, Tamil Nadu-600002",
    phone: "+91 9025329186",
  },
  hrEmail: "hr@sudhaninfotech.com",
  hrPhone: "+91 9025329186",
  mainPhone: "+91 9940691232",
  // Digits only, with country code, as used by https://wa.me/ links.
  whatsappNumber: "919025329186",
  hours: [
    { days: "Monday - Saturday", time: "9:00 AM - 6:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3924.6272856969377!2d79.63344731479055!3d10.52645699248056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a55463d2d5e9c8d%3A0x9f1012d54f7a868a!2sThiruthuraipoondi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1652345678901!5m2!1sen!2sin",
};

export const socialLinks = [
  { name: "Facebook", url: "https://www.facebook.com/sinfotech.chennai" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/108078206/admin/page-posts/published/" },
  { name: "Instagram", url: "https://www.instagram.com/sinfotechofficial/?hl=en" },
  { name: "WhatsApp", url: "https://wa.me/+919025329186" },
  { name: "Google", url: "https://www.google.com/search?q=sudhan+infotech" },
];

export const aboutText = {
  intro:
    "S Infotech is a leading web design and development company, Established in 2019 dedicated to providing businesses of all sizes with high-quality, custom-built websites that help them succeed online.",
  body:
    "Our dedicated professionals bring deep industry knowledge and technical expertise to every project, ensuring that our clients stay ahead in the fast-moving digital world.",
  quote: "Bridging innovation and excellence – S Infotech, where your success begins.",
  // MISSING: the original site has no mission / vision text. Add here when supplied.
  mission: null,
  vision: null,
  // MISSING: the original site shows animated counters (Years of Experience, Projects Completed,
  // Expert Professionals, Global Clients) whose real values could not be retrieved (they load as "0+").
  // They are intentionally NOT displayed until the company supplies verified numbers.
  achievements: [],
};

export const services = [
  {
    title: "Software Development",
    image: img("software-development.jpg"),
    description: "Custom software solutions designed to streamline operations and enhance productivity.",
  },
  {
    title: "E-Commerce",
    image: img("e-commerce.jpg"),
    description: "Your E-Commerce Website Experts — Custom solutions for growing your digital business.",
  },
  {
    title: "Social Media Management",
    image: img("social-media.jpg"),
    description: "We specialize in managing and updating social media accounts for public figures.",
  },
  {
    title: "Search Engine Optimization",
    image: img("seo.jpg"),
    description:
      "Improving a website's visibility in organic search engine results through optimization.",
  },
  {
    title: "Mobile App Development",
    image: img("mobile.jpg"),
    description: "Enhancing user experience with custom mobile applications and tracking systems.",
  },
  {
    title: "Digital Marketing",
    image: img("digital.jpg"),
    description:
      "Promoting products, services, or brands through digital channels to reach consumers.",
  },
];

export const portfolio = [
  { title: "Univercell Mobile", image: img("Screenshot 2025-07-21 085639 - Edited.png") },
  { title: "Sudhan Mobiles", image: img("Screenshot 2025-07-23 083949.png") },
  { title: "APJ", image: img("9f00ac38-b134-4fa3-9384-964e140c9676.jpg") },
  { title: "Anjana Kitchen", image: img("Screenshot 2025-07-24 154705.png") },
  { title: "Gandhi", image: img("Screenshot 2025-07-24 150211.png") },
  { title: "Hungry Indian", image: img("Screenshot 2025-07-24 150248.png") },
];

export const projectsWeBuildFor = {
  intro: "We develop websites and digital solutions for colleges, startups, and local businesses.",
  items: [
    {
      title: "College Projects",
      image: img("college.jpg"),
      description: "College websites, student portals, internship systems, and more.",
    },
    {
      title: "Local Business Websites",
      image: img("local-bussiness.jpg"),
      description: "Websites for shops, hotels, salons, and agencies with SEO support.",
    },
    {
      title: "Startup Solutions",
      image: img("startup.jpg"),
      description: "Complete digital setup including website, branding, and presence.",
    },
  ],
};

export const testimonials = [
  {
    quote:
      "S Infotech transformed our business with their innovative cloud solutions. Their team's expertise and dedication made all the difference.",
    name: "AZ Digital World",
    location: "Singapore",
    initials: "AZ",
  },
  {
    quote:
      "The mobile app developed by S Infotech has significantly improved our customer engagement. Their attention to detail is unmatched.",
    name: "Univercell",
    location: "Singapore",
    initials: "U",
  },
  {
    quote:
      "Excellent work for my company website. They provided the website quickly and fast. I loved the design and functionality.",
    name: "Sudhan Mobiles",
    location: "Chennai",
    initials: "S",
  },
];

export const internship = {
  intro:
    "Our internship program is designed to provide students, graduates, and aspiring professionals with valuable industry experience through real-time projects. Participants will work on live projects under the guidance of experienced mentors.",
  highlights: [
    {
      title: "Real-Time Projects",
      image: img("real-time.jpg"),
      description: "Work on live, industry-relevant projects that make a real impact and build your portfolio.",
    },
    {
      title: "Expert Mentorship",
      image: img("expert.jpg"),
      description: "Receive guidance from experienced professionals invested in your growth and success.",
    },
    {
      title: "Professional Internship",
      image: img("internship.jpg"),
      description:
        "Gain practical industry experience through real-time projects, professional guidance, and hands-on learning.",
    },
  ],
  galleryIntro: "Glimpses of our internship program — learning, building, and growing together.",
  gallery: [
    { title: "Team Collaboration", image: img("internship1.jpeg") },
    { title: "Hands-on Coding", image: img("internship2.jpeg") },
    { title: "Mentorship Sessions", image: img("internship3.jpeg") },
    { title: "Workspace", image: img("internship4.jpeg") },
    { title: "Presentations", image: img("internship5.jpeg") },
  ],
};

export const digitalMarketing = {
  title: "Digital Marketing & Social Media Services",
  intro:
    "Complete digital solutions to grow your brand online — smart content, powerful branding, and performance-driven Meta ads.",
  aboutHeading: "About Our Service",
  about: "We help businesses grow online through social media strategy, content creation, and Meta Ads.",
  homeSummary:
    "We help small businesses and local brands build a strong online presence through content creation, social media management, and results-driven Meta ads.",
  services: [
    {
      title: "Social Media Management",
      image: img("social.jpg"),
      homeDescription: "Complete Instagram & Facebook management including posting, engagement, and reports.",
      description: "We fully manage your Instagram & Facebook presence.",
      points: [
        "Consistent posting & brand strategy",
        "Follower growth & audience engagement",
        "Performance insights every month",
      ],
    },
    {
      title: "Content Creation",
      image: img("content.jpg"),
      homeDescription: "High-quality posts, reels, and branding graphics designed to boost your brand identity.",
      description: "We create posts, reels, videos, and branded graphics.",
      points: ["Brand-aligned visuals", "High-quality static & motion posts", "Fully managed workflow"],
    },
    {
      title: "Paid Advertising Services",
      image: img("paid.jpg"),
      homeDescription: "ROI-focused marketing campaigns that drive real results.",
      description: "ROI-focused marketing campaigns that drive real results.",
      points: ["Targeted Meta Campaigns", "High-intent Google Ads", "Engaging YouTube Promotions"],
    },
  ],
  whyChooseUs: [
    "Tailored Strategies",
    "Creative + Performance Focus",
    "Transparent Reporting",
    "Affordable Plans",
  ],
  packages: [
    {
      name: "Starter Plan",
      points: ["8 posts/month", "FB + Instagram", "Profile optimization", "Basic engagement", "Monthly report"],
      note: "Best for new local businesses.",
    },
    {
      name: "Player Plan",
      points: [
        "12 posts/month",
        "FB + Instagram + TikTok",
        "Meta ads management",
        "Community replies",
        "Monthly insights",
      ],
      note: "Perfect for scaling your brand.",
    },
    {
      name: "All-Rounder Plan",
      points: [
        "16+ posts/month",
        "All major platforms",
        "Advanced Meta Ads",
        "DM & community handling",
        "Deep analytics",
      ],
      note: "Best for serious business growth.",
    },
  ],
  ctaHeading: "Let’s Grow Your Business",
  ctaText: "Book your free consultation — we’ll plan the perfect strategy.",
};

/**
 * MISSING: the original website has NO team / staff information.
 * The Our Team page shows a clearly labelled notice. Add real people here
 * (name, role, photo) once the company supplies them.
 */
export const team = [];
