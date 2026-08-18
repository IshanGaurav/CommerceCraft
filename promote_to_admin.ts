import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import * as dotenv from 'dotenv';

dotenv.config();

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function promoteUsers() {
  try {
    const updatedUsers = await prisma.user.updateMany({
      data: {
        role: 'ADMIN',
      },
    });

    console.log(`✅ Promoted ${updatedUsers.count} users to ADMIN.`);
  } catch (error) {
    console.error('❌ Failed to update users:', error);
  } finally {
    await prisma.$disconnect();
  }
}

promoteUsers();
