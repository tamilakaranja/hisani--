import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import GalleryPage from "./pages/GalleryPage.jsx";
import Support from "./pages/Support";
import Contact from "./pages/Contact";
import Footer from "./components/Footer.jsx";
import LoginPage from "./pages/LoginPage.jsx";


export default function App() {
  return (
    <BrowserRouter>
   
         <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/about" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<LandingPage />} />
        <Route path="/support" element={<Support />} />
        <Route path="/contact" element={<Contact />} />
           <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  );
}