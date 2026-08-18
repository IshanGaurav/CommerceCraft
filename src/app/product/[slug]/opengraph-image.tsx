import { ImageResponse } from 'next/og';
import { prisma } from '@/lib/prisma';

export const alt = 'CommerceCraft Product Preview';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });

  const title = product?.name || 'Luxury Product';
  const categoryName = product?.category?.name || 'Exclusive Collection';
  const price = product ? `$${Number(product.price).toFixed(2)}` : '$0.00';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0f172a',
          color: 'white',
          padding: '80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            backgroundColor: 'rgba(30, 41, 59, 0.95)',
            border: '2px solid rgba(99, 102, 241, 0.5)',
            borderRadius: '36px',
            padding: '60px',
            width: '100%',
            boxShadow: '0 25px 50px -12px rgba(99, 102, 241, 0.3)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              marginBottom: '30px',
            }}
          >
            <span
              style={{
                fontSize: '24px',
                fontWeight: 800,
                color: '#818cf8',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              {categoryName}
            </span>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                padding: '12px 24px',
                borderRadius: '99px',
                border: '1px solid rgba(129, 140, 248, 0.4)',
              }}
            >
              <span style={{ fontSize: '36px', fontWeight: 900, color: '#ffffff' }}>
                {price}
              </span>
            </div>
          </div>

          <h1
            style={{
              fontSize: '64px',
              fontWeight: 900,
              color: '#ffffff',
              lineHeight: 1.1,
              marginBottom: '40px',
              maxWidth: '900px',
            }}
          >
            {title}
          </h1>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginTop: 'auto',
              borderTop: '2px solid rgba(148, 163, 184, 0.2)',
              paddingTop: '30px',
              width: '100%',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #f59e0b 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: 900,
              }}
            >
              CC
            </div>
            <span style={{ fontSize: '28px', fontWeight: 800, color: '#e2e8f0' }}>
              CommerceCraft Store
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
