
import { siteContent } from "../data/content";

export default function Contact() {
  const { contact } = siteContent;

  return (
    <section id="contact" className="content-section contact-section">
      <div className="container">
        <div className="contact-heading">
          <h2>联络方式</h2>
          <span>CONTACT</span>
        </div>

        <div className="contact-grid">
          <div className="contact-item">
            <span className="contact-label">手机号</span>
            <p>{contact.phone}</p>
          </div>

          <div className="contact-item">
            <span className="contact-label">微信</span>
            <p>{contact.wechat}</p>
          </div>

          <div className="contact-item">
            <span className="contact-label">邮箱</span>
            <p>{contact.email}</p>
          </div>

          <div className="contact-item">
            <span className="contact-label">所在地</span>
            <p>{contact.location}</p>
          </div>
        </div>

        <div className="contact-availability">
          <span className="availability-dot" />
          <span>{contact.availability}</span>
        </div>
      </div>
    </section>
  );
}
