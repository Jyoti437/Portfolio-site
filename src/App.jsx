import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Project";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import SocialLinks from "./components/SocialLinks";
import Footer from "./components/Footer";
function App() {
  return(
    <>
    <Navbar />
    <Hero />
    <Services />
    <Projects />
   <Skills/>
   <Contact/>
   <SocialLinks/>
   <Footer/>
    </>
  );
}

export default App;