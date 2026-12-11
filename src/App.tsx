import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { ContactFooter } from './components/ContactFooter';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ResumePage } from './pages/ResumePage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { GreetingIntro } from './components/GreetingIntro';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="min-h-screen bg-black text-white">
          <GreetingIntro />
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/playground" element={<PlaygroundPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
          <ContactFooter />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
