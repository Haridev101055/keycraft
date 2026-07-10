require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Category = require("../models/Category");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Review = require("../models/Review");

const slugify = (text) =>
  text.toString().toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-");

const categories = [
  { name: "Keyboards", description: "Full mechanical keyboards, all layouts" },
  { name: "Keycaps", description: "Artisan and GMK keycap sets" },
  { name: "Switches", description: "Linear, tactile, and clicky switches" },
  { name: "Accessories", description: "Wrist rests, cables, deskmats" },
];

const productSeed = (categoryMap) => [
  {
    name: "Aurora TKL",
    description:
      "A tenkeyless mechanical keyboard with a hot-swappable PCB, gasket mount, and a sound profile tuned for a deep, thocky feel.",
    category: categoryMap.Keyboards,
    price: 189,
    compareAtPrice: 219,
    images: [{ url: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800", alt: "Aurora TKL keyboard" }],
    specs: { switchType: "Hot-swap", layout: "TKL", connectivity: "USB-C / Bluetooth", keycapProfile: "Cherry", material: "Aluminum" },
    countInStock: 24,
    featured: true,
  },
  {
    name: "Meridian 65%",
    description: "Compact 65% board with a machined aluminum case and a weighted brass plate for a premium typing feel.",
    category: categoryMap.Keyboards,
    price: 245,
    images: [{ url: "https://images.unsplash.com/photo-1595225476474-63038da0a0e0?w=800", alt: "Meridian 65% keyboard" }],
    specs: { switchType: "Hot-swap", layout: "65%", connectivity: "USB-C", keycapProfile: "OEM", material: "Aluminum + Brass" },
    countInStock: 15,
    featured: true,
  },
  {
    name: "Lowline 60%",
    description: "A minimalist 60% board built for portability without sacrificing build quality.",
    category: categoryMap.Keyboards,
    price: 129,
    images: [{ url: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800", alt: "Lowline 60% keyboard" }],
    specs: { switchType: "Soldered", layout: "60%", connectivity: "USB-C", keycapProfile: "Cherry", material: "Polycarbonate" },
    countInStock: 30,
  },
  {
    name: "Vantage Full-Size",
    description: "Full-size mechanical keyboard with a numpad, RGB underglow, and a south-facing switch layout for keycap compatibility.",
    category: categoryMap.Keyboards,
    price: 159,
    images: [{ url: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800", alt: "Vantage full-size keyboard" }],
    specs: { switchType: "Hot-swap", layout: "Full-size", connectivity: "USB-C", keycapProfile: "OEM", material: "ABS" },
    countInStock: 18,
  },
  {
    name: "Terrain Artisan Keycap Set",
    description: "A 9-key artisan set sculpted with a topographic texture, dye-sublimated for a matte, tactile finish.",
    category: categoryMap.Keycaps,
    price: 79,
    images: [{ url: "https://images.unsplash.com/photo-1631749667554-a71f5c4a02c1?w=800", alt: "Artisan keycap set" }],
    specs: { keycapProfile: "SA", material: "Resin" },
    countInStock: 40,
    featured: true,
  },
  {
    name: "Nightfall GMK Set",
    description: "A 130-key set in deep navy and gunmetal tones with dye-sublimated legends.",
    category: categoryMap.Keycaps,
    price: 135,
    images: [{ url: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800", alt: "Nightfall GMK keycap set" }],
    specs: { keycapProfile: "Cherry", material: "ABS" },
    countInStock: 22,
  },
  {
    name: "Daybreak Pastel Set",
    description: "A soft pastel keycap set with a smooth, satin-finish surface.",
    category: categoryMap.Keycaps,
    price: 99,
    images: [{ url: "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=800", alt: "Daybreak pastel keycap set" }],
    specs: { keycapProfile: "OEM", material: "PBT" },
    countInStock: 28,
  },
  {
    name: "Glacier Linear Switches (x36)",
    description: "Ultra-smooth factory-lubed linear switches with a light 45g actuation force.",
    category: categoryMap.Switches,
    price: 32,
    images: [{ url: "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=800", alt: "Glacier linear switches" }],
    specs: { switchType: "Linear" },
    countInStock: 60,
    featured: true,
  },
  {
    name: "Cobalt Tactile Switches (x36)",
    description: "A crisp tactile bump with a 55g actuation force, great for typing feedback without the click.",
    category: categoryMap.Switches,
    price: 34,
    images: [{ url: "https://images.unsplash.com/photo-1631749667554-a71f5c4a02c1?w=800", alt: "Cobalt tactile switches" }],
    specs: { switchType: "Tactile" },
    countInStock: 55,
  },
  {
    name: "Ember Clicky Switches (x36)",
    description: "A sharp, loud click bar switch for the full retro typewriter experience.",
    category: categoryMap.Switches,
    price: 30,
    images: [{ url: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800", alt: "Ember clicky switches" }],
    specs: { switchType: "Clicky" },
    countInStock: 45,
  },
  {
    name: "Woven Wrist Rest",
    description: "A memory-foam wrist rest with a breathable woven fabric top.",
    category: categoryMap.Accessories,
    price: 25,
    images: [{ url: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800", alt: "Woven wrist rest" }],
    specs: { material: "Memory foam + fabric" },
    countInStock: 50,
  },
  {
    name: "Coiled USB-C Cable",
    description: "A hand-coiled, aviator-connector USB-C cable in a range of colorways.",
    category: categoryMap.Accessories,
    price: 22,
    images: [{ url: "https://images.unsplash.com/photo-1595225476474-63038da0a0e0?w=800", alt: "Coiled USB-C cable" }],
    specs: { connectivity: "USB-C" },
    countInStock: 65,
  },
];

const importData = async () => {
  try {
    await connectDB();

    await Promise.all([
      User.deleteMany(),
      Category.deleteMany(),
      Product.deleteMany(),
      Order.deleteMany(),
      Review.deleteMany(),
    ]);

    await User.create({
      name: "Admin",
      email: "admin@keycraft.dev",
      password: "Admin123!",
      role: "admin",
    });
    const demoUser = await User.create({
      name: "Demo Shopper",
      email: "shopper@keycraft.dev",
      password: "Shopper123!",
      role: "user",
    });

    const createdCategories = await Category.insertMany(
      categories.map((c) => ({ ...c, slug: slugify(c.name) }))
    );
    const categoryMap = Object.fromEntries(
      createdCategories.map((c) => [c.name, c._id])
    );

    const products = productSeed(categoryMap).map((p) => ({
      ...p,
      slug: slugify(p.name),
    }));
    const createdProducts = await Product.insertMany(products);

    await Review.create({
      product: createdProducts[0]._id,
      user: demoUser._id,
      name: demoUser.name,
      rating: 5,
      comment: "Incredible sound profile out of the box. Worth every penny.",
    });
    createdProducts[0].rating = 5;
    createdProducts[0].numReviews = 1;
    await createdProducts[0].save();

    console.log("✅ Data imported successfully");
    console.log("   Admin login: admin@keycraft.dev / Admin123!");
    console.log("   User login:  shopper@keycraft.dev / Shopper123!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Promise.all([
      User.deleteMany(),
      Category.deleteMany(),
      Product.deleteMany(),
      Order.deleteMany(),
      Review.deleteMany(),
    ]);
    console.log("🗑️  Data destroyed");
    process.exit(0);
  } catch (error) {
    console.error("❌ Destroy error:", error);
    process.exit(1);
  }
};

if (process.argv.includes("-d")) {
  destroyData();
} else {
  importData();
}
