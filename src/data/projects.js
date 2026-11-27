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
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}
