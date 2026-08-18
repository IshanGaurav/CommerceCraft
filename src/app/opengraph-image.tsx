import { ImageResponse } from 'next/og';

export const alt = 'CommerceCraft - The Future of E-Commerce';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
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
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(30, 41, 59, 0.9)',
            border: '2px solid rgba(99, 102, 241, 0.5)',
            borderRadius: '36px',
            padding: '50px 70px',
            boxShadow: '0 25px 50px -12px rgba(99, 102, 241, 0.3)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '20px',
              marginBottom: '24px',
            }}
          >
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #f59e0b 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px',
                fontWeight: 900,
                color: 'white',
              }}
            >
              CC
            </div>
            <span
              style={{
                fontSize: '68px',
                fontWeight: 900,
                color: '#ffffff',
                letterSpacing: '-0.03em',
              }}
            >
              CommerceCraft
            </span>
          </div>
          <p
            style={{
              fontSize: '30px',
              fontWeight: 600,
              color: '#94a3b8',
              textAlign: 'center',
              maxWidth: '820px',
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            Experience seamless shopping with next-generation performance, beautiful glassmorphic design, and curated luxury products.
          </p>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
