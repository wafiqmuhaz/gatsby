import * as React from 'react';

const pageStyles = {
  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  background: '#0a0e1a',
  color: '#e2e8f0',
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: 0,
  padding: 0,
};

const containerStyles = {
  textAlign: 'center' as const,
  padding: '2rem',
  maxWidth: '640px',
};

const logoStyles = { fontSize: '3rem', marginBottom: '1rem' };

const h1Styles = {
  fontSize: '2.5rem',
  fontWeight: 800,
  background: 'linear-gradient(135deg, #7c3aed, #a855f7, #d946ef)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  marginBottom: '0.75rem',
};

const subtitleStyles = {
  fontSize: '1.125rem',
  color: '#94a3b8',
  marginBottom: '2rem',
  lineHeight: 1.6,
};

const badgeStyles = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  background: 'rgba(124, 58, 237, 0.1)',
  border: '1px solid rgba(124, 58, 237, 0.2)',
  color: '#a855f7',
  padding: '0.5rem 1.25rem',
  borderRadius: '9999px',
  fontSize: '0.875rem',
  fontWeight: 600,
};

const techContainerStyles = {
  marginTop: '2rem',
  display: 'flex',
  gap: '0.75rem',
  justifyContent: 'center',
  flexWrap: 'wrap' as const,
};

const techTagStyles = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  padding: '0.375rem 0.875rem',
  borderRadius: '8px',
  fontSize: '0.8rem',
  color: '#cbd5e1',
};

const IndexPage = () => {
  return (
    <main style={pageStyles}>
      <div style={containerStyles}>
        <div style={logoStyles}>💜</div>
        <h1 style={h1Styles}>Gatsby on AfiaCloud</h1>
        <p style={subtitleStyles}>
          This Gatsby 5 application was statically built and deployed
          to AfiaCloud Hosting. Edit <code>src/pages/index.tsx</code> to get started.
        </p>
        <div style={badgeStyles}>
          <span style={{ width: 8, height: 8, background: '#10b981', borderRadius: '50%' }} />
          Live on AfiaCloud
        </div>
        <div style={techContainerStyles}>
          {['Gatsby 5', 'React 18', 'GraphQL', 'Static Site'].map((t) => (
            <span key={t} style={techTagStyles}>{t}</span>
          ))}
        </div>
      </div>
    </main>
  );
};

export default IndexPage;

export const Head = () => <title>AfiaCloud — Gatsby Template</title>;
