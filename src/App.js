import "./App.css";
import Navbar from "../src/component/Navbar.jsx";
import Herosection from "../src/component/Herosection.jsx";
import About from "../src/component/About.jsx";
import Services from "../src/component/Services.jsx";
import Contact from "./component/Contact.jsx";
import Footer from "../src/component/Footer.jsx";
function App() {
  return (
    <>
      <Navbar />
      <Herosection />
      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
