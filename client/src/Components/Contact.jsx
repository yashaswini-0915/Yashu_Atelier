import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-heading">
        <span>LET'S CONNECT</span>
        <h2>Have Something Beautiful in Mind?</h2>
        <p>
          Tell us about your dream outfit. Let's create something
          special together.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Get In Touch</h3>
          <p>
            Whether you have a design idea or want to explore
            our collections, we'd love to hear from you.
          </p>

          <div className="contact-detail">
            <span>✉</span>
            <p>hello@yashuatelier.com</p>
          </div>

          <div className="contact-detail">
            <span>✦</span>
            <p>Bangalore, Karnataka, India</p>
          </div>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />
          <textarea
            placeholder="Tell us about your design..."
            rows="5"
            required
          ></textarea>

          <button type="button" disabled>
            Coming Soon
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;