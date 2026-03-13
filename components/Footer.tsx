'use client';

import Link from 'next/link';

const socialLinks = [
  {
    label: 'X',
    href: 'https://x.com/OfficialIraSoul',
    placeholder: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/officialirasoul/',
    placeholder: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: 'Pinterest',
    href: 'https://in.pinterest.com/OfficialIraSoul/',
    placeholder: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
      </svg>
    ),
  },
  {
    label: 'Amazon',
    href: 'https://www.amazon.com/s?k=Ira+Soul+The+Ash+Series',
    placeholder: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.7-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.074-1.047-.872-1.234-1.276-1.814-2.106-1.734 1.768-2.962 2.297-5.209 2.297-2.66 0-4.731-1.641-4.731-4.925 0-2.565 1.391-4.309 3.37-5.164 1.715-.754 4.11-.891 5.942-1.095v-.41c0-.753.06-1.642-.384-2.294-.385-.578-1.124-.816-1.775-.816-1.205 0-2.277.618-2.54 1.898-.054.285-.264.567-.549.582l-3.061-.33c-.258-.056-.543-.266-.47-.66C6.223 2.099 9.038 1.2 11.557 1.2c1.302 0 3.001.346 4.027 1.327C16.878 3.743 16.75 5.45 16.75 7.3v5.012c0 1.505.625 2.169 1.213 2.981.206.293.251.647-.009.869l-2.81 2.633zM20.477 19.977C18.254 21.82 15.042 22.843 12.281 22.843c-3.869 0-7.348-1.43-9.981-3.81-.207-.187-.022-.443.226-.297 2.842 1.655 6.358 2.647 9.993 2.647 2.451 0 5.145-.508 7.624-1.562.374-.159.689.246.334.556z"/>
      </svg>
    ),
  },
  {
    label: 'Goodreads',
    href: 'https://www.goodreads.com/user/show/199398279-ira-soul',
    placeholder: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.43 23.995c-3.608-.208-6.274-2.077-6.448-5.078.695.007 1.375-.013 2.07-.006.224 1.342 1.065 2.43 2.31 2.86 1.02.434 2.145.44 3.177.032 1.452-.57 2.386-1.957 2.386-3.73v-1.262h-.056c-.96 1.972-2.83 3.03-4.951 3.007-2.264-.021-4.09-1.318-5.198-3.207-1.225-2.08-1.237-5.2-.068-7.368C6.34 6.31 8.785 5.05 11.2 5.302c2.078.215 3.462 1.29 4.168 3.105h.05v-2.84h2.005v12.668c-.002 3.517-2.065 5.16-6 5.76zM11.997 7.1c-1.49 0-2.54.67-3.145 1.913-.617 1.267-.617 4.135.007 5.378.6 1.18 1.556 1.82 2.993 1.867 1.49.033 2.54-.67 3.145-1.913.617-1.267.617-4.135-.007-5.378C14.39 7.787 13.434 7.1 11.997 7.1z"/>
      </svg>
    ),
  },
  {
    label: 'Medium',
    href: 'https://medium.com/@irasoul',
    placeholder: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
      </svg>
    ),
  },
];

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/books', label: 'Books' },
  { href: '/about', label: 'About' },
  { href: '/newsletter', label: 'Newsletter' },
];

export default function Footer() {
  return (
    <footer
      className="texture-wood"
      style={{
        padding: '4rem 2rem 2rem',
        position: 'relative',
        boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(201,168,76,0.06)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Top row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap' as const,
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '2rem',
            marginBottom: '3rem',
          }}
        >
          {/* Brand */}
          <div>
            <div
              className="gold-foil"
              style={{
                fontFamily: "'Cormorant Garant', serif",
                fontSize: '1.5rem',
                fontWeight: 400,
                letterSpacing: '0.25em',
                textTransform: 'uppercase' as const,
                marginBottom: '0.5rem',
              }}
            >
              Ira Soul
            </div>
            <p
              style={{
                fontFamily: "'Cormorant Garant', serif",
                fontSize: '0.9375rem',
                fontStyle: 'italic',
                color: '#8a7d70',
                letterSpacing: '0.05em',
              }}
            >
              Romance that leaves a mark.
            </p>
          </div>

          {/* Nav links */}
          <nav>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column' as const, gap: '0.75rem' }}>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.8125rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase' as const,
                      textDecoration: 'none',
                      color: '#8a7d70',
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social links — brass frames */}
          <div>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.6875rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase' as const,
                color: '#5a4a40',
                marginBottom: '1rem',
              }}
            >
              Find Ira Soul
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  title={social.placeholder ? `${social.label} — Coming Soon` : social.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    border: '1px solid #b8944a33',
                    color: '#5a4a40',
                    transition: 'all 0.3s ease',
                    position: 'relative' as const,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = '#c9a84c';
                    (e.currentTarget as HTMLElement).style.borderColor = '#b8944a88';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 0 12px rgba(201,168,76,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = '#5a4a40';
                    (e.currentTarget as HTMLElement).style.borderColor = '#b8944a33';
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.6875rem',
                color: '#5a4a40',
                marginTop: '0.75rem',
                letterSpacing: '0.05em',
              }}
            >
              More platforms coming soon
            </p>
          </div>
        </div>

        {/* Bottom bar — brass rule divider */}
        <div
          style={{
            borderTop: '1px solid #b8944a22',
            paddingTop: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap' as const,
            gap: '1rem',
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.75rem',
              color: '#5a4a40',
              letterSpacing: '0.05em',
            }}
          >
            © {new Date().getFullYear()} Ira Soul. All rights reserved.
          </p>
          <a
            href="mailto:ira@irasoul.com"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.75rem',
              color: '#b8944a',
              letterSpacing: '0.05em',
              textDecoration: 'none',
            }}
          >
            ira@irasoul.com
          </a>
          <p
            style={{
              fontFamily: "'Cormorant Garant', serif",
              fontSize: '0.8125rem',
              fontStyle: 'italic',
              color: '#5a4a40',
            }}
          >
            Written to leave a mark.
          </p>
        </div>
      </div>
    </footer>
  );
}
