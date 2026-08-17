"use client";

import {
  ArrowRight,
  Bike,
  CalendarCheck,
  Check,
  ChefHat,
  Coffee,
  Facebook,
  Filter,
  Heart,
  Home,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  Moon,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  Trash2,
  Utensils,
  X,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

type Category = {
  id: string;
  label: string;
};

type AddOn = {
  id: string;
  name: string;
  price: number;
};

type MenuItem = {
  id: string;
  category: string;
  name: string;
  description: string;
  price: number;
  image: string;
  veg: boolean;
  badges: string[];
  spicy: number;
  popular: number;
  newest: boolean;
  ingredients: string[];
  addOns: AddOn[];
};

type CartItem = {
  cartId: string;
  item: MenuItem;
  quantity: number;
  addOns: AddOn[];
  instructions: string;
};

type OrderType = "Delivery" | "Takeaway" | "Dine-In";
type PaymentMethod = "UPI" | "UPI ID" | "Net Banking" | "Credit/Debit Card";
type CheckoutStep = "details" | "payment" | "cancelled";
type BookingStep = "form" | "payment" | "success" | "cancelled";

const paymentMethods: PaymentMethod[] = ["UPI", "UPI ID", "Net Banking", "Credit/Debit Card"];

const restaurant = {
  name: "Aurum Table Cafe",
  tagline: "Good Food. Great Moments.",
  address: "123 Main Street, Jaipur, Rajasthan",
  phone: "+91 98765 43210",
  whatsapp: "https://wa.me/919876543210",
  email: "hello@aurumtable.example",
  maps: "https://www.google.com/maps/search/?api=1&query=123+Main+Street+Jaipur+Rajasthan",
  hours: ["Mon-Fri: 8:00 AM - 11:00 PM", "Sat-Sun: 8:00 AM - 12:00 AM"],
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    whatsapp: "https://wa.me/919876543210",
  },
};

const categories: Category[] = [
  { id: "all", label: "All" },
  { id: "breakfast", label: "Breakfast" },
  { id: "starters", label: "Starters" },
  { id: "main", label: "Main Course" },
  { id: "fast", label: "Fast Food" },
  { id: "pizza", label: "Pizza" },
  { id: "burgers", label: "Burgers" },
  { id: "sandwiches", label: "Sandwiches" },
  { id: "bakery", label: "Bakery" },
  { id: "desserts", label: "Desserts" },
  { id: "beverages", label: "Beverages" },
  { id: "coffee", label: "Coffee" },
  { id: "tea", label: "Tea" },
  { id: "shakes", label: "Shakes" },
];

const commonAddOns: AddOn[] = [
  { id: "cheese", name: "Extra Cheese", price: 45 },
  { id: "sauce", name: "Extra Sauce", price: 25 },
  { id: "toppings", name: "Extra Toppings", price: 55 },
  { id: "spicy", name: "Make it Spicy", price: 20 },
];

const menuItems: MenuItem[] = [
  {
    id: "truffle-toast",
    category: "breakfast",
    name: "Truffle Mushroom Toast",
    description: "Sourdough, herbed ricotta, sauteed mushrooms and truffle oil.",
    price: 260,
    image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["Chef's Special", "Popular"],
    spicy: 0,
    popular: 96,
    newest: false,
    ingredients: ["Sourdough", "Mushroom", "Ricotta", "Truffle oil", "Microgreens"],
    addOns: commonAddOns,
  },
  {
    id: "masala-omelette",
    category: "breakfast",
    name: "Masala Cheese Omelette",
    description: "Farm eggs, melted cheese, tomatoes, chilli and coriander.",
    price: 220,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
    veg: false,
    badges: ["Bestseller"],
    spicy: 2,
    popular: 92,
    newest: false,
    ingredients: ["Eggs", "Cheese", "Tomato", "Green chilli", "Coriander"],
    addOns: commonAddOns,
  },
  {
    id: "paneer-tikka",
    category: "starters",
    name: "Smoked Paneer Tikka",
    description: "Charred cottage cheese with hung-curd marinade and mint chutney.",
    price: 320,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["Bestseller", "Spicy"],
    spicy: 3,
    popular: 98,
    newest: false,
    ingredients: ["Paneer", "Yogurt", "Tandoori spices", "Capsicum", "Mint"],
    addOns: commonAddOns,
  },
  {
    id: "chicken-wings",
    category: "starters",
    name: "Firecracker Chicken Wings",
    description: "Crisp wings glazed with house chilli honey and sesame.",
    price: 380,
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=80",
    veg: false,
    badges: ["Spicy", "Popular"],
    spicy: 4,
    popular: 95,
    newest: true,
    ingredients: ["Chicken", "Chilli honey", "Sesame", "Garlic", "Scallions"],
    addOns: commonAddOns,
  },
  {
    id: "butter-paneer",
    category: "main",
    name: "Royal Butter Paneer",
    description: "Creamy tomato gravy, soft paneer cubes and kasuri methi.",
    price: 390,
    image: "https://images.unsplash.com/photo-1631452180775-9ca16d4d88ee?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["Chef's Special"],
    spicy: 2,
    popular: 93,
    newest: false,
    ingredients: ["Paneer", "Tomato", "Butter", "Cream", "Kasuri methi"],
    addOns: commonAddOns,
  },
  {
    id: "chicken-biryani",
    category: "main",
    name: "Dum Chicken Biryani",
    description: "Aromatic basmati rice, saffron, slow-cooked chicken and raita.",
    price: 460,
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=900&q=80",
    veg: false,
    badges: ["Bestseller"],
    spicy: 3,
    popular: 99,
    newest: false,
    ingredients: ["Basmati rice", "Chicken", "Saffron", "Fried onion", "Raita"],
    addOns: commonAddOns,
  },
  {
    id: "peri-fries",
    category: "fast",
    name: "Peri Peri Loaded Fries",
    description: "Crispy fries with cheese sauce, jalapeno and peri peri dust.",
    price: 210,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["Popular"],
    spicy: 3,
    popular: 89,
    newest: false,
    ingredients: ["Potatoes", "Cheese sauce", "Jalapeno", "Peri peri"],
    addOns: commonAddOns,
  },
  {
    id: "margherita",
    category: "pizza",
    name: "San Marzano Margherita",
    description: "Wood-fired crust, basil, mozzarella and rich tomato sauce.",
    price: 420,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["Bestseller"],
    spicy: 1,
    popular: 97,
    newest: false,
    ingredients: ["Pizza dough", "Mozzarella", "Tomato", "Basil", "Olive oil"],
    addOns: commonAddOns,
  },
  {
    id: "bbq-chicken-pizza",
    category: "pizza",
    name: "Smoky BBQ Chicken Pizza",
    description: "Barbecue chicken, smoked mozzarella, onions and peppers.",
    price: 520,
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=900&q=80",
    veg: false,
    badges: ["New"],
    spicy: 2,
    popular: 88,
    newest: true,
    ingredients: ["Chicken", "BBQ sauce", "Mozzarella", "Onion", "Bell pepper"],
    addOns: commonAddOns,
  },
  {
    id: "classic-burger",
    category: "burgers",
    name: "Classic Veg Burger",
    description: "Crispy patty with fresh vegetables and signature sauce.",
    price: 180,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["Bestseller"],
    spicy: 1,
    popular: 94,
    newest: false,
    ingredients: ["Bun", "Veg patty", "Lettuce", "Tomato", "Signature sauce"],
    addOns: commonAddOns,
  },
  {
    id: "nashville-burger",
    category: "burgers",
    name: "Nashville Chicken Burger",
    description: "Crispy chicken, hot glaze, pickles and ranch slaw.",
    price: 340,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    veg: false,
    badges: ["Spicy", "Popular"],
    spicy: 4,
    popular: 96,
    newest: false,
    ingredients: ["Chicken", "Brioche", "Pickles", "Ranch slaw", "Hot glaze"],
    addOns: commonAddOns,
  },
  {
    id: "club-sandwich",
    category: "sandwiches",
    name: "Garden Club Sandwich",
    description: "Triple-layer toast, grilled vegetables, cheese and pesto mayo.",
    price: 240,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["New"],
    spicy: 0,
    popular: 84,
    newest: true,
    ingredients: ["Bread", "Grilled vegetables", "Cheese", "Pesto mayo"],
    addOns: commonAddOns,
  },
  {
    id: "croissant",
    category: "bakery",
    name: "Almond Butter Croissant",
    description: "Flaky croissant filled with almond cream and toasted almonds.",
    price: 190,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["Seasonal"],
    spicy: 0,
    popular: 87,
    newest: true,
    ingredients: ["Butter pastry", "Almond cream", "Almond flakes", "Sugar"],
    addOns: [{ id: "jam", name: "Berry Jam", price: 35 }, { id: "cream", name: "Vanilla Cream", price: 45 }],
  },
  {
    id: "tiramisu",
    category: "desserts",
    name: "Espresso Tiramisu Jar",
    description: "Mascarpone, coffee-soaked sponge and shaved chocolate.",
    price: 260,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["Chef's Special"],
    spicy: 0,
    popular: 91,
    newest: false,
    ingredients: ["Mascarpone", "Espresso", "Sponge", "Cocoa", "Chocolate"],
    addOns: [{ id: "choco", name: "Chocolate Shavings", price: 35 }, { id: "cream", name: "Extra Cream", price: 45 }],
  },
  {
    id: "kombucha",
    category: "beverages",
    name: "Citrus Basil Cooler",
    description: "Fresh orange, basil, lime and sparkling soda over ice.",
    price: 170,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["Seasonal"],
    spicy: 0,
    popular: 82,
    newest: true,
    ingredients: ["Orange", "Basil", "Lime", "Soda", "Ice"],
    addOns: [{ id: "mint", name: "Extra Mint", price: 20 }, { id: "soda", name: "Extra Fizz", price: 20 }],
  },
  {
    id: "flat-white",
    category: "coffee",
    name: "Velvet Flat White",
    description: "Double espresso with micro-foamed milk and caramel notes.",
    price: 180,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["Bestseller"],
    spicy: 0,
    popular: 94,
    newest: false,
    ingredients: ["Espresso", "Milk", "Caramel notes"],
    addOns: [{ id: "shot", name: "Extra Shot", price: 60 }, { id: "oat", name: "Oat Milk", price: 50 }, { id: "vanilla", name: "Vanilla", price: 35 }],
  },
  {
    id: "chai",
    category: "tea",
    name: "Saffron Masala Chai",
    description: "Slow-brewed Assam tea with saffron and warming spices.",
    price: 120,
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["Popular"],
    spicy: 1,
    popular: 90,
    newest: false,
    ingredients: ["Assam tea", "Milk", "Saffron", "Cardamom", "Ginger"],
    addOns: [{ id: "strong", name: "Make Strong", price: 20 }, { id: "saffron", name: "Extra Saffron", price: 40 }],
  },
  {
    id: "berry-shake",
    category: "shakes",
    name: "Berry Cheesecake Shake",
    description: "Mixed berries, cream cheese, vanilla ice cream and crumble.",
    price: 280,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
    veg: true,
    badges: ["New"],
    spicy: 0,
    popular: 86,
    newest: true,
    ingredients: ["Berries", "Cream cheese", "Vanilla ice cream", "Cookie crumble"],
    addOns: [{ id: "cream", name: "Whipped Cream", price: 35 }, { id: "scoop", name: "Extra Scoop", price: 70 }],
  },
];

const gallery = [
  { title: "Wood-fired pizza", type: "Food", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80" },
  { title: "Chef plating mains", type: "Kitchen", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80" },
  { title: "Warm restaurant seating", type: "Ambience", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80" },
  { title: "Signature coffee", type: "Cafe", image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80" },
  { title: "Fresh bakery counter", type: "Bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80" },
  { title: "Dessert craft", type: "Dessert", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80" },
  { title: "Premium burgers", type: "Food", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=80" },
  { title: "Evening exterior", type: "Restaurant", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80" },
];

const reviews = [
  { name: "Riya Sharma", rating: 5, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80", text: "The cafe feels elegant without being stiff. The paneer tikka and flat white were both excellent." },
  { name: "Arjun Mehta", rating: 5, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80", text: "Ordering from the table was smooth and the biryani arrived hot. Great service and ambience." },
  { name: "Naina Kapoor", rating: 5, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80", text: "Desserts are the highlight. The tiramisu jar tasted premium and fresh, not overly sweet." },
  { name: "Kabir Sethi", rating: 4, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80", text: "Loved the modern menu, quick filters, and very thoughtful add-on choices for each dish." },
];

const formatPrice = (value: number) => `₹${value}`;

const baseCartId = (itemId: string) => `${itemId}--`;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function VegMark({ veg }: { veg: boolean }) {
  return (
    <span className={`veg-mark ${veg ? "veg" : "nonveg"}`} aria-label={veg ? "Vegetarian" : "Non vegetarian"}>
      <span />
    </span>
  );
}

function Badge({ children }: { children: string }) {
  return <span className="badge">{children}</span>;
}

function ImageWithFallback({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div className={`image-fallback ${className ?? ""}`}>Image unavailable</div>;
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />;
}

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({ veg: false, nonVeg: false, bestseller: false, newest: false, spicy: false, popular: false });
  const [sort, setSort] = useState("popular");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [detailQty, setDetailQty] = useState(1);
  const [detailAddOns, setDetailAddOns] = useState<AddOn[]>([]);
  const [detailNote, setDetailNote] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>("details");
  const [orderPaymentMethod, setOrderPaymentMethod] = useState<PaymentMethod>("UPI");
  const [orderType, setOrderType] = useState<OrderType>("Delivery");
  const [confirmation, setConfirmation] = useState<{ number: string; items: CartItem[]; total: number; type: OrderType; paymentMethod: PaymentMethod } | null>(null);
  const [toast, setToast] = useState("");
  const [bookingStep, setBookingStep] = useState<BookingStep>("form");
  const [bookingPaymentMethod, setBookingPaymentMethod] = useState<PaymentMethod>("UPI");
  const [lightbox, setLightbox] = useState<(typeof gallery)[number] | null>(null);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, line) => sum + (line.item.price + line.addOns.reduce((a, b) => a + b.price, 0)) * line.quantity, 0);
  const deliveryFee = orderType === "Delivery" && subtotal > 0 ? 40 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + tax;

  const featuredItems = menuItems.filter((item) => item.badges.some((badge) => ["Chef's Special", "Bestseller", "Seasonal", "New"].includes(badge))).slice(0, 4);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    let list = menuItems.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const itemName = item.name.toLowerCase();
      const itemDescription = item.description.toLowerCase();
      const matchesSearch = !normalizedQuery || itemName.includes(normalizedQuery) || itemDescription.includes(normalizedQuery);
      const matchesVeg = !filters.veg || item.veg;
      const matchesNonVeg = !filters.nonVeg || !item.veg;
      const matchesBestseller = !filters.bestseller || item.badges.includes("Bestseller");
      const matchesNewest = !filters.newest || item.newest;
      const matchesSpicy = !filters.spicy || item.spicy >= 3;
      const matchesPopular = !filters.popular || item.popular >= 90;
      return matchesCategory && matchesSearch && matchesVeg && matchesNonVeg && matchesBestseller && matchesNewest && matchesSpicy && matchesPopular;
    });
    list = [...list].sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "new") return Number(b.newest) - Number(a.newest);
      return b.popular - a.popular;
    });
    return list;
  }, [activeCategory, filters, query, sort]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }

  function addToCart(item: MenuItem, quantity = 1, addOns: AddOn[] = [], instructions = "") {
    const key = `${item.id}-${addOns.map((addon) => addon.id).sort().join("-")}-${instructions}`;
    setCartPulse(true);
    setCart((current) => {
      const existing = current.find((line) => line.cartId === key);
      if (existing) {
        return current.map((line) => (line.cartId === key ? { ...line, quantity: line.quantity + quantity } : line));
      }
      return [...current, { cartId: key, item, quantity, addOns, instructions }];
    });
    notify(`${item.name} added to cart`);
  }

  function setItemQuantity(item: MenuItem, nextQuantity: number) {
    const key = baseCartId(item.id);
    const currentQuantity = cart.find((line) => line.cartId === key)?.quantity ?? 0;
    if (nextQuantity > currentQuantity) {
      setCartPulse(true);
    }
    setCart((current) => {
      const existing = current.find((line) => line.cartId === key);
      if (nextQuantity <= 0) {
        return current.filter((line) => line.cartId !== key);
      }
      if (existing) {
        return current.map((line) => (line.cartId === key ? { ...line, quantity: nextQuantity } : line));
      }
      return [...current, { cartId: key, item, quantity: nextQuantity, addOns: [], instructions: "" }];
    });
  }

  function updateQuantity(cartId: string, nextQuantity: number) {
    setCart((current) => current.flatMap((line) => (line.cartId === cartId ? (nextQuantity > 0 ? [{ ...line, quantity: nextQuantity }] : []) : [line])));
  }

  function openDetail(item: MenuItem) {
    setSelectedItem(item);
    setDetailQty(1);
    setDetailAddOns([]);
    setDetailNote("");
  }

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.length) {
      notify("Your cart is empty");
      return;
    }
    setCheckoutStep("payment");
  }

  function payForOrder() {
    setConfirmation({ number: `AT-${Math.floor(10000 + Math.random() * 89999)}`, items: cart, total, type: orderType, paymentMethod: orderPaymentMethod });
    setCart([]);
    setCheckoutOpen(false);
    setCartOpen(false);
    setCheckoutStep("details");
  }

  function cancelOrder() {
    setCheckoutStep("cancelled");
  }

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBookingStep("payment");
    (event.currentTarget as HTMLFormElement).reset();
  }

  function payForBooking() {
    setBookingStep("success");
  }

  function cancelBooking() {
    setBookingStep("cancelled");
  }

  return (
    <main className={`site-shell ${darkMode ? "dark-mode" : ""}`}>
      <Navbar cartCount={cartCount} subtotal={subtotal} darkMode={darkMode} onThemeToggle={() => setDarkMode((current) => !current)} onCart={() => setCartOpen(true)} />
      <MobileNav cartCount={cartCount} cartPulse={cartPulse} onCartPulseEnd={() => setCartPulse(false)} onCart={() => setCartOpen(true)} />

      <section id="home" className="hero-section">
        <div className="hero-copy reveal-up">
          <span className="eyebrow"><Sparkles size={16} /> Cafe, kitchen and online ordering</span>
          <h1>{restaurant.name}</h1>
          <p className="tagline">{restaurant.tagline}</p>
          <p className="hero-text">A polished all-day cafe and restaurant serving specialty coffee, handcrafted bakery, comfort classics and dinner-worthy plates from one warm table.</p>
          <div className="hero-actions">
            <button className="btn primary" onClick={() => scrollToId("menu")}>Order Now <ArrowRight size={18} /></button>
            <button className="btn secondary" onClick={() => scrollToId("menu")}>View Menu</button>
            <button className="btn ghost" onClick={() => scrollToId("book")}>Book a Table</button>
          </div>
          <div className="trust-row" aria-label="Restaurant highlights">
            <span><ChefHat size={18} /> Chef-led kitchen</span>
            <span><Coffee size={18} /> Specialty cafe</span>
            <span><Bike size={18} /> Fast delivery</span>
          </div>
        </div>
        <div className="hero-visual reveal-up delay">
          <ImageWithFallback src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=85" alt="Premium restaurant table with food and coffee" />
          <div className="hero-card floating-card">
            <span>Today&apos;s special</span>
            <strong>Dum Chicken Biryani</strong>
            <small>35 min prep • from ₹460</small>
          </div>
        </div>
      </section>

      <section id="specials" className="section featured-section">
        <SectionIntro kicker="Fresh from the pass" title="Featured and seasonal favorites" text="Fast discovery cards for signature plates, bestsellers, cafe classics and limited specials." />
        <div className="featured-track">
          {featuredItems.map((item) => <FoodCard key={item.id} item={item} quantity={cart.find((line) => line.cartId === baseCartId(item.id))?.quantity ?? 0} onQuantityChange={setItemQuantity} onView={openDetail} featured />)}
        </div>
      </section>

      <section id="menu" className="section menu-section">
        <SectionIntro kicker="Digital menu" title="Explore, filter and order in seconds" text="Search by craving, swipe categories on mobile, customize dishes and check out for dine-in, takeaway or delivery." />
        <div className="menu-tools">
          <label className="search-box">
            <Search size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search burger, coffee, biryani..." aria-label="Search food by name" />
          </label>
          <label className="sort-box">
            Sort
            <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort menu">
              <option value="popular">Popular</option>
              <option value="low">Price Low to High</option>
              <option value="high">Price High to Low</option>
              <option value="new">Newest</option>
            </select>
          </label>
        </div>
        <div className="category-tabs" aria-label="Menu categories">
          {categories.map((category) => (
            <button key={category.id} className={activeCategory === category.id ? "active" : ""} onClick={() => setActiveCategory(category.id)}>{category.label}</button>
          ))}
        </div>
        <div className="filter-panel" aria-label="Menu filters">
          <span><Filter size={16} /> Filters</span>
          {[
            ["veg", "Veg"],
            ["nonVeg", "Non-Veg"],
            ["bestseller", "Bestseller"],
            ["newest", "New"],
            ["spicy", "Spicy"],
            ["popular", "Popular"],
          ].map(([key, label]) => (
            <button key={key} className={filters[key as keyof typeof filters] ? "active" : ""} onClick={() => setFilters((current) => ({ ...current, [key]: !current[key as keyof typeof filters] }))}>{label}</button>
          ))}
        </div>
        {filteredItems.length ? (
          <div className="menu-grid">
            {filteredItems.map((item) => <FoodCard key={item.id} item={item} quantity={cart.find((line) => line.cartId === baseCartId(item.id))?.quantity ?? 0} onQuantityChange={setItemQuantity} onView={openDetail} />)}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={36} />
            <h3>No dishes found</h3>
            <p>Try another search, category or filter.</p>
            <button className="btn secondary" onClick={() => { setQuery(""); setActiveCategory("all"); setFilters({ veg: false, nonVeg: false, bestseller: false, newest: false, spicy: false, popular: false }); }}>Reset menu</button>
          </div>
        )}
      </section>

      <section id="about" className="section about-section">
        <div className="about-image"><ImageWithFallback src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85" alt="Chef preparing premium restaurant food" /></div>
        <div className="about-copy">
          <span className="eyebrow">Our story</span>
          <h2>Built for slow mornings, lively dinners and food worth returning for.</h2>
          <p>Aurum Table blends a specialty cafe with a full-service restaurant kitchen. The result is a day-to-night destination with carefully sourced produce, polished hygiene practices and warm hospitality.</p>
          <div className="quality-grid">
            <span><Check size={18} /> Fresh ingredients</span>
            <span><Check size={18} /> Hygienic kitchen</span>
            <span><Check size={18} /> Chef-tested recipes</span>
            <span><Check size={18} /> Thoughtful service</span>
          </div>
        </div>
      </section>

      <section id="gallery" className="section gallery-section">
        <SectionIntro kicker="Gallery" title="Food and ambience, up close" text="A touch-friendly visual gallery for dishes, interiors, bakery, cafe bar and kitchen moments." />
        <div className="masonry-grid">
          {gallery.map((photo, index) => (
            <button key={photo.title} className={`gallery-card ${index % 3 === 0 ? "tall" : ""}`} onClick={() => setLightbox(photo)} aria-label={`Open ${photo.title} image`}>
              <ImageWithFallback src={photo.image} alt={photo.title} />
              <span>{photo.type}</span>
              <strong>{photo.title}</strong>
            </button>
          ))}
        </div>
      </section>

      <section id="reviews" className="section reviews-section">
        <SectionIntro kicker="Loved by our customers" title="Warm words from recent diners" text="Structured placeholder reviews that can be replaced with verified customer feedback later." />
        <div className="review-track">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-head">
                <ImageWithFallback src={review.image} alt={`${review.name} avatar`} />
                <div><strong>{review.name}</strong><span>{Array.from({ length: review.rating }).map((_, index) => <Star key={index} size={14} fill="currentColor" />)}</span></div>
              </div>
              <p>“{review.text}”</p>
            </article>
          ))}
        </div>
      </section>

      <section id="book" className="section booking-section">
        <div>
          <SectionIntro kicker="Reserve" title="Book a table for your next meal" text="Share your preferred date, time and guest count. Complete a simulated advance deposit to confirm your reservation." />
          <div className="booking-note"><CalendarCheck size={20} /> Best for brunches, date nights, small gatherings and business lunches.</div>
        </div>
        {bookingStep === "form" && (
          <form className="form-card" onSubmit={submitBooking}>
            <label>Name<input required name="name" placeholder="Your name" /></label>
            <label>Phone<input required name="phone" placeholder="Phone number" /></label>
            <label>Email<input required type="email" name="email" placeholder="Email address" /></label>
            <div className="form-row"><label>Guests<input required min="1" type="number" name="guests" placeholder="2" /></label><label>Date<input required type="date" name="date" /></label></div>
            <label>Time<input required type="time" name="time" /></label>
            <label>Special request<textarea name="request" placeholder="Window seat, birthday setup, allergies..." /></label>
            <button className="btn primary" type="submit">Reserve Table</button>
          </form>
        )}
        {bookingStep === "payment" && (
          <div className="form-card">
            <h3>Reservation Deposit</h3>
            <div className="summary-box"><strong>Billing breakdown</strong><span>₹500 Advance Required (₹250 restaurant booking fee + ₹250 credited towards your final food bill).</span><b>Total due now {formatPrice(500)}</b></div>
            <PaymentOptions value={bookingPaymentMethod} onChange={setBookingPaymentMethod} />
            <button className="btn primary full" type="button" onClick={payForBooking}>Pay {formatPrice(500)}</button>
            <button className="btn secondary full" type="button" onClick={cancelBooking}>Cancel Booking</button>
          </div>
        )}
        {bookingStep === "success" && (
          <div className="form-card confirmation">
            <div className="confirm-icon">🎉</div>
            <h3>Table Reserved!</h3>
            <p>Table Reserved! Booking confirmation sent via SMS, WhatsApp, and Email.</p>
            <p>Advance deposit paid via {bookingPaymentMethod}.</p>
            <button className="btn primary" type="button" onClick={() => setBookingStep("form")}>Book Another Table</button>
          </div>
        )}
        {bookingStep === "cancelled" && (
          <div className="form-card confirmation">
            <div className="confirm-icon">✕</div>
            <h3>Booking Cancelled</h3>
            <p>Your table reservation payment was cancelled. No advance deposit has been charged.</p>
            <button className="btn primary" type="button" onClick={() => setBookingStep("form")}>Start Again</button>
          </div>
        )}
      </section>

      <section id="contact" className="section contact-section">
        <div className="contact-card">
          <SectionIntro kicker="Visit us" title="Location and contact" text="Replace these placeholders with the restaurant's verified business information before launch." />
          <div className="contact-list">
            <span><MapPin size={18} /> {restaurant.address}</span>
            <a href={`tel:${restaurant.phone}`}><Phone size={18} /> {restaurant.phone}</a>
            <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
            {restaurant.hours.map((hour) => <span key={hour}>{hour}</span>)}
          </div>
          <div className="contact-actions">
            <a className="btn primary" href={restaurant.maps} target="_blank" rel="noreferrer">Get Directions</a>
            <a className="btn secondary" href={restaurant.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
        <iframe className="map-frame" title="Google Maps placeholder for restaurant location" loading="lazy" src="https://www.google.com/maps?q=Jaipur%20Rajasthan&output=embed" />
      </section>

      <section className="section social-section">
        <SectionIntro kicker="Social" title="Follow the table online" text="Connect Instagram, Facebook and WhatsApp accounts here. Placeholder links are easy to replace." />
        <div className="social-links">
          <a href={restaurant.socials.instagram} target="_blank" rel="noreferrer"><Instagram /> Instagram</a>
          <a href={restaurant.socials.facebook} target="_blank" rel="noreferrer"><Facebook /> Facebook</a>
          <a href={restaurant.socials.whatsapp} target="_blank" rel="noreferrer"><Phone /> WhatsApp</a>
        </div>
        <div className="insta-strip">
          {gallery.slice(0, 6).map((photo) => <ImageWithFallback key={photo.title} src={photo.image} alt={`Instagram style ${photo.title}`} />)}
        </div>
      </section>

      <Footer />

      {selectedItem && (
        <Modal title={selectedItem.name} onClose={() => setSelectedItem(null)}>
          <div className="detail-modal">
            <ImageWithFallback src={selectedItem.image} alt={selectedItem.name} />
            <div className="detail-copy">
              <div className="detail-title"><VegMark veg={selectedItem.veg} /><span>{formatPrice(selectedItem.price)}</span></div>
              <p>{selectedItem.description}</p>
              <div className="ingredients"><strong>Ingredients</strong>{selectedItem.ingredients.join(" • ")}</div>
              <div className="spice">Spice level: {"🌶".repeat(selectedItem.spicy) || "Mild"}</div>
              <Quantity value={detailQty} onChange={setDetailQty} />
              <div className="addons">
                <strong>Customize add-ons</strong>
                {selectedItem.addOns.map((addon) => (
                  <label key={addon.id}>
                    <input type="checkbox" checked={detailAddOns.some((item) => item.id === addon.id)} onChange={(event) => setDetailAddOns((current) => event.target.checked ? [...current, addon] : current.filter((item) => item.id !== addon.id))} />
                    <span>{addon.name}</span><em>+{formatPrice(addon.price)}</em>
                  </label>
                ))}
              </div>
              <label className="note-field">Special instructions<textarea value={detailNote} onChange={(event) => setDetailNote(event.target.value)} placeholder="No onion, extra crisp, allergies..." /></label>
              <button className="btn primary full" onClick={() => { addToCart(selectedItem, detailQty, detailAddOns, detailNote); setSelectedItem(null); }}>
                Add to Cart • {formatPrice((selectedItem.price + detailAddOns.reduce((a, b) => a + b.price, 0)) * detailQty)}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {cartOpen && <CartDrawer cart={cart} orderType={orderType} setOrderType={setOrderType} subtotal={subtotal} tax={tax} deliveryFee={deliveryFee} total={total} onClose={() => setCartOpen(false)} onQty={updateQuantity} onCheckout={() => { setCheckoutStep("details"); setCheckoutOpen(true); }} />}

      {checkoutOpen && (
        <Modal title="Checkout" onClose={() => setCheckoutOpen(false)}>
          {checkoutStep === "details" && (
            <form className="checkout-form" onSubmit={submitOrder}>
              <div className="order-type-tabs">{(["Delivery", "Takeaway", "Dine-In"] as OrderType[]).map((type) => <button type="button" key={type} className={orderType === type ? "active" : ""} onClick={() => setOrderType(type)}>{type}</button>)}</div>
              <label>Name<input required placeholder="Your name" /></label>
              <label>Phone<input required placeholder="Phone number" /></label>
              {orderType === "Delivery" && <><label>Address<textarea required placeholder="Full delivery address" /></label><label>Landmark<input required placeholder="Nearby landmark" /></label><label>Instructions<input placeholder="Optional instructions" /></label></>}
              {orderType === "Takeaway" && <label>Pickup time<input required type="time" /></label>}
              {orderType === "Dine-In" && <label>Table number / booking info<input required placeholder="Table 5 or booking name" /></label>}
              <div className="summary-box"><strong>Order summary</strong><span>Subtotal {formatPrice(subtotal)}</span><span>Delivery {formatPrice(deliveryFee)}</span><span>Tax {formatPrice(tax)}</span><b>Total {formatPrice(total)}</b></div>
              <button className="btn primary full" type="submit">Continue to Payment</button>
            </form>
          )}
          {checkoutStep === "payment" && (
            <div className="checkout-form">
              <h3>Payment Method</h3>
              <PaymentOptions value={orderPaymentMethod} onChange={setOrderPaymentMethod} />
              <div className="summary-box"><strong>Amount payable</strong><span>Order type {orderType}</span><span>Payment method {orderPaymentMethod}</span><b>Total {formatPrice(total)}</b></div>
              <button className="btn primary full" type="button" onClick={payForOrder}>Pay {formatPrice(total)}</button>
              <button className="btn secondary full" type="button" onClick={cancelOrder}>Cancel Order</button>
            </div>
          )}
          {checkoutStep === "cancelled" && (
            <div className="checkout-form confirmation">
              <div className="confirm-icon">✕</div>
              <h3>Order Cancelled</h3>
              <p>Your order payment was cancelled. No payment has been collected.</p>
              <button className="btn primary" type="button" onClick={() => setCheckoutStep("details")}>Return to Checkout</button>
            </div>
          )}
        </Modal>
      )}

      {confirmation && (
        <Modal title="Order Confirmed!" onClose={() => setConfirmation(null)}>
          <div className="confirmation">
            <div className="confirm-icon">🎉</div>
            <h3>Order Confirmed! Your order details have been sent via SMS and WhatsApp.</h3>
            <p>Order number <strong>{confirmation.number}</strong></p>
            <p>{confirmation.type} • Estimated time {confirmation.type === "Delivery" ? "40-50 min" : "20-30 min"}</p>
            <p>Paid via {confirmation.paymentMethod}</p>
            <div className="summary-box">{confirmation.items.map((line) => <span key={line.cartId}>{line.quantity}x {line.item.name}</span>)}<b>Total {formatPrice(confirmation.total)}</b></div>
            <p>Need help? Call {restaurant.phone}</p>
            <button className="btn primary" onClick={() => { setConfirmation(null); scrollToId("home"); }}>Back to Home</button>
          </div>
        </Modal>
      )}

      {lightbox && <Modal title={lightbox.title} onClose={() => setLightbox(null)}><ImageWithFallback src={lightbox.image} alt={lightbox.title} className="lightbox-image" /></Modal>}
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}

function Navbar({ cartCount, subtotal, darkMode, onThemeToggle, onCart }: { cartCount: number; subtotal: number; darkMode: boolean; onThemeToggle: () => void; onCart: () => void }) {
  const links = ["Home", "Menu", "About", "Gallery", "Specials", "Reviews", "Contact"];
  return (
    <header className="navbar">
      <button className="brand" onClick={() => scrollToId("home")}><span>AT</span>{restaurant.name}</button>
      <nav aria-label="Primary navigation">{links.map((link) => <button key={link} onClick={() => scrollToId(link.toLowerCase())}>{link}</button>)}</nav>
      <div className="nav-actions"><button className="book-link" onClick={() => scrollToId("book")}>Book a Table</button><button className="order-link" onClick={() => scrollToId("menu")}>Order Now</button><button className="theme-toggle" onClick={onThemeToggle} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}>{darkMode ? <Sun size={18} /> : <Moon size={18} />}</button><button className="cart-pill" onClick={onCart}><ShoppingBag size={18} /> {cartCount} items • {formatPrice(subtotal)}</button></div>
    </header>
  );
}

function MobileNav({ cartCount, onCart }: { cartCount: number; onCart: () => void }) {
  return (
    <div className="mobile-nav" aria-label="Mobile navigation">
      <button onClick={() => scrollToId("home")}><Home size={18} />Home</button>
      <button onClick={() => scrollToId("menu")}><MenuIcon size={18} />Menu</button>
      <button className="order-mobile" onClick={onCart}><ShoppingBag size={19} />Cart {cartCount}</button>
      <button onClick={() => scrollToId("book")}><CalendarCheck size={18} />Book</button>
      <button onClick={() => scrollToId("contact")}><Phone size={18} />Contact</button>
    </div>
  );
}

function SectionIntro({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return <div className="section-intro"><span className="eyebrow">{kicker}</span><h2>{title}</h2><p>{text}</p></div>;
}

function FoodCard({ item, quantity, onQuantityChange, onView, featured = false }: { item: MenuItem; quantity: number; onQuantityChange: (item: MenuItem, quantity: number) => void; onView: (item: MenuItem) => void; featured?: boolean }) {
  return (
    <article className={`food-card ${featured ? "featured" : ""}`}>
      <button className="food-image" onClick={() => onView(item)} aria-label={`View details for ${item.name}`}><ImageWithFallback src={item.image} alt={item.name} />{item.badges[0] && <Badge>{item.badges[0]}</Badge>}</button>
      <div className="food-body">
        <div className="food-heading"><h3>{item.name}</h3><VegMark veg={item.veg} /></div>
        <p>{item.description}</p>
        <div className="food-meta"><strong>{formatPrice(item.price)}</strong><span>{item.popular}% liked</span></div>
        <div className="food-actions"><button className="btn mini secondary" onClick={() => onView(item)}>Customize</button>{quantity > 0 ? <Quantity value={quantity} min={0} onChange={(value) => onQuantityChange(item, value)} /> : <button className="btn mini primary" onClick={() => onQuantityChange(item, 1)}>Add</button>}</div>
      </div>
    </article>
  );
}

function Quantity({ value, onChange, min = 1 }: { value: number; onChange: (value: number) => void; min?: number }) {
  return <div className="quantity"><button onClick={() => onChange(Math.max(min, value - 1))} type="button"><Minus size={16} /></button><span>{value}</span><button onClick={() => onChange(value + 1)} type="button"><Plus size={16} /></button></div>;
}

function PaymentOptions({ value, onChange }: { value: PaymentMethod; onChange: (value: PaymentMethod) => void }) {
  return (
    <div className="order-type-tabs" aria-label="Payment method">
      {paymentMethods.map((method) => (
        <button type="button" key={method} className={value === method ? "active" : ""} onClick={() => onChange(method)}>{method}</button>
      ))}
    </div>
  );
}

function CartDrawer({ cart, orderType, setOrderType, subtotal, tax, deliveryFee, total, onClose, onQty, onCheckout }: { cart: CartItem[]; orderType: OrderType; setOrderType: (type: OrderType) => void; subtotal: number; tax: number; deliveryFee: number; total: number; onClose: () => void; onQty: (cartId: string, quantity: number) => void; onCheckout: () => void }) {
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={(event) => event.stopPropagation()} aria-label="Shopping cart">
        <div className="drawer-head"><h2>Your Cart</h2><button onClick={onClose} aria-label="Close cart"><X /></button></div>
        <div className="order-type-tabs">{(["Delivery", "Takeaway", "Dine-In"] as OrderType[]).map((type) => <button key={type} className={orderType === type ? "active" : ""} onClick={() => setOrderType(type)}>{type}</button>)}</div>
        {cart.length ? <div className="cart-lines">{cart.map((line) => <div className="cart-line" key={line.cartId}><ImageWithFallback src={line.item.image} alt={line.item.name} /><div><strong>{line.item.name}</strong><span>{line.addOns.map((addon) => addon.name).join(", ") || "No add-ons"}</span><Quantity value={line.quantity} onChange={(value) => onQty(line.cartId, value)} /></div><div className="line-price"><b>{formatPrice((line.item.price + line.addOns.reduce((a, b) => a + b.price, 0)) * line.quantity)}</b><button onClick={() => onQty(line.cartId, 0)} aria-label={`Remove ${line.item.name}`}><Trash2 size={16} /></button></div></div>)}</div> : <div className="empty-state small"><ShoppingBag size={32} /><h3>Cart is empty</h3><p>Add dishes from the menu to begin your order.</p></div>}
        <div className="summary-box"><span>Subtotal {formatPrice(subtotal)}</span><span>Delivery {formatPrice(deliveryFee)}</span><span>Tax {formatPrice(tax)}</span><b>Total {formatPrice(total)}</b></div>
        <button className="btn primary full" disabled={!cart.length} onClick={onCheckout}>Checkout</button>
      </aside>
    </div>
  );
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section className="modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head"><h2>{title}</h2><button onClick={onClose} aria-label="Close modal"><X /></button></div>
        {children}
      </section>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div><button className="brand footer-brand" onClick={() => scrollToId("home")}><span>AT</span>{restaurant.name}</button><p>A premium cafe and restaurant website experience focused on discovery, reservations and online ordering.</p></div>
      <div><h3>Quick Links</h3>{["Home", "Menu", "About", "Gallery", "Contact"].map((link) => <button key={link} onClick={() => scrollToId(link.toLowerCase())}>{link}</button>)}</div>
      <div><h3>Ordering</h3><button onClick={() => scrollToId("menu")}>Order Online</button><button onClick={() => scrollToId("book")}>Book a Table</button></div>
      <div><h3>Contact</h3><p>{restaurant.address}</p><p>{restaurant.phone}</p><p>{restaurant.email}</p><p>{restaurant.hours[0]}</p></div>
      <div><h3>Social</h3><a href={restaurant.socials.instagram}>Instagram</a><a href={restaurant.socials.facebook}>Facebook</a><a href={restaurant.socials.whatsapp}>WhatsApp</a></div>
      <small>© 2026 {restaurant.name}. All Rights Reserved.</small>
    </footer>
  );
}
