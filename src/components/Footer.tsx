import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <img src="/kodeqraft-logo.jpg" alt="Kode Qraft" />
          <p>Learning today. Creating tomorrow.</p>
          <p>Built for curious minds, from KG to Grade 12.</p>
        </div>
        <div className="footer-column">
          <b>Explore</b>
          <Link href="/programs">Programs</Link>
          <Link href="/how-it-works">How It Works</Link>
          <Link href="/about">About Kode Qraft</Link>
        </div>
        <div className="footer-column">
          <b>For families</b>
          <Link href="/#parents">Parent information</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/testimonials">Testimonials</Link>
        </div>
        <div className="footer-column">
          <b>Get started</b>
          <Link href="/contact">Make an enquiry</Link>
          <Link href="/#faq">FAQs</Link>
          <a href="https://wa.me/9779763376261" target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Kode Qraft. All rights reserved.</span>
        <span>Built for curious minds, from KG to Grade 12.</span>
      </div>
    </footer>
  );
}
