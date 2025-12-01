import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import AboutUs from './components/AboutUs';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

const products = [
  {
    id: 1,
    title: 'Measuring Cylinders',
    description: 'High-precision graduated cylinders for accurate volume measurement in laboratories.',
    image: '/images/images/measuring cylinders.jpeg',
    category: 'Glassware'
  },
  {
    id: 2,
    title: 'Laboratory Funnels',
    description: 'Premium quality glass and plastic funnels for safe liquid and powder transfer.',
    image: '/images/images/funnels.jpeg',
    category: 'Glassware'
  },
  {
    id: 3,
    title: 'Pipettes',
    description: 'Accurate and precise pipettes for all your liquid handling needs in the lab.',
    image: '/images/images/pipette.jpeg',
    category: 'Liquid Handling'
  },
  {
    id: 4,
    title: 'Beakers',
    description: 'High-quality laboratory beakers for mixing, measuring, and heating liquids.',
    image: '/images/images/beakers.jpeg',
    category: 'Glassware'
  },
  {
    id: 5,
    title: 'Test Tubes',
    description: 'Durable test tubes for various laboratory applications and experiments.',
    image: '/images/images/test tubes.jpeg',
    category: 'Glassware'
  },
  {
    id: 6,
    title: 'Laboratory Flasks',
    description: 'High-quality flasks for mixing, heating, and storing liquids in the lab.',
    image: '/images/images/flask.jpeg',
    category: 'Glassware'
  }
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="app">
      <Navbar isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
      
      <main className="main-content">
        <Routes>
            <Route path="/" element={
              <>
                <section className="hero">
                  <div className="container">
                    <h1>Premium Laboratory Equipment</h1>
                    <p>High-quality lab supplies for your research and experiments</p>
                    <a href="#products" className="btn">Explore Products</a>
                  </div>
                </section>
                
                <section id="products" className="products-section">
                  <div className="container">
                    <div className="section-title">
                      <h2>Our Products</h2>
                      <p>High-quality laboratory equipment for your research needs</p>
                    </div>
                    <div className="products-grid">
                      {products.map((product) => (
                        <ProductCard
                          key={product.id}
                          title={product.title}
                          description={product.description}
                          image={product.image}
                          category={product.category}
                        />
                      ))}
                    </div>
                  </div>
                </section>
                
                <AboutUs />
                <WhyChooseUs />
                <Contact />
              </>
            } />
            
            <Route path="/about" element={<AboutUs />} />
            <Route path="/products" element={
              <section className="products-page">
                <div className="container">
                  <h1>Our Products</h1>
                  <div className="products-grid">
                    {products.map((product) => (
                      <ProductCard
                        key={product.id}
                        icon={product.icon}
                        title={product.title}
                        description={product.description}
                      />
                    ))}
                  </div>
                </div>
              </section>
            } />
            <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
