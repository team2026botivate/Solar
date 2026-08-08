import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { RootLayout } from './layouts/RootLayout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { OurWork } from './pages/OurWork';
import { Topics } from './pages/Topics';
import { News } from './pages/News';
// import { Events } from './pages/Events';
// import { Membership } from './pages/Membership';
import { Contact } from './pages/Contact';

export const App: React.FC = () => {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RootLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="Chhattisgarh" element={<OurWork />} />
            <Route path="topics" element={<Topics />} />
            <Route path="news" element={<News />} />
            {/* <Route path="events" element={<Events />} /> */}
            {/* <Route path="membership" element={<Membership />} /> */}
            <Route path="contact" element={<Contact />} />
            {/* Catch-all redirect to Home */}
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
