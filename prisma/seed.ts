import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Clearing existing database records...');
  await prisma.orderItem.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.reviewLike.deleteMany();
  await prisma.review.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.address.deleteMany();
  await prisma.user.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.banner.deleteMany();

  console.log('👥 Seeding Sample Customers & Reviewers...');
  const usersData = [
    { id: 'seed_user_1', clerkId: 'seed_user_1', email: 'alexander@example.com', firstName: 'Alexander', lastName: 'M.' },
    { id: 'seed_user_2', clerkId: 'seed_user_2', email: 'sophia@example.com', firstName: 'Sophia', lastName: 'V.' },
    { id: 'seed_user_3', clerkId: 'seed_user_3', email: 'david@example.com', firstName: 'David', lastName: 'K.' },
    { id: 'seed_user_4', clerkId: 'seed_user_4', email: 'elena@example.com', firstName: 'Elena', lastName: 'R.' },
    { id: 'seed_user_5', clerkId: 'seed_user_5', email: 'marcus@example.com', firstName: 'Marcus', lastName: 'T.' },
  ];

  const createdUsers: { id: string }[] = [];
  for (const u of usersData) {
    const user = await prisma.user.create({ data: u });
    createdUsers.push(user);
  }
  console.log(`✅ Created ${createdUsers.length} sample reviewer accounts.`);

  console.log('📁 Seeding Luxury Categories...');
  const categoryData = [
    { 
      name: 'Electronics & Audio', 
      slug: 'electronics-audio', 
      description: 'State-of-the-art acoustic engineering, flagship laptops, and precision cameras.', 
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000' 
    },
    { 
      name: 'Luxury Footwear', 
      slug: 'luxury-footwear', 
      description: 'Iconic silhouettes, designer sneakers, and Italian craftsmanship.', 
      imageUrl: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1000' 
    },
    { 
      name: 'Timepieces & Eyewear', 
      slug: 'timepieces-eyewear', 
      description: 'Swiss horology and handcrafted Italian acetate sunglasses.', 
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000' 
    },
    { 
      name: 'Smart Home & Living', 
      slug: 'smart-home-living', 
      description: 'Architectural audio, spatial speakers, and modern living innovations.', 
      imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=1000' 
    },
  ];

  const categories: Record<string, string> = {};
  for (const cat of categoryData) {
    const created = await prisma.category.create({ data: cat });
    categories[cat.slug] = created.id;
  }
  console.log(`✅ Created ${Object.keys(categories).length} luxury categories.`);

  console.log('💎 Seeding Curated Luxury Products...');
  
  const productsData = [
    // --- Electronics & Audio ---
    {
      name: 'Bang & Olufsen Beoplay H95 Headphones',
      slug: 'bang-olufsen-beoplay-h95',
      description: 'Ultimate acoustic performance with titanium drivers and proprietary adaptive active noise cancellation. Crafted with lambskin ear cushions and brushed aluminum for peerless comfort during extended listening sessions.',
      price: 799.00,
      originalPrice: 899.00,
      inventory: 25,
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: true,
      categorySlug: 'electronics-audio',
      reviews: [
        { rating: 5, comment: 'The soundstage is breathtaking. Worth every penny for audiophiles.', userIndex: 0 },
        { rating: 5, comment: 'Build quality is unlike anything from Sony or Apple. A true masterwork.', userIndex: 1 }
      ]
    },
    {
      name: 'MacBook Pro 16" M3 Max Space Black',
      slug: 'macbook-pro-16-m3-max',
      description: 'The pinnacle of professional computing. Powered by the revolutionary M3 Max chip with 16-core CPU and 40-core GPU, paired with a stunning Liquid Retina XDR display capable of 1600 nits peak brightness.',
      price: 3499.00,
      originalPrice: 3699.00,
      inventory: 15,
      images: [
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: true,
      categorySlug: 'electronics-audio',
      reviews: [
        { rating: 5, comment: 'Compiles huge codebases in seconds. The Space Black anodization is sleek.', userIndex: 2 }
      ]
    },
    {
      name: 'Sony Alpha a7 IV Full-Frame Camera',
      slug: 'sony-alpha-a7-iv-camera',
      description: '33MP full-frame back-illuminated Exmor R CMOS sensor delivering outstanding color accuracy, 4K 60p video recording, and real-time Eye AF for humans, animals, and birds.',
      price: 2499.00,
      originalPrice: null,
      inventory: 18,
      images: [
        'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: false,
      categorySlug: 'electronics-audio',
      reviews: [
        { rating: 5, comment: 'The autofocus is magical. Perfect hybrid shooter for stills and cinema.', userIndex: 3 }
      ]
    },
    {
      name: 'Apple Watch Ultra 2 Titanium Case',
      slug: 'apple-watch-ultra-2-titanium',
      description: 'Engineered for endurance, exploration, and adventure. Featuring a 49mm aerospace-grade titanium case, precision dual-frequency GPS, and up to 36 hours of battery life on a single charge.',
      price: 799.00,
      originalPrice: 849.00,
      inventory: 30,
      images: [
        'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: false,
      categorySlug: 'electronics-audio',
      reviews: [
        { rating: 5, comment: 'Rugged yet elegant. The bright display is easily readable in direct sunlight.', userIndex: 4 }
      ]
    },

    // --- Luxury Footwear ---
    {
      name: 'Nike Air Zoom Crimson Running Shoe',
      slug: 'nike-air-zoom-crimson-running-shoe',
      description: 'Engineered for elite performance and streetwear aesthetic. Features lightweight breathable Flyknit uppers in striking vibrant crimson, responsive Zoom Air cushioning, and durable waffle rubber outsoles.',
      price: 180.00,
      originalPrice: 210.00,
      inventory: 20,
      images: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: true,
      categorySlug: 'luxury-footwear',
      reviews: [
        { rating: 5, comment: 'Incredible cushioning and the crimson colorway turns heads everywhere.', userIndex: 0 },
        { rating: 5, comment: 'Lightweight, breathable, and fits true to size.', userIndex: 1 }
      ]
    },
    {
      name: 'Nike Air Force 1 Pastel Shadow',
      slug: 'nike-air-force-1-pastel-shadow',
      description: 'A playful and contemporary twist on a classic basketball icon. Features layered pastel overlays, double branding details, and an exaggerated foam midsole for all-day comfort and elevated street style.',
      price: 140.00,
      originalPrice: null,
      inventory: 22,
      images: [
        'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: true,
      categorySlug: 'luxury-footwear',
      reviews: [
        { rating: 5, comment: 'The pastel colors are gorgeous in person. Super comfy everyday sneaker.', userIndex: 2 }
      ]
    },
    {
      name: 'Common Projects Original Achilles Low White',
      slug: 'common-projects-achilles-low-white',
      description: 'The gold standard of minimalist luxury footwear. Crafted with supple premium leather uppers, stitched to durable rubber soles, and finished with clean styling for versatile everyday wear.',
      price: 425.00,
      originalPrice: 450.00,
      inventory: 15,
      images: [
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: false,
      categorySlug: 'luxury-footwear',
      reviews: [
        { rating: 5, comment: 'The ultimate minimalist silhouette. Pairs effortlessly with everything.', userIndex: 3 }
      ]
    },
    {
      name: 'Nike Air Jordan 1 High OG Chicago',
      slug: 'nike-air-jordan-1-high-chicago',
      description: 'The holy grail of sneaker culture returns with vintage-inspired details, premium leather uppers, and the legendary Varsity Red and White colorway that defined Michael Jordan’s 1985 rookie debut.',
      price: 450.00,
      originalPrice: 550.00,
      inventory: 12,
      images: [
        'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: false,
      categorySlug: 'luxury-footwear',
      reviews: [
        { rating: 5, comment: 'An absolute centerpiece in my sneaker collection. Leather quality is top tier.', userIndex: 4 }
      ]
    },

    // --- Timepieces & Eyewear ---
    {
      name: 'Omega Speedmaster Professional Moonwatch',
      slug: 'omega-speedmaster-professional-moonwatch',
      description: 'The legendary chronograph worn by astronauts during all six lunar missions. Equipped with the manual-winding Omega Co-Axial Master Chronometer Calibre 3861 and a brushed stainless steel bracelet.',
      price: 7000.00,
      originalPrice: 7500.00,
      inventory: 6,
      images: [
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: true,
      categorySlug: 'timepieces-eyewear',
      reviews: [
        { rating: 5, comment: 'A timeless piece of human exploration history on your wrist.', userIndex: 0 }
      ]
    },
    {
      name: 'Rolex Submariner Date 40mm Oystersteel',
      slug: 'rolex-submariner-date-oystersteel',
      description: 'The benchmark of luxury diving watches. Features a unidirectional rotatable Cerachrom bezel with platinum numerals, luminescent Chromalight display, and waterproofness to 300 meters (1,000 feet).',
      price: 14500.00,
      originalPrice: null,
      inventory: 3,
      images: [
        'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: true,
      categorySlug: 'timepieces-eyewear',
      reviews: [
        { rating: 5, comment: 'Perfection in proportion and reliability. Holds value impeccably.', userIndex: 1 }
      ]
    },
    {
      name: 'Ray-Ban Aviator Classic Gold Green',
      slug: 'ray-ban-aviator-classic-gold-green',
      description: 'Originally designed for U.S. aviators in 1937, these iconic sunglasses feature polished gold-tone metal wireframes and polarized G-15 crystal lenses that absorb 85% of visible light.',
      price: 180.00,
      originalPrice: 210.00,
      inventory: 40,
      images: [
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: false,
      categorySlug: 'timepieces-eyewear',
      reviews: [
        { rating: 5, comment: 'Classic style that looks phenomenal on any face shape.', userIndex: 2 }
      ]
    },
    {
      name: 'Persol 714SM Steve McQueen Special Edition',
      slug: 'persol-714sm-steve-mcqueen-sunglasses',
      description: 'The world’s first folding luxury sunglasses, made famous by Steve McQueen in The Thomas Crown Affair. Handcrafted in Lauriano, Italy with custom tortoise acetate and blue polarized lenses.',
      price: 490.00,
      originalPrice: 540.00,
      inventory: 14,
      images: [
        'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: false,
      categorySlug: 'timepieces-eyewear',
      reviews: [
        { rating: 5, comment: 'The folding hinge mechanism is a work of art.', userIndex: 3 }
      ]
    },

    // --- Smart Home & Living ---
    {
      name: 'Master & Dynamic MW65 Wireless Headphones',
      slug: 'master-dynamic-mw65-wireless-headphones',
      description: 'Built for uncompromising acoustics and travel endurance. Features custom 40mm Beryllium drivers, dual-mode active noise cancellation, lightweight anodized aluminum uppers, and fine brown leather ear pads.',
      price: 499.00,
      originalPrice: 549.00,
      inventory: 16,
      images: [
        'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: true,
      categorySlug: 'smart-home-living',
      reviews: [
        { rating: 5, comment: 'The brown leather and metal craftsmanship feel extraordinarily premium. Exceptional sound isolation.', userIndex: 4 }
      ]
    },
    {
      name: 'August Wi-Fi Smart Door Lock Pro (Silver)',
      slug: 'august-wifi-smart-door-lock-pro',
      description: 'Upgrade your entryway with seamless keyless access. Connects directly to Wi-Fi without a bridge, allowing remote locking and unlocking from anywhere while maintaining traditional deadbolt functionality.',
      price: 229.00,
      originalPrice: 279.00,
      inventory: 25,
      images: [
        'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: false,
      categorySlug: 'smart-home-living',
      reviews: [
        { rating: 5, comment: 'Auto-unlocks as soon as I walk up to the front door. Easy 10-minute installation.', userIndex: 0 }
      ]
    },
    {
      name: 'Leica M11 Rangefinder Digital Camera',
      slug: 'leica-m11-rangefinder-silver-chrome',
      description: 'The epitome of German optical precision. Features a full-frame BSI CMOS sensor with Triple Resolution Technology (60MP, 36MP, or 18MP), iconic brass top plate, and timeless manual focus engagement.',
      price: 8995.00,
      originalPrice: null,
      inventory: 4,
      images: [
        'https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: true,
      categorySlug: 'smart-home-living',
      reviews: [
        { rating: 5, comment: 'The tactile feel and color rendition from Leica glass is unmatched.', userIndex: 1 }
      ]
    },
    {
      name: 'Google Nest Mini Smart Speaker (Coral)',
      slug: 'google-nest-mini-smart-speaker-coral',
      description: 'Compact spatial audio speaker engineered with eco-friendly recycled fabric in a vibrant coral finish. Stream your favorite playlists, control smart home automation, and get instant voice assistance.',
      price: 49.00,
      originalPrice: 59.00,
      inventory: 35,
      images: [
        'https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&q=80&w=1000'
      ],
      isFeatured: false,
      categorySlug: 'smart-home-living',
      reviews: [
        { rating: 5, comment: 'Looks great on the office desk and picks up voice commands from across the room.', userIndex: 2 }
      ]
    }
  ];

  let createdCount = 0;
  for (const prod of productsData) {
    const catId = categories[prod.categorySlug];
    if (!catId) continue;

    await prisma.product.create({
      data: {
        name: prod.name,
        slug: prod.slug,
        description: prod.description,
        price: prod.price,
        originalPrice: prod.originalPrice || null,
        inventory: prod.inventory,
        images: prod.images,
        isFeatured: prod.isFeatured,
        categoryId: catId,
        reviews: {
          create: prod.reviews.map(r => ({
            rating: r.rating,
            comment: r.comment,
            userId: createdUsers[r.userIndex].id
          }))
        }
      }
    });
    createdCount++;
  }
  console.log(`✅ Created ${createdCount} iconic luxury products with exact matching photography.`);

  console.log('🎟️ Seeding Coupons & Marketing Banners...');
  await prisma.coupon.create({
    data: {
      code: 'LUXURY20',
      discountType: 'PERCENTAGE',
      discountValue: 20,
      maxUses: 1000,
      isActive: true,
    }
  });

  await prisma.coupon.create({
    data: {
      code: 'VIP500',
      discountType: 'FLAT',
      discountValue: 500,
      maxUses: 500,
      isActive: true,
    }
  });

  await prisma.banner.create({
    data: {
      title: 'The Autumn Luxury Collection — Up to 20% Off Flagship Audio',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1600',
      link: '/categories',
      position: 1,
      isActive: true,
    }
  });

  await prisma.banner.create({
    data: {
      title: 'Iconic Sneaker Silhouettes — Step Into Excellence',
      imageUrl: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1600',
      link: '/categories',
      position: 2,
      isActive: true,
    }
  });

  console.log('🎉 Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
