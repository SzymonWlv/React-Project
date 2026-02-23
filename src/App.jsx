import "./App.css";
import AnimatedBack from "./assets/AnimatedBack.mp4";

import Navbar from "./components/Navbar";
import Main from "./components/Main";
import Aboutme from "./components/Aboutme";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app-container">
      {/* Background Video */}
      <video autoPlay loop muted playsInline className="bg-video">
        <source src={AnimatedBack} type="video/mp4" />
      </video>

      {/* Website Content */}
      <Navbar />
      <Main />
      <Aboutme />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
