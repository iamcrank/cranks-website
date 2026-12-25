
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Intro from "./components/Intro";
import Services from "./components/Services";
import Approach from "./components/Approach";
import Work from "./components/Work";
import WhyCranks from "./components/WhyCranks";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Home />
        <Intro />
        <Services />
        <Approach />
        <Work />
        <WhyCranks />
        <About />
        <Contact />
      </main>

      <Footer />

      <WhatsAppButton />
    </>
  );
}

export default App;
