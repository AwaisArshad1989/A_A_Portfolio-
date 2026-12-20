import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { NeuralBackground } from './components/NeuralBackground';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SkillsPage } from './pages/SkillsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { EducationPage } from './pages/EducationPage';
import { ContactPage } from './pages/ContactPage';

const pageTitles: Record<string, string> = {
  '/': 'Aliza Asad | Associate Software Engineer & Full-Stack MERN Developer',
  '/about': 'About | Aliza Asad — Software Engineer',
  '/skills': 'Technical Skills | Aliza Asad — Full-Stack MERN Developer',
  '/experience': 'Experience | Aliza Asad — InfoTech Group Private Limited',
  '/projects': 'Featured Projects | Aliza Asad — Software Engineering Portfolio',
  '/education': 'Education | Aliza Asad — UET Lahore CS',
  '/contact': 'Contact | Aliza Asad — Software Engineer',
};

function ScrollAndTitleManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = pageTitles[pathname] || pageTitles['/'];
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollAndTitleManager />
          <div className="relative flex min-h-dvh flex-col">
            <NeuralBackground />
            <Navbar />
            <main id="main-content" className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/skills" element={<SkillsPage />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/education" element={<EducationPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
