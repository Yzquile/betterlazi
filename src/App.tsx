import { NuqsAdapter } from 'nuqs/adapters/react';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Directory from './pages/Directory';
import About from './pages/About';
import Schools from './pages/Schools';
import Barangays from './pages/Barangays';
import Barangay from './pages/Barangay';
import ScrollToTop from './components/ui/ScrollToTop';
import Services from './pages/Services';
import Document from './pages/Document';
import Government from './pages/Government';
import Statistics from './pages/Statistics';
import Search from './pages/Search';
import Sitemap from './pages/Sitemap';
import Accessibility from './pages/Accessibility';
import FAQs from './pages/FAQs';
import { BrowserRouter as Router, Routes, Route } from 'react-router';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <NuqsAdapter>
          <div className="min-h-screen flex flex-col">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ed-paper focus:p-4 focus:text-ed-navy"
            >
              Skip to main content
            </a>
            <Navbar />
            <ScrollToTop />
            <div
              id="main-content"
              tabIndex={-1}
              className="flex flex-1 flex-col scroll-mt-40"
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/directory" element={<Directory />} />
                <Route path="/about" element={<About />} />
                <Route path="/schools" element={<Schools />} />
                <Route path="/barangays" element={<Barangays />} />
                <Route path="/barangays/:psgc" element={<Barangay />} />
                <Route path="/services/:category" element={<Services />} />
                <Route path="/services" element={<Services />} />
                <Route
                  path="/services/:category/:documentSlug"
                  element={<Document categoryType="service" />}
                />
                <Route path="/statistics" element={<Statistics />} />
                <Route path="/government/:category" element={<Government />} />
                <Route path="/government" element={<Government />} />
                <Route
                  path="/government/:category/:documentSlug"
                  element={<Document categoryType="government" />}
                />
                <Route path="/search" element={<Search />} />
                <Route path="/sitemap" element={<Sitemap />} />
                <Route path="/accessibility" element={<Accessibility />} />
                <Route path="/faqs" element={<FAQs />} />
                <Route path="/:lang/:documentSlug" element={<Document />} />
                <Route path="/:documentSlug" element={<Document />} />
              </Routes>
            </div>
            <Footer />
          </div>
        </NuqsAdapter>
      </Router>
    </HelmetProvider>
  );
}

export default App;
