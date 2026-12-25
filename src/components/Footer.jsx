export default function Footer() {
  return (
    <footer style={{ padding: '24px 5%', background: '#211A17', color: '#C9BFB6' }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', gap: '14px', flexWrap: 'wrap', fontSize: '0.78rem' }}>
        <span>CravingAI · Food discovery for Indian cities</span>
        <span>© {new Date().getFullYear()} Riddhi Dubey · All rights reserved</span>
      </div>
    </footer>
  );
}
