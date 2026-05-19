import React from 'react';
import { ShieldPlus, FileCheck, Send, BarChart3, ArrowRight, CheckCircle2, IndianRupee } from 'lucide-react';
import heroImg from './assets/hero-image.png';
import logosImg from './assets/logos.png';
import logoImg from './assets/logo.png';
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <div className="brand">
            <div className="brand-icon">
              <ShieldPlus size={24} />
            </div>
            Claim Care
          </div>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact" className="btn btn-accent" style={{ color: 'white' }}>Start a Claim</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <h1>Trusted help for hassle-free insurance claims</h1>
            <p>
              We make claim settlements simple, transparent, and stress-free — so you get the most from your policy.
            </p>
            <div className="hero-cta">
              <a href="#contact" className="btn">
                Start a Claim
              </a>
              <a href="#pricing" className="btn btn-secondary">
                See Pricing
              </a>
            </div>
            <div className="badges" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '24px' }}>
              <span className="badge">Health • Motor • Property</span>
              <span className="badge">No Claim, No Fee*</span>
              <span className="badge">WhatsApp Support</span>
            </div>
            <small style={{ color: 'var(--muted)', display: 'block', marginTop: '8px' }}>*applies to select plans — see pricing</small>
          </div>

          <div className="hero-image-wrapper">
            <div className="checklist-card hover-card" style={{ background: '#fff', borderRadius: 'var(--radius)', padding: '24px', boxShadow: 'var(--shadow)', marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '12px', fontSize: '18px' }}>Quick Checklist</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}><CheckCircle2 size={18} color="var(--green)" /> Policy copy & ID</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}><CheckCircle2 size={18} color="var(--green)" /> Hospital bills / repair invoices</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={18} color="var(--green)" /> Discharge summary / FIR (as applicable)</li>
              </ul>
              <p style={{ color: 'var(--muted)', marginTop: '16px', fontSize: '14px' }}>Send photos/PDFs on WhatsApp — we verify and file for you.</p>
            </div>
            <div className="hero-image">
              <img src={heroImg} alt="Digital data pipeline 3D illustration" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section services-section">
        <div className="container">
          <h2 className="section-title">What we do</h2>
          <p className="section-subtitle">
            End-to-end assistance for faster, fairer insurance settlements.
          </p>
          <div className="grid grid-3">
            <div className="service-card">
              <div className="service-icon">
                <FileCheck size={24} />
              </div>
              <h3>Document Prep</h3>
              <p>
                We verify and organize your bills, reports, and proofs to avoid rejections.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <Send size={24} />
              </div>
              <h3>Filing & Follow-ups</h3>
              <p>
                We submit claims online/offline and keep pushing until approval.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <BarChart3 size={24} />
              </div>
              <h3>Maximizing Benefits</h3>
              <p>
                We read the fine print and fight for the best possible settlement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="section" style={{ background: 'var(--soft)' }}>
        <div className="container">
          <h2 className="section-title">How it works</h2>
          <div className="grid grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            <div className="service-card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>1. Share Details</h3>
              <p style={{ fontSize: '14px' }}>Send docs on WhatsApp or email.</p>
            </div>
            <div className="service-card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>2. We Verify</h3>
              <p style={{ fontSize: '14px' }}>Quick review & policy check.</p>
            </div>
            <div className="service-card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>3. We File</h3>
              <p style={{ fontSize: '14px' }}>Accurate forms & submissions.</p>
            </div>
            <div className="service-card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>4. You Get Paid</h3>
              <p style={{ fontSize: '14px' }}>We track till settlement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section services-section">
        <div className="container">
          <h2 className="section-title">Pricing</h2>
          <p className="section-subtitle">Transparent plans. Pay for results.</p>
          <div className="grid grid-3">
            <div className="service-card">
              <h3>Basic</h3>
              <div style={{ fontSize: '32px', fontWeight: '900', color: 'var(--blue)', margin: '16px 0' }}>₹2,000–₹3,000</div>
              <p style={{ fontWeight: '600', marginBottom: '16px' }}>Claims up to ₹1.5L</p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>• Document guidance</li>
                <li>• Filing support</li>
                <li>• Email updates</li>
              </ul>
            </div>

            <div className="service-card" style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-12px', right: '24px', background: 'var(--blue)', color: 'white', padding: '4px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: 'bold' }}>POPULAR</div>
              <h3>Standard</h3>
              <div style={{ fontSize: '32px', fontWeight: '900', color: 'var(--blue)', margin: '16px 0' }}>5–7%</div>
              <p style={{ fontWeight: '600', marginBottom: '16px' }}>₹1.5L–₹5L claims</p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>• End-to-end handling</li>
                <li>• Priority follow-ups</li>
                <li>• WhatsApp support</li>
              </ul>
            </div>

            <div className="service-card">
              <h3>Premium</h3>
              <div style={{ fontSize: '32px', fontWeight: '900', color: 'var(--blue)', margin: '16px 0' }}>7–10%</div>
              <p style={{ fontWeight: '600', marginBottom: '16px' }}>₹5L+ or appeal cases</p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>• Senior expert team</li>
                <li>• Negotiation & appeals</li>
                <li>• No Claim, No Fee*</li>
              </ul>
            </div>
          </div>
          <p style={{ textAlign: 'center', marginTop: '24px', color: 'var(--muted)', fontSize: '14px' }}>*No Claim, No Fee available on select cases after initial review.</p>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="trusted-by" style={{ background: '#fff' }}>
        <div className="container">
          <p>Trusted By Industry Leaders</p>
          <div className="logos-container">
            <img src={logosImg} alt="Trusted Healthcare Organizations" style={{ mixBlendMode: 'multiply' }} />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section" style={{ background: 'var(--soft)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Start your claim</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 32px' }}>Fastest reply on WhatsApp. You can also email us.</p>
          <div className="hover-card" style={{ display: 'inline-flex', flexDirection: 'column', gap: '16px', background: '#fff', padding: '32px', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', textAlign: 'left', minWidth: '300px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>
              <strong>WhatsApp:</strong> <a href="https://wa.me/919493056780" target="_blank" rel="noopener noreferrer" className="contact-link">+91 94930 56780</a>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>
              <strong>Email:</strong> <a href="mailto:claimcare9@gmail.com" className="contact-link">claimcare9@gmail.com</a>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>Instagram:</strong> <a href="https://instagram.com/claim_care_" target="_blank" rel="noopener noreferrer" className="contact-link">@claim_care_</a>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ padding: '48px 0 32px', borderTop: '1px solid #e9eef6', background: '#fff', textAlign: 'center' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
          <img src={logoImg} alt="Claim Care Logo Subtle" style={{ height: '60px', opacity: 0.2, filter: 'grayscale(100%)' }} />
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', color: 'var(--muted)', fontSize: '14px' }}>
            <div>© 2026 Claim Care. All rights reserved.</div>
            <div className="footer-links" style={{ display: 'flex', gap: '16px' }}>
              <span>Privacy</span>
              <span>Terms</span>
              <span>Refund Policy</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/919493056780" target="_blank" rel="noopener noreferrer" style={{ position: 'fixed', right: '24px', bottom: '24px', background: '#25D366', color: '#fff', padding: '12px 24px', borderRadius: '999px', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(37,211,102,0.4)', zIndex: 1000 }}>
        WhatsApp Us
      </a>
    </div>
  );
}

export default App;
