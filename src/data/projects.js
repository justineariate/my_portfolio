const tag = (name, logo, darkInvert = false) => ({
  name,
  logo,
  darkInvert,
});

export const projects = [
  {
    slug: "ai-foodfind",
    title: "AI FoodFind",
    tagline:
      "An AI-powered food discovery and ordering app that turns a craving into nearby meal recommendations and a delivery you can track.",
    summary:
      "AI FoodFind is an AI-powered food discovery and ordering application that helps users find meals based on their cravings, discover nearby restaurants, and conveniently order food through an intelligent recommendation system.",
    date: "2026",
    readTime: "4 min read",
    year: "2026",
    status: "Live",
    icon: "food",
    logo: "AI_FOODFIND_LOGO.jpg",
    liveUrl: null,
    repoUrl: null,
    theme: {
      accent: "#419C40",
      accent2: "#2f7d32",
      soft: "#e8f5e9",
      soft2: "#dcfce7",
    },
    tags: [
      tag("Flutter", "/tech/flutter.svg"),
      tag("Dart", "/tech/dart.svg"),
      tag("Firebase", "/tech/firebase.svg"),
      tag("Google Gemini AI", "/tech/googlegemini.svg"),
      tag("Google Places API", "/tech/google.svg"),
      tag("Google Maps API", "/tech/googlemaps.svg"),
    ],
    showcase: {
      appName: "AI FoodFind",
      badge: "Live",
      headline: "What are you craving?",
      caption:
        "Personalised food suggestions, nearby restaurants, and live delivery tracking.",
      nav: ["Discover", "Search", "Nearby", "Orders", "Tracking"],
      metrics: [
        { label: "AI matching", value: "Smart" },
        { label: "Nearby places", value: "24" },
        { label: "Tracking", value: "Live" },
      ],
      panel: {
        title: "Your craving",
        body: "Spicy noodles near you, with delivery in under 30 minutes.",
        chips: ["Gemini AI", "Nearby"],
      },
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        toc: false,
        paragraphs: [
          "AI FoodFind is an AI-powered food discovery and ordering application that helps users find meals based on their cravings, discover nearby restaurants, and conveniently order food through an intelligent recommendation system.",
          "Traditional food discovery applications often require users to browse through numerous restaurants and menus before finding something that suits their preferences. AI FoodFind aims to make that experience easier, smarter, and more convenient.",
        ],
      },
      {
        id: "the-problem",
        title: "The Problem",
        paragraphs: [
          "Finding the right food can sometimes be difficult, especially when users don't know what they want to eat or which nearby restaurants offer the food they are craving.",
          "Traditional food discovery applications often require users to browse through numerous restaurants and menus before finding something that suits their preferences.",
          "AI FoodFind aims to make this experience easier, smarter, and more convenient.",
        ],
      },
      {
        id: "what-it-does",
        title: "What It Does",
        paragraphs: [
          "AI FoodFind is a mobile application designed to improve the way people discover and order food. With AI-powered recommendations and location-based restaurant discovery, users can:",
        ],
        bullets: [
          "AI Food Matching – Get personalised food suggestions based on what they are craving.",
          "Food Search – Search for specific meals and discover available food options.",
          "Nearby Restaurants – Find restaurants and food establishments around their current location.",
          "Food Details – Explore food descriptions, prices, ratings, and available options.",
          "Shopping Cart – Add food items, manage quantities, and review orders.",
          "Order Management – Place orders and monitor their progress.",
          "Delivery Tracking – Follow delivery progress and view the rider's route.",
        ],
      },
      {
        id: "how-the-ai-food-matching-works",
        title: "How the AI Food Matching Works",
        paragraphs: [
          "AI FoodFind uses Google Gemini AI to understand the user's food preferences and requested meals.",
          "When users enter what they want to eat, the AI processes their input and generates relevant food recommendations.",
          "The application then uses location-based services to help users discover nearby places where they can find their desired food.",
        ],
      },
      {
        id: "food-discovery-and-ordering",
        title: "Food Discovery & Ordering",
        paragraphs: [
          "Users can explore recommended meals, search for specific dishes, view food details, and add their selections to their shopping cart.",
          "AI FoodFind also supports ordering from different food sources, making it easier for users to find and purchase the food they want.",
        ],
      },
      {
        id: "delivery-and-order-tracking",
        title: "Delivery & Order Tracking",
        paragraphs: [
          "AI FoodFind provides an order management and delivery workflow that connects customers with delivery riders.",
          "Users can monitor their order status, while riders can manage assigned deliveries and update their progress.",
        ],
      },
      {
        id: "technology-stack",
        title: "Technology Stack",
        type: "stack",
        paragraphs: [
          "AI FoodFind is built with a mobile-first stack for realtime data, location services, and AI-powered recommendations.",
        ],
        bullets: [
          "Flutter & Dart – Mobile application development.",
          "Firebase – Authentication, database, and backend services.",
          "Google Gemini AI – AI-powered food matching and recommendations.",
          "Google Places API – Nearby restaurant and place discovery.",
          "Google Maps API – Location display and delivery route visualization.",
        ],
      },
    ],
  },
  {
    slug: "lowland-attendance-system",
    title: "Lowland Attendance System",
    tagline:
      "A web-based attendance system that replaces manual logbooks with fast time-in/time-out tracking, live monitoring, and clean, exportable reports.",
    summary:
      "Lowland Attendance System is a web-based attendance management system built to replace manual logbooks with an accurate, searchable, and report-ready digital workflow for recording daily attendance.",
    date: "2026",
    readTime: "4 min read",
    year: "2026",
    status: "Completed",
    icon: "scanner",
    logo: null,
    liveUrl: null,
    repoUrl: null,
    theme: {
      accent: "#800000",
      accent2: "#5A0F1A",
      soft: "#f9e7e7",
      soft2: "#f2d4d4",
    },
    tags: [
      tag("PHP", "/tech/php.svg"),
      tag("MySQL", "/tech/mysql.svg"),
      tag("JavaScript", "/tech/javascript.svg"),
      tag("HTML", "/tech/html5.svg"),
      tag("CSS", "/tech/css.svg"),
    ],
    showcase: {
      appName: "Lowland Attendance System",
      badge: "Web & Mobile App",
      headline: "Time in. Time out. Done.",
      caption:
        "Fast attendance tracking with live monitoring and export-ready daily and monthly reports.",
      nav: ["Dashboard", "Employees", "Attendance", "Reports", "Settings"],
      metrics: [
        { label: "Tracking", value: "Live" },
        { label: "Reports", value: "Export" },
        { label: "Records", value: "Secure" },
      ],
      panel: {
        title: "Today's attendance",
        body: "12 present · 2 late · 0 absent",
        chips: ["Auto-total", "CSV"],
      },
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        toc: false,
        paragraphs: [
          "Lowland Attendance System is a web-based attendance management system built to replace manual logbooks with a faster, more accurate digital workflow. It lets people record their time in and time out, while administrators monitor attendance and generate reports from one place.",
          "The goal was simple: make daily attendance effortless to record and easy to understand at a glance — without spreadsheets, handwritten logbooks, or hours of manual tallying.",
        ],
      },
      {
        id: "the-problem",
        title: "The Problem",
        paragraphs: [
          "Paper logbooks and manual sign-in sheets are slow to use and easy to lose. Names are hard to read, timestamps can be edited, and computing late arrivals or total hours means retyping everything into a spreadsheet.",
          "As records pile up, reviewing attendance history or producing a monthly summary becomes a time-consuming chore — and the data is rarely reliable enough to act on.",
        ],
      },
      {
        id: "what-it-does",
        title: "What It Does",
        paragraphs: [
          "The system covers the full attendance workflow, from recording a person's arrival to turning months of records into clear reports. Core features include:",
        ],
        bullets: [
          "Time In / Time Out – One-click attendance with automatically captured timestamps.",
          "Attendance Dashboard – See who is present, late, or absent in real time.",
          "People Records – Manage the list of employees or members and their details.",
          "Late & Absence Detection – Automatically flags late arrivals and missing records.",
          "Attendance History – Browse and search records by person, date, or range.",
          "Reports & Export – Generate daily and monthly summaries ready for export.",
          "Admin Access – Protect management screens with secure login and roles.",
        ],
      },
      {
        id: "how-it-works",
        title: "How It Works",
        paragraphs: [
          "Each person is registered with a unique record in the system. When they time in or out, the system captures the exact timestamp and stores it in the database, removing the need for handwritten entries.",
          "The dashboard reads directly from those records, so totals, late counts, and absences update automatically. Administrators can filter by date range, correct mistakes, and pull a report whenever one is needed.",
        ],
      },
      {
        id: "reporting-and-records",
        title: "Reporting & Records",
        paragraphs: [
          "Attendance data is only useful when it can be reviewed and trusted. The reporting view summarizes daily and monthly attendance into readable totals, with date and person filters to narrow the results.",
          "Because every entry is stored in MySQL rather than on paper, records stay consistent, searchable, and easy to export — making month-end reporting a matter of a few clicks instead of manual counting.",
        ],
      },
      {
        id: "technology-stack",
        title: "Technology Stack",
        type: "stack",
        paragraphs: [
          "Lowland Attendance System is built as a lightweight web application using a familiar PHP and MySQL stack, so it can run on standard shared hosting without extra infrastructure.",
        ],
        bullets: [
          "PHP – Server-side logic, authentication, and report generation.",
          "MySQL – Stores people records and timestamped attendance entries.",
          "JavaScript – Live dashboard updates and form interactions.",
          "HTML & CSS – Responsive, easy-to-read interface for daily use.",
        ],
      },
    ],
  },
  {
    slug: "Living by Faith Community Church",
    title: "Living by Faith Community Church",
    tagline:
      "A responsive Living by Faith Community Church website that brings service schedules, announcements, ministries, and contact details together in one welcoming online home.",
    summary:
      "The Living by Faith Community Church website is a responsive informational site built to give the congregation and visitors a single place to find service schedules, announcements, ministries, and ways to get in touch.",
    date: "2026",
    readTime: "4 min read",
    year: "2026",
    status: "Completed",
    icon: "church",
    logo: "church-logo.jpg",
    liveUrl: null,
    repoUrl: null,
    theme: {
      accent: "#e96e3a",
      accent2: "#d35722",
      soft: "#ffd6c5",
      soft2: "#f2f1ee",
    },
    tags: [
      tag("PHP", "/tech/php.svg"),
      tag("MySQL", "/tech/mysql.svg"),
      tag("JavaScript", "/tech/javascript.svg"),
      tag("HTML", "/tech/html5.svg"),
      tag("Tailwind CSS", "/tech/tailwindcss.svg"),
      tag("Vite", "/tech/vite.svg"),
      tag("React.js", "/tech/react.svg"),
    ],
    showcase: {
      appName: "Living by Faith Community Church",
      badge: "Website",
      headline: "A place to belong.",
      caption:
        "Service schedules, announcements, ministries, and contact details in one welcoming site.",
      nav: ["Home", "About", "Services", "Ministries", "Contact"],
      metrics: [
        { label: "Layout", value: "Responsive" },
        { label: "Sections", value: "6" },
        { label: "Updates", value: "Easy" },
      ],
      panel: {
        title: "This week",
        body: "Sunday service · 9:00 AM",
        chips: ["Schedule", "Announcements"],
      },
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        toc: false,
        paragraphs: [
          "The Living by Faith Community Church website is a responsive website designed to give the church a clear and welcoming online presence. It brings together the information people look for most — service schedules, announcements, ministries, and contact details — in a single, easy-to-navigate place.",
          "The project focused on a warm visual identity, simple navigation, and a layout that works just as well on a phone as it does on a desktop.",
        ],
      },
      {
        id: "the-problem",
        title: "The Problem",
        paragraphs: [
          "Without a central website, church information tends to scatter across group chats and social media posts. Visitors struggle to find service times, and members miss announcements that get buried in a feed.",
          "A simple, well-organized website gives the church a stable home online — one link that answers the most common questions and keeps the congregation informed.",
        ],
      },
      {
        id: "what-it-does",
        title: "What It Does",
        paragraphs: [
          "The site is structured around the pages people actually need, with a consistent header, navigation, and footer across the whole experience:",
        ],
        bullets: [
          "Home – A welcoming landing page with the church's mission and highlights.",
          "About – The church's story, beliefs, and leadership.",
          "Service Schedule – Weekly worship and gathering times in one view.",
          "Announcements & Events – Upcoming activities and important updates.",
          "Ministries – The different groups and ways to get involved.",
          "Contact & Location – Contact details, a message form, and directions.",
        ],
      },
      {
        id: "design-and-experience",
        title: "Design & Experience",
        paragraphs: [
          "The design uses a calm, welcoming color palette, generous spacing, and readable typography to reflect the church's character. Cards and sections keep information scannable instead of overwhelming visitors with long blocks of text.",
          "The layout is mobile-first and responsive, with clear navigation and accessible contrast so the site stays usable for every age group and on any screen size.",
        ],
      },
      {
        id: "keeping-content-fresh",
        title: "Keeping Content Fresh",
        paragraphs: [
          "Announcements and schedules change often, so the content is stored in a database rather than hard-coded into each page. That keeps the site easy to update without redesigning anything.",
          "Separating content from layout means new announcements, events, and service times can be added as they happen, while the design stays consistent across the site.",
        ],
      },
      {
        id: "technology-stack",
        title: "Technology Stack",
        type: "stack",
        paragraphs: [
          "The Living by Faith Community Church website pairs a modern React front end with a PHP and MySQL backend, built and served with Vite for a fast, responsive experience.",
        ],
        bullets: [
          "React.js – Component-based interface for the site's pages and sections.",
          "Vite – Fast development server and optimized production builds.",
          "Tailwind CSS – Utility-first styling for the responsive, accessible layout.",
          "PHP – Page rendering and dynamic content.",
          "MySQL – Stores announcements, events, and schedule details.",
          "JavaScript & HTML – Interactive behavior and semantic markup.",
        ],
      },
    ],
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}
