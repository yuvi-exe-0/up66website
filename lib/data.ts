export const siteConfig = {
  name: "UP66 Cafe",
  tagline: "Adding Value To Your Food",
  subtagline: "Fresh Coffee, Delicious Food & Great Memories.",
  description:
    "UP66 Cafe is one of Gyanpur's favourite cafés, serving delicious vegetarian food, handcrafted beverages, and a warm, comfortable atmosphere for friends and family in Bhadohi, Uttar Pradesh.",
  phone: "+91 94157 51866",
  phoneRaw: "919415751866",
  address: {
    line1: "66 Tehsil Road",
    line2: "Gyanpur, Bhadohi",
    line3: "Uttar Pradesh 221304",
    full: "66 Tehsil Road, Gyanpur, Bhadohi, Uttar Pradesh 221304",
  },
  hours: "10:00 AM – 9:00 PM, Daily",
  instagram: "https://instagram.com/up66cafe",
  mapsEmbed:
    "https://www.google.com/maps?q=66+Tehsil+Road,+Gyanpur,+Bhadohi,+Uttar+Pradesh+221304&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=66+Tehsil+Road+Gyanpur+Bhadohi+Uttar+Pradesh+221304",
  rating: 4.3,
  reviewCount: 143,
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit Us", href: "#visit" },
  { label: "Contact", href: "#contact" },
];

export const whyChooseUs = [
  {
    title: "Fresh Ingredients",
    description: "Sourced daily so every plate tastes like it was made just for you.",
    icon: "Leaf",
  },
  {
    title: "Premium Coffee",
    description: "Hand-pulled espresso and slow-brewed blends, crafted with care.",
    icon: "Coffee",
  },
  {
    title: "Hygienic Kitchen",
    description: "Spotless prep spaces and strict food-safety standards, always.",
    icon: "ShieldCheck",
  },
  {
    title: "Family Friendly",
    description: "A warm, welcoming space for kids, friends, and everyone in between.",
    icon: "Users",
  },
  {
    title: "Fast Service",
    description: "Quick, attentive service that never rushes your experience.",
    icon: "Zap",
  },
  {
    title: "Cozy Ambience",
    description: "Warm lighting and comfortable seating built for long conversations.",
    icon: "Sofa",
  },
];

export type MenuItem = {
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
};

export const menuItems: MenuItem[] = [
  {
    name: "Wood-Fired Pizza",
    category: "Pizza",
    description: "Stone-baked, loaded with fresh veggies and melted cheese.",
    price: "₹249 onwards",
    image:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Classic Veg Burger",
    category: "Burger",
    description: "Crisp patty, house sauce, and fresh greens in a soft bun.",
    price: "₹149 onwards",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Creamy Alfredo Pasta",
    category: "Pasta",
    description: "Rich, cheesy sauce tossed with herbs and al-dente pasta.",
    price: "₹199 onwards",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Grilled Sandwich",
    category: "Sandwich",
    description: "Toasted layers of veggies and cheese, grilled to perfection.",
    price: "₹99 onwards",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Signature Coffee",
    category: "Coffee",
    description: "Freshly ground beans, brewed to a rich, aromatic finish.",
    price: "₹89 onwards",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Classic Cold Coffee",
    category: "Cold Coffee",
    description: "Chilled, frothy, and topped with a scoop of ice cream.",
    price: "₹119 onwards",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Fruit Mocktail",
    category: "Mocktails",
    description: "A refreshing blend of fresh fruits, soda, and mint.",
    price: "₹129 onwards",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Paneer Tikka Special",
    category: "Paneer Special",
    description: "Char-grilled paneer marinated in a smoky, spiced yogurt.",
    price: "₹179 onwards",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Crispy Spring Rolls",
    category: "Spring Rolls",
    description: "Golden, crunchy rolls stuffed with a savoury veg filling.",
    price: "₹129 onwards",
    image:
      "https://images.unsplash.com/photo-1548507200-45f6a8f9c1d5?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Chocolate Dessert",
    category: "Desserts",
    description: "A decadent, rich finish to round off your meal sweetly.",
    price: "₹99 onwards",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1200&auto=format&fit=crop",
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop",
    alt: "Cozy cafe interior with warm lighting",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=1000&auto=format&fit=crop",
    alt: "Latte art in a ceramic cup",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=1000&auto=format&fit=crop",
    alt: "Freshly baked pastries on display",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1000&auto=format&fit=crop",
    alt: "Friends enjoying a meal together",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1000&auto=format&fit=crop",
    alt: "Cafe seating area",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1428515613728-6b4607e44363?q=80&w=1000&auto=format&fit=crop",
    alt: "Coffee beans and brewing equipment",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop",
    alt: "Plated pasta dish",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1000&auto=format&fit=crop",
    alt: "Warm cafe ambience at night",
    tall: false,
  },
];

export const testimonials = [
  {
    name: "Ankit Srivastava",
    text: "The paneer tikka and cold coffee combo is unbeatable. UP66 has become our weekend spot every single time.",
    rating: 5,
  },
  {
    name: "Priya Mishra",
    text: "Loved the cozy ambience and quick service. The staff is warm and the food always tastes fresh.",
    rating: 5,
  },
  {
    name: "Rohit Pandey",
    text: "Best cafe in Gyanpur, hands down. The wood-fired pizza is a must-try, and the coffee is genuinely great.",
    rating: 4,
  },
  {
    name: "Sneha Tiwari",
    text: "A perfect family-friendly place. Clean, hygienic, and the mocktails are refreshing on a hot day.",
    rating: 5,
  },
];

export const stats = [
  { label: "Happy Reviews", value: 143, suffix: "+" },
  { label: "Happy Customers", value: 1000, suffix: "+" },
  { label: "Open Daily", value: 10, suffix: "AM–9PM", isTime: true },
  { label: "Premium Vegetarian Cafe", value: 100, suffix: "%", isVeg: true },
];
