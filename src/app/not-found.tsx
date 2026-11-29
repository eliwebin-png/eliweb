import { Metadata } from 'next';
import Link from 'next/link';
import HeaderNav from '@/components/HeaderNav';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: '404 - Page Not Found | EliWeb.in',
  description: 'The page you are looking for does not exist or has been moved.',
};

export default function NotFound() {
  return (
    <>
      <HeaderNav alwaysVisible={true} />

      <main className="subpage-wrapper">
        <section className="subpage-hero" style={{ minHeight: '75vh', display: 'flex', alignItems: 'center' }}>
          <div className="container" style={{ width: '100%' }}>
            <div className="subpage-hero-content" style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
              
              {/* Badge */}
              <div className="subpage-badge" style={{ margin: '0 auto 20px', display: 'inline-flex' }}>
                <span className="pulse-dot"></span>
                <span>ERROR 404 &bull; PAGE NOT FOUND</span>
              </div>

              {/* Big Animated 404 Visual Heading */}
              <div
                style={{
                  fontSize: 'clamp(84px, 16vw, 150px)',
                  fontWeight: 900,
                  lineHeight: 1,
                  letterSpacing: '-0.04em',
                  background: 'linear-gradient(135deg, #0066FF 0%, #00C2CB 50%, #00D084 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  margin: '10px 0 20px',
                  userSelect: 'none',
                }}
              >
                404
              </div>

              {/* Main Headline */}
              <h1 className="subpage-title" style={{ fontSize: 'clamp(28px, 4vw, 44px)', marginBottom: 16 }}>
                Oops! You took a wrong turn.
              </h1>

              {/* Subtitle */}
              <p className="subpage-lead" style={{ margin: '0 auto 36px', maxWidth: 560 }}>
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
              </p>

              {/* Call-to-Action Buttons */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 14,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Link
                  href="/"
                  className="btn-primary"
                  style={{
                    padding: '14px 30px',
                    borderRadius: 'var(--radius-pill)',
                    fontWeight: 700,
                    fontSize: 15,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    textDecoration: 'none',
                  }}
                >
                  <span>&larr; Back to Home</span>
                </Link>

                <Link
                  href="/services"
                  className="btn-secondary"
                  style={{
                    padding: '14px 28px',
                    borderRadius: 'var(--radius-pill)',
                    fontWeight: 600,
                    fontSize: 15,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    textDecoration: 'none',
                  }}
                >
                  <span>Explore Services</span>
                </Link>

                <Link
                  href="/contact"
                  className="btn-secondary"
                  style={{
                    padding: '14px 28px',
                    borderRadius: 'var(--radius-pill)',
                    fontWeight: 600,
                    fontSize: 15,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    textDecoration: 'none',
                  }}
                >
                  <span>Contact Support</span>
                </Link>
              </div>

              {/* Helpful Quick Links */}
              <div
                style={{
                  marginTop: 48,
                  paddingTop: 24,
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: 20,
                  fontSize: 14,
                  color: 'var(--text-muted)',
                }}
              >
                <span>Popular destinations:</span>
                <Link href="/portfolio" style={{ color: 'var(--brand-blue)', fontWeight: 600, textDecoration: 'none' }}>
                  Portfolio
                </Link>
                <span>&bull;</span>
                <Link href="/blog" style={{ color: 'var(--brand-blue)', fontWeight: 600, textDecoration: 'none' }}>
                  Blog & Insights
                </Link>
                <span>&bull;</span>
                <Link href="/about" style={{ color: 'var(--brand-blue)', fontWeight: 600, textDecoration: 'none' }}>
                  About EliWeb
                </Link>
              </div>

            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
