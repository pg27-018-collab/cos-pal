import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import bcrypt from 'bcryptjs';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || 'file:./dev.db',
});
const prisma = new PrismaClient({ adapter });

const CATEGORIES = [
  {
    name: "Men's Clothing",
    slug: 'mens-clothing',
    description: 'Architectural silhouettes, structured outerwear, and refined everyday tailoring.',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#EAE4DC',
  },
  {
    name: "Women's Clothing",
    slug: 'womens-clothing',
    description: 'Fluid draping, sculptural knitwear, and contemporary luxury essentials.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#E4DFF0',
  },
  {
    name: 'Streetwear',
    slug: 'streetwear',
    description: 'Oversized proportions, heavyweight organic jersey, and kinetic urban layers.',
    image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#DCE8F5',
  },
  {
    name: 'Formal & Tailored',
    slug: 'formal-wear',
    description: 'Future-forward suiting engineered with breathable Japanese wool blends.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#E5E7EB',
  },
  {
    name: 'Luxury Fashion',
    slug: 'luxury-fashion',
    description: 'Limited-edition runway pieces crafted from Italian cashmere and silk.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#F3EFEA',
  },
  {
    name: 'Sneakers & Footwear',
    slug: 'sneakers-footwear',
    description: '3D-knitted runners, sculptural leather boots, and high-rebound soles.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#DCEFE3',
  },
  {
    name: 'Smart Wearables',
    slug: 'smart-wearables',
    description: 'Next-gen biometric watches, titanium rings, and audio eyewear.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#DBEAFE',
  },
  {
    name: 'Bags & Accessories',
    slug: 'bags-accessories',
    description: 'Minimalist leather totes, modular crossbodies, and titanium eyewear.',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#E8E2D9',
  },
];

const BRANDS = [
  { name: 'COS PAL Atelier', slug: 'cos-pal-atelier', description: 'In-house avant-garde flagship label', origin: 'Mumbai / Milan' },
  { name: 'KINETIK Lab', slug: 'kinetik-lab', description: 'Technical outerwear & performance streetwear', origin: 'Tokyo' },
  { name: 'AURA Studio', slug: 'aura-studio', description: 'Minimalist womenswear & fluid tailoring', origin: 'Paris' },
  { name: 'NOIRVANA', slug: 'noirvana', description: 'Monochrome luxury & sculptural silhouettes', origin: 'Berlin' },
  { name: 'VELO TECH', slug: 'velo-tech', description: 'Biometric smart wearables & connected fashion', origin: 'Zurich' },
  { name: 'SOLARIS Milan', slug: 'solaris-milan', description: 'Italian leather goods & eyewear', origin: 'Milan' },
  { name: 'MONOFORM', slug: 'monoform', description: 'Architectural essentials & organic cotton', origin: 'Copenhagen' },
  { name: 'TERRA & CO', slug: 'terra-co', description: 'Sustainable footwear & natural textiles', origin: 'Bengaluru' },
  { name: 'CHRONOS X', slug: 'chronos-x', description: 'Precision horology & smart chronographs', origin: 'Geneva' },
  { name: 'LUMEN', slug: 'lumen', description: 'Future-forward streetwear & graphic capsules', origin: 'Seoul' },
];

const PRODUCT_TEMPLATES = [
  // Men's Clothing
  { name: 'Obsidian Tech Trench Coat', cat: 'mens-clothing', brand: 'cos-pal-atelier', price: 24999, disc: 19999, col: 'Future Formals', model: 'jacket', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80', mat: '3-Layer Japanese Ripstop Nylon' },
  { name: 'Sandstone Merino Overshirt', cat: 'mens-clothing', brand: 'monoform', price: 8999, disc: 7499, col: 'Minimal Essentials', model: 'jacket', img: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80', mat: '100% Extra-Fine Merino Wool' },
  { name: 'Charcoal Pleated Wide Trousers', cat: 'mens-clothing', brand: 'noirvana', price: 7999, disc: null, col: 'Minimal Essentials', model: null, img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80', mat: 'Italian Wool-Twill Blend' },
  { name: 'Electric Cobalt Puffer Vest', cat: 'mens-clothing', brand: 'kinetik-lab', price: 11999, disc: 9499, col: 'Urban Streetwear', model: 'jacket', img: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=900&q=80', mat: 'Recycled Down & Matte Shell' },
  { name: 'Warm Ivory Heavyweight Tee', cat: 'mens-clothing', brand: 'monoform', price: 3499, disc: 2799, col: 'Minimal Essentials', model: null, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80', mat: '320 GSM Organic Supima Cotton' },
  { name: 'Graphite Bomber Jacket', cat: 'mens-clothing', brand: 'kinetik-lab', price: 16999, disc: 13999, col: 'Urban Streetwear', model: 'jacket', img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80', mat: 'Water-Repellent Ballistic Nylon' },

  // Women's Clothing
  { name: 'Lavender Silk Drape Blazer', cat: 'womens-clothing', brand: 'aura-studio', price: 21999, disc: 17999, col: 'Future Formals', model: 'jacket', img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80', mat: 'Mulberry Silk & Viscose Crepe' },
  { name: 'Oatmeal Cashmere Ribbed Knit', cat: 'womens-clothing', brand: 'cos-pal-atelier', price: 14999, disc: 12499, col: 'Everyday Luxury', model: null, img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80', mat: '100% Grade-A Mongolian Cashmere' },
  { name: 'Sculpted Satin Midi Dress', cat: 'womens-clothing', brand: 'aura-studio', price: 15999, disc: null, col: 'Everyday Luxury', model: null, img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80', mat: 'Eco-Cupro Liquid Satin' },
  { name: 'Sage Cropped Utility Jacket', cat: 'womens-clothing', brand: 'kinetik-lab', price: 12999, disc: 10499, col: 'Active Lifestyle', model: 'jacket', img: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=900&q=80', mat: 'Breathable Cotton-Nylon Poplin' },
  { name: 'Noir High-Waist Tailored Pant', cat: 'womens-clothing', brand: 'noirvana', price: 8999, disc: 7199, col: 'Future Formals', model: null, img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80', mat: 'Stretch Virgin Wool' },
  { name: 'Cloud White Poplin Shirt', cat: 'womens-clothing', brand: 'monoform', price: 5999, disc: null, col: 'Minimal Essentials', model: null, img: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&w=900&q=80', mat: 'Crisp Organic Egyptian Cotton' },

  // Streetwear
  { name: 'LUMEN Cyber Oversized Hoodie', cat: 'streetwear', brand: 'lumen', price: 6999, disc: 5499, col: 'Urban Streetwear', model: 'jacket', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80', mat: '480 GSM Loopback French Terry' },
  { name: 'KINETIK Cargo Parachute Pant', cat: 'streetwear', brand: 'kinetik-lab', price: 8499, disc: 6999, col: 'Urban Streetwear', model: null, img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80', mat: 'Technical Matte Ripstop' },
  { name: 'Seoul Boxy Graphic Sweatshirt', cat: 'streetwear', brand: 'lumen', price: 5499, disc: null, col: 'Urban Streetwear', model: null, img: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=900&q=80', mat: 'Heavyweight Washed Cotton' },
  { name: 'Modular Utility Overshirt', cat: 'streetwear', brand: 'kinetik-lab', price: 9999, disc: 8299, col: 'Urban Streetwear', model: 'jacket', img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80', mat: 'Cordura Nylon Blend' },
  { name: 'Distressed Raw Hem Denim', cat: 'streetwear', brand: 'noirvana', price: 9499, disc: 7999, col: 'Urban Streetwear', model: null, img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80', mat: '14oz Japanese Selvedge Denim' },
  { name: 'Reflective Windbreaker Anorak', cat: 'streetwear', brand: 'lumen', price: 11499, disc: null, col: 'Active Lifestyle', model: 'jacket', img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80', mat: '3M Reflective Micro-Shell' },

  // Formal & Tailored
  { name: 'Architectural Double-Breasted Suit', cat: 'formal-wear', brand: 'cos-pal-atelier', price: 38999, disc: 32999, col: 'Future Formals', model: 'jacket', img: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=900&q=80', mat: 'Super 130s Italian Wool' },
  { name: 'Minimalist Collarless Tuxedo', cat: 'formal-wear', brand: 'noirvana', price: 34999, disc: null, col: 'Future Formals', model: 'jacket', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80', mat: 'Matte Barathea Wool' },
  { name: 'Sandstone Linen-Silk Blazer', cat: 'formal-wear', brand: 'aura-studio', price: 19999, disc: 16499, col: 'Future Formals', model: 'jacket', img: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=900&q=80', mat: '60% Belgian Linen, 40% Silk' },
  { name: 'Precision Stretch Dress Shirt', cat: 'formal-wear', brand: 'monoform', price: 6499, disc: 5199, col: 'Minimal Essentials', model: null, img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80', mat: 'Wrinkle-Free Technical Poplin' },
  { name: 'Tailored Cashmere Overcoat', cat: 'formal-wear', brand: 'cos-pal-atelier', price: 44999, disc: 37999, col: 'Everyday Luxury', model: 'jacket', img: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=80', mat: 'Double-Faced Cashmere Wool' },

  // Luxury Fashion
  { name: 'Atelier Runway Cape Coat', cat: 'luxury-fashion', brand: 'cos-pal-atelier', price: 64999, disc: 54999, col: 'Everyday Luxury', model: 'jacket', img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80', mat: 'Pure Virgin Wool & Silk Lining' },
  { name: 'Milanese Silk Jacquard Bomber', cat: 'luxury-fashion', brand: 'solaris-milan', price: 49999, disc: null, col: 'Everyday Luxury', model: 'jacket', img: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=80', mat: 'Woven Como Silk Jacquard' },
  { name: 'Velvet Evening Slip Gown', cat: 'luxury-fashion', brand: 'aura-studio', price: 42999, disc: 35999, col: 'Everyday Luxury', model: null, img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80', mat: 'Silk-Blend Crushed Velvet' },
  { name: 'Hand-Finished Merino Knit Polo', cat: 'luxury-fashion', brand: 'monoform', price: 13999, disc: 11499, col: 'Minimal Essentials', model: null, img: 'https://images.unsplash.com/photo-1626497764746-6dc36546b388?auto=format&fit=crop&w=900&q=80', mat: '18-Gauge Italian Merino' },
  { name: 'Sculptural Leather Biker', cat: 'luxury-fashion', brand: 'noirvana', price: 54999, disc: null, col: 'Everyday Luxury', model: 'jacket', img: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=80', mat: 'Full-Grain Lambskin Leather' },

  // Sneakers & Footwear
  { name: 'COS PAL Aero-1 3D Runner', cat: 'sneakers-footwear', brand: 'cos-pal-atelier', price: 16999, disc: 13999, col: 'Active Lifestyle', model: 'sneaker', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', mat: '3D-Knitted Flymesh & Pebax Sole' },
  { name: 'TERRA Cloud Stride Sneaker', cat: 'sneakers-footwear', brand: 'terra-co', price: 12999, disc: 10499, col: 'Minimal Essentials', model: 'sneaker', img: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80', mat: 'Eucalyptus Fiber & Natural Rubber' },
  { name: 'NOIRVANA Monolith Chelsea Boot', cat: 'sneakers-footwear', brand: 'noirvana', price: 21999, disc: null, col: 'Future Formals', model: 'sneaker', img: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=900&q=80', mat: 'Vegetable-Tanned Calfskin' },
  { name: 'KINETIK Trail-X High Top', cat: 'sneakers-footwear', brand: 'kinetik-lab', price: 18499, disc: 14999, col: 'Urban Streetwear', model: 'sneaker', img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80', mat: 'Gore-Tex Membrane & Vibram' },
  { name: 'SOLARIS Minimalist Court Shoe', cat: 'sneakers-footwear', brand: 'solaris-milan', price: 14999, disc: null, col: 'Everyday Luxury', model: 'sneaker', img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80', mat: 'Nappa Leather & Margom Sole' },
  { name: 'LUMEN Neon-Pulse Trainer', cat: 'sneakers-footwear', brand: 'lumen', price: 13499, disc: 10999, col: 'Urban Streetwear', model: 'sneaker', img: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80', mat: 'Engineered Mesh & Nitrogen Foam' },

  // Smart Wearables & Watches
  { name: 'VELO Titanium Biometric Watch', cat: 'smart-wearables', brand: 'velo-tech', price: 32999, disc: 27999, col: 'Tech Wearables', model: 'watch', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80', mat: 'Grade-5 Titanium & Sapphire Glass' },
  { name: 'CHRONOS X Minimalist Smart Dial', cat: 'smart-wearables', brand: 'chronos-x', price: 28999, disc: 24999, col: 'Tech Wearables', model: 'watch', img: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80', mat: 'Brushed Steel & OLED Hybrid' },
  { name: 'VELO Pulse Smart Ring Gen 3', cat: 'smart-wearables', brand: 'velo-tech', price: 18999, disc: null, col: 'Tech Wearables', model: 'watch', img: 'https://images.unsplash.com/photo-1617038224558-28ad3fb558a7?auto=format&fit=crop&w=900&q=80', mat: 'PVD-Coated Titanium' },
  { name: 'COS PAL Acoustic Eyewear', cat: 'smart-wearables', brand: 'cos-pal-atelier', price: 21999, disc: 18499, col: 'Tech Wearables', model: 'sunglasses', img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80', mat: 'Acetate & Open-Ear Beamforming' },
  { name: 'CHRONOS Automatic Skeleton', cat: 'smart-wearables', brand: 'chronos-x', price: 69999, disc: 59999, col: 'Everyday Luxury', model: 'watch', img: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&q=80', mat: 'Swiss Automatic & Ceramic' },
  { name: 'VELO Active Sport Band Pro', cat: 'smart-wearables', brand: 'velo-tech', price: 11999, disc: 9999, col: 'Active Lifestyle', model: 'watch', img: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80', mat: 'Fluoroelastomer & AMOLED' },

  // Bags & Accessories
  { name: 'SOLARIS Architectural Leather Tote', cat: 'bags-accessories', brand: 'solaris-milan', price: 24999, disc: 20999, col: 'Everyday Luxury', model: 'bag', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80', mat: 'Pebbled Italian Calfskin' },
  { name: 'KINETIK Modular Sling Bag', cat: 'bags-accessories', brand: 'kinetik-lab', price: 8999, disc: 7499, col: 'Urban Streetwear', model: 'bag', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80', mat: 'Waterproof X-Pac Sailcloth' },
  { name: 'AURA Sculpted Mini Crossbody', cat: 'bags-accessories', brand: 'aura-studio', price: 17999, disc: null, col: 'Everyday Luxury', model: 'bag', img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80', mat: 'Smooth Box Calf Leather' },
  { name: 'SOLARIS Titanium Rimless Shades', cat: 'bags-accessories', brand: 'solaris-milan', price: 12999, disc: 10999, col: 'Minimal Essentials', model: 'sunglasses', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80', mat: 'Beta-Titanium & Polarized Nylon' },
  { name: 'MONOFORM Weekender Duffel', cat: 'bags-accessories', brand: 'monoform', price: 19999, disc: 16999, col: 'Active Lifestyle', model: 'bag', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80', mat: 'Waxed Organic Canvas & Leather' },
  { name: 'COS PAL Cashmere-Silk Scarf', cat: 'bags-accessories', brand: 'cos-pal-atelier', price: 6999, disc: null, col: 'Minimal Essentials', model: null, img: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=900&q=80', mat: '70% Cashmere, 30% Mulberry Silk' },
  { name: 'NOIRVANA Geometric Belt', cat: 'bags-accessories', brand: 'noirvana', price: 5499, disc: 4499, col: 'Future Formals', model: null, img: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=80', mat: 'Bridle Leather & Matte Buckle' },
  { name: 'TERRA Recycled Tech Backpack', cat: 'bags-accessories', brand: 'terra-co', price: 10999, disc: 8999, col: 'Active Lifestyle', model: 'bag', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80', mat: '100% Recycled Ocean Nylon' },
  { name: 'LUMEN Ribbed Merino Beanie', cat: 'bags-accessories', brand: 'lumen', price: 2999, disc: 2399, col: 'Urban Streetwear', model: null, img: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=900&q=80', mat: '100% Merino Wool' },
  { name: 'VELO MagSafe Leather Cardholder', cat: 'bags-accessories', brand: 'velo-tech', price: 3999, disc: null, col: 'Tech Wearables', model: null, img: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80', mat: 'RFID-Shielded Full-Grain Leather' },
];

const COLOR_PALETTES = [
  [
    { name: 'Charcoal Black', hex: '#18181B' },
    { name: 'Warm Off-White', hex: '#F5F2EB' },
    { name: 'Sand Beige', hex: '#D6C7B2' },
  ],
  [
    { name: 'Muted Lavender', hex: '#B4A7D6' },
    { name: 'Charcoal Black', hex: '#18181B' },
    { name: 'Soft Grey', hex: '#9CA3AF' },
  ],
  [
    { name: 'Electric Blue', hex: '#2563EB' },
    { name: 'Pastel Green', hex: '#A7D7C5' },
    { name: 'Warm Off-White', hex: '#F5F2EB' },
  ],
];

async function main() {
  console.log('Seeding COS PAL database...');

  // 1. Users
  const adminHash = await bcrypt.hash('Admin@123', 10);
  const userHash = await bcrypt.hash('Customer@123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@cospal.in' },
    update: {},
    create: {
      name: 'COS PAL Creative Director',
      email: 'admin@cospal.in',
      passwordHash: adminHash,
      role: 'ADMIN',
      phone: '+91 98200 11223',
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: 'aranya@cospal.in' },
    update: {},
    create: {
      name: 'Aranya Sharma',
      email: 'aranya@cospal.in',
      passwordHash: userHash,
      role: 'USER',
      phone: '+91 98111 44556',
      addresses: {
        create: {
          fullName: 'Aranya Sharma',
          phone: '+91 98111 44556',
          line1: '402, Atelier Residences, Bandra West',
          line2: 'Near Carter Road Promenade',
          city: 'Mumbai',
          state: 'Maharashtra',
          postalCode: '400050',
          country: 'India',
          isDefault: true,
        },
      },
    },
  });

  // 2. Categories
  const categoryMap: Record<string, string> = {};
  for (const cat of CATEGORIES) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categoryMap[cat.slug] = created.id;
  }

  // 3. Brands
  const brandMap: Record<string, string> = {};
  for (const b of BRANDS) {
    const created = await prisma.brand.upsert({
      where: { slug: b.slug },
      update: b,
      create: b,
    });
    brandMap[b.slug] = created.id;
  }

  // 4. Products (50+)
  const createdProducts: { id: string; name: string; price: number; img: string }[] = [];
  for (let i = 0; i < PRODUCT_TEMPLATES.length; i++) {
    const tpl = PRODUCT_TEMPLATES[i];
    const slug = tpl.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const colors = COLOR_PALETTES[i % COLOR_PALETTES.length];
    const sizes =
      tpl.cat === 'sneakers-footwear'
        ? ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11']
        : tpl.cat === 'smart-wearables' || tpl.cat === 'bags-accessories'
        ? ['One Size']
        : ['XS', 'S', 'M', 'L', 'XL'];

    const product = await prisma.product.upsert({
      where: { slug },
      update: {},
      create: {
        name: tpl.name,
        slug,
        description: `Engineered for the modern wardrobe, the ${tpl.name} from ${BRANDS.find((b) => b.slug === tpl.brand)?.name} blends architectural precision with tactile comfort. Crafted from ${tpl.mat}, it delivers effortless versatility from day to night.`,
        price: tpl.price,
        discountPrice: tpl.disc,
        categoryId: categoryMap[tpl.cat],
        brandId: brandMap[tpl.brand],
        imagesJson: JSON.stringify([tpl.img, tpl.img]),
        colorsJson: JSON.stringify(colors),
        sizesJson: JSON.stringify(sizes),
        material: tpl.mat,
        specsJson: JSON.stringify({
          Fit: 'Relaxed Editorial',
          Care: 'Dry Clean or Gentle Cold Wash',
          Origin: 'Crafted in India & Italy',
          Sustainability: 'OEKO-TEX® Certified',
        }),
        featured: i < 12,
        trending: i % 3 === 0,
        newArrival: i % 2 === 0,
        collectionTag: tpl.col,
        has3DModel: true,
        modelType: tpl.model || 'jacket',
        rating: Number((4.5 + (i % 5) * 0.1).toFixed(1)),
        reviewCount: 4 + (i % 12),
        stock: 15 + (i % 20),
      },
    });
    createdProducts.push({ id: product.id, name: product.name, price: product.discountPrice ?? product.price, img: tpl.img });
  }

  // 5. Coupons (10)
  const coupons = [
    { code: 'COSPAL10', description: '10% off on all orders', discountType: 'PERCENT', discountValue: 10, minOrderAmount: 2000, maxDiscount: 5000 },
    { code: 'WELCOME20', description: '20% off for new members', discountType: 'PERCENT', discountValue: 20, minOrderAmount: 3000, maxDiscount: 8000 },
    { code: 'LUXURY15', description: '15% off luxury & tailored', discountType: 'PERCENT', discountValue: 15, minOrderAmount: 10000, maxDiscount: 12000 },
    { code: 'TECH500', description: 'Flat ₹500 off smart wearables', discountType: 'FIXED', discountValue: 500, minOrderAmount: 5000, maxDiscount: null },
    { code: 'STREET25', description: '25% off Urban Streetwear', discountType: 'PERCENT', discountValue: 25, minOrderAmount: 4000, maxDiscount: 6000 },
    { code: 'FESTIVE30', description: '30% off seasonal edit', discountType: 'PERCENT', discountValue: 30, minOrderAmount: 8000, maxDiscount: 10000 },
    { code: 'VIP1000', description: 'Flat ₹1,000 off orders above ₹12,000', discountType: 'FIXED', discountValue: 1000, minOrderAmount: 12000, maxDiscount: null },
    { code: 'NEWDROP15', description: '15% off New Arrivals', discountType: 'PERCENT', discountValue: 15, minOrderAmount: 2500, maxDiscount: 4500 },
    { code: 'FLASH20', description: 'Flash 20% off today', discountType: 'PERCENT', discountValue: 20, minOrderAmount: 5000, maxDiscount: 7000 },
    { code: 'ATELIER2000', description: 'Flat ₹2,000 off orders above ₹25,000', discountType: 'FIXED', discountValue: 2000, minOrderAmount: 25000, maxDiscount: null },
  ];

  for (const c of coupons) {
    await prisma.coupon.upsert({
      where: { code: c.code },
      update: {},
      create: {
        ...c,
        active: true,
        expiresAt: new Date('2027-12-31T23:59:59Z'),
      },
    });
  }

  // 6. Reviews (20)
  const existingReviews = await prisma.review.count();
  if (existingReviews === 0) {
    const reviewers = ['Rhea Kapoor', 'Vikramaditya Rao', 'Meera Nair', 'Kabir Mehta', 'Ananya Verma', 'Devansh Joshi'];
    const titles = ['Architectural perfection', 'Worth every rupee', 'Incredible fabric feel', 'Futuristic yet timeless', 'My go-to piece'];
    for (let i = 0; i < 20; i++) {
      const prod = createdProducts[i % createdProducts.length];
      await prisma.review.create({
        data: {
          productId: prod.id,
          userId: customer.id,
          authorName: reviewers[i % reviewers.length],
          rating: i % 4 === 0 ? 4 : 5,
          title: titles[i % titles.length],
          comment: `The craftsmanship on the ${prod.name} is extraordinary. The silhouette drapes cleanly and the packaging felt like an art exhibition.`,
          verified: true,
        },
      });
    }
  }

  // 7. Sample Order for Analytics & Order History
  const existingOrders = await prisma.order.count();
  if (existingOrders === 0 && createdProducts.length >= 2) {
    const p1 = createdProducts[0];
    const p2 = createdProducts[1];
    const subtotal = p1.price + p2.price;
    const order = await prisma.order.create({
      data: {
        orderNumber: 'CP-2026-8841',
        userId: customer.id,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone || '+91 98111 44556',
        status: 'SHIPPED',
        subtotal,
        discountAmount: 1000,
        shippingCost: 0,
        totalAmount: subtotal - 1000,
        couponCode: 'VIP1000',
        paymentMethod: 'UPI Sandbox',
        paymentStatus: 'SANDBOX_PAID',
        trackingNumber: 'BLUEDART-IN-992841',
        shippingAddressJson: JSON.stringify({
          line1: '402, Atelier Residences, Bandra West',
          city: 'Mumbai',
          state: 'Maharashtra',
          postalCode: '400050',
          country: 'India',
        }),
        items: {
          create: [
            { productId: p1.id, productName: p1.name, productImage: p1.img, size: 'M', color: 'Charcoal Black', quantity: 1, unitPrice: p1.price },
            { productId: p2.id, productName: p2.name, productImage: p2.img, size: 'L', color: 'Warm Off-White', quantity: 1, unitPrice: p2.price },
          ],
        },
      },
    });
    await prisma.payment.create({
      data: {
        orderId: order.id,
        method: 'UPI Sandbox',
        amount: order.totalAmount,
        status: 'SANDBOX_PAID',
        transactionId: 'TXN-SANDBOX-884100',
      },
    });
  }

  console.log(`Seeded ${createdProducts.length} products, 8 categories, 10 brands, 10 coupons, 20 reviews. Admin: ${admin.email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
