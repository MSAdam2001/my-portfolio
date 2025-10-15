import './Contact.css';
import mujaheed from '../images/mujaheed.jpg';

function Contact() {
  return (
    <section className="contact">
      <img src={mujaheed} alt="Mujaheed Said" className="profile-pic" />

      <h2>Contact Me</h2>
      <p>Idan kana so mu tuntuba, ga hanyoyin da zaka iya amfani da su.</p>

      <div className="contact-info">
        <p><strong>Email:</strong> mujaheedsaid8003@gmail.com</p>
        <p><strong>Phone:</strong> +234 706 941 9285</p>
        <p><strong>Location:</strong> Kano, Nigeria</p>
      </div>

      <div className="social-links">
        <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://twitter.com/yourusername" target="_blank" rel="noreferrer">Twitter</a>
      </div>
    </section>
  );
}

export default Contact;
