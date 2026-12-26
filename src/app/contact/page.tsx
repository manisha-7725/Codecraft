export default function ContactPage() {
  return (
    <main className="inner-page">
      <section className="programs-page-hero">
        <div className="container">
          <div className="eyebrow">CONTACT KODE QRAFT</div>
          <h1>
            Let&apos;s find the right
            <span> learning path.</span>
          </h1>
          <p>
            Reach out to our team to discuss your child&apos;s grade,
            interests, and suitable class schedules.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-qr-layout">
          <div className="contact-copy">
            <div className="eyebrow light">START A CONVERSATION</div>
            <h2>Reach out directly.</h2>
            <p>
              Connect with our team on WhatsApp or Gmail and we will help
              recommend the right program and schedule.
            </p>

            <div className="contact-shortcuts">
              <a
                href="https://wa.me/9779763376261"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>☏</span>
                <span>
                  <b>WhatsApp</b>
                  <small>+977 9763376261</small>
                </span>
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=support.kodeqraft@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>✉</span>
                <span>
                  <b>Gmail</b>
                  <small>support.kodeqraft@gmail.com</small>
                </span>
              </a>
            </div>
          </div>

          <div className="whatsapp-qr-card">
            <img
              src="/whatsapp-qr.jpg"
              alt="Scan to chat with Kode Qraft on WhatsApp"
              className="whatsapp-qr-image"
            />
            <p>Scan QR code to enquire on WhatsApp</p>
          </div>
        </div>
      </section>
    </main>
  );
}
