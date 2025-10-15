import Header from './Header.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Gallery from './Gallery.jsx';
import FAQ from './FAQ.jsx';
import CTA from './CTA.jsx';
import Footer from './Footer.jsx'; // capital F
import Contact from './Contact.jsx';

function App() {
  return (
    <>
      <Header />
      <main className="main-content">
        <h1 className="m">I'm Mujaheed</h1>
        <h2 className="m1">A Web Developer with</h2>

        <p className="m2">
          “When you truly want to achieve your goals, you must stay consistent, remain patient, 
          and work hard every single day — because success is built through persistence, not luck.”
        </p>

        <div className="stats">
          <div>
            <h2>70%</h2>
            <p>Job Achievement</p>
          </div>
          <div>
            <h2>$9.4m</h2>
            <p>Job Achievement</p>
          </div>
          <div>
            <h2>2.5k</h2>
            <p>Job Achievement</p>
          </div>
        </div>

        <div className="extra-section">
          <h3 className="mj">Hello Guys</h3>
          <p className="mjj">
            I hope everything is going very well. I’m very excited to share with you a few pages 
            of the Atlantis Portfolio Template I prepared for Flowbase.
          </p>
        </div>

        <div className="yellow-line"></div>
      </main>

      <Gallery />
      <FAQ />
      <CTA />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
