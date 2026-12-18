import {
  BrowserRouter as Router,
  Routes,
  Route,
  BrowserRouter,
} from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./components/pages/home/Home";
import AboutComponent from "./components/pages/about/AboutComponent";
import BlogComponent from "./components/pages/blog/BlogComponent";
import Portfolio from "./components/pages/portfolio/Portfolio";
import ContactComponent from "./components/pages/contact/ContactComponent";
import Pricing from "./components/pages/pricing/Pricing";
import WhatsAppButton from "./components/pages/WhatsAppButton";

function App() {
  return (
    <>
    <WhatsAppButton/>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutComponent />} />
          <Route path="/blog" element={<BlogComponent />} />
          <Route path="/portfolio" element={<Portfolio/>}/>
          <Route path="/contact" element={<ContactComponent/>}/>
           <Route path="/pricing" element={<Pricing/>}/>
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
