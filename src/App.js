import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './Components/Navbar';
import SinglePage from './Pages/SinglePage';
import BackToTop from './Components/BackToTop';
import ScrollToTop from './Components/ScrollToTop';
import PrivacyPolicy from './Pages/PrivacyPolicy';
import TermsOfService from './Pages/TermsOfService';
import NotFound from './Pages/NotFound';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        {/* clip, not hidden: hidden would create a scroll container and stop the
            navbar from sticking to the top of the window */}
        <div className="min-h-screen overflow-x-clip bg-gray-50">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-blue-700 focus:font-medium focus:rounded-lg focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main" tabIndex={-1} className="focus:outline-none">
            <Routes>
              <Route path="/" element={<SinglePage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <BackToTop />
        </div>
      </Router>
    </MotionConfig>
  );
}

export default App;
