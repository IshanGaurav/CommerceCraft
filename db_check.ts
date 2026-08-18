import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function checkDb() {
  try {
    const categoryCount = await prisma.category.count();
    const productCount = await prisma.product.count();
    const bannerCount = await prisma.banner.count();
    const couponCount = await prisma.coupon.count();

    console.log('--- Database Verification ---');
    console.log(`Categories: ${categoryCount}`);
    console.log(`Products: ${productCount}`);
    console.log(`Banners: ${bannerCount}`);
    console.log(`Coupons: ${couponCount}`);
    
    if (categoryCount > 0 && productCount > 0) {
      console.log('✅ Seeding was successful. Data is present.');
    } else {
      console.log('❌ Database is empty. Seeding might have failed.');
    }
  } catch (error) {
    console.error('❌ Connection failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkDb();
