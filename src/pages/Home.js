import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Shield, Truck, RotateCcw, Star, Search,
  Sparkles, Package, Headphones, ShieldCheck
} from 'lucide-react';
import { bestSellerService } from '../services/bestSellerService';
import './Home.css';

const Home = () => {
  const [bestsellers, setBestsellers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const response = await bestSellerService.getBestSellers();
        setBestsellers(response.data);
      } catch (error) {
        console.error('Failed to fetch best sellers:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBestSellers();
  }, []);

  const categories = [
    { name: 'Bats', image: 'https://via.placeholder.com/800x500/4F46E5/FFFFFF?text=Cricket+Bats', path: '/products?category=bats' },
    { name: 'Balls', image: 'https://via.placeholder.com/800x500/DC2626/FFFFFF?text=Cricket+Balls', path: '/products?category=balls' },
    { name: 'Pads', image: 'https://via.placeholder.com/800x500/059669/FFFFFF?text=Batting+Pads', path: '/products?category=pads' },
    { name: 'Gloves', image: 'https://via.placeholder.com/800x500/7C3AED/FFFFFF?text=Batting+Gloves', path: '/products?category=gloves' },
    { name: 'Helmets', image: 'https://via.placeholder.com/800x500/F59E0B/FFFFFF?text=Cricket+Helmets', path: '/products?category=helmets' },
    { name: 'Shoes', image: 'https://via.placeholder.com/800x500/EF4444/FFFFFF?text=Cricket+Shoes', path: '/products?category=shoes' }
  ];



  const brands = ['SS', 'SG', 'Kookaburra', 'GM', 'MRF', 'Gray-Nicolls'];

  return (
    <div className="home" data-page="home">
      {/* Announcement Bar */}
      <div className="announcement" role="region" aria-label="Store announcement">
        <p>
          🎉 Festive Offer: Get <strong>10% OFF</strong> on orders above ₹3,000 — use code <strong>PLAY10</strong>
        </p>
      </div>

      <main id="main-content">
        {/* Hero */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content container">
            <div className="hero-text">
              <h1 id="hero-title" className="hero-title">Premium Cricket Equipment</h1>
              <p className="hero-subtitle">
                Hand-picked gear from top brands. Built for power, balance, and control—so you can play at your best.
              </p>

              {/* Search CTA (non-functional placeholder; wire to your search later) */}
              <form className="hero-search" role="search" onSubmit={(e)=>e.preventDefault()} aria-label="Product search">
                <Search aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search bats, balls, gloves…"
                  aria-label="Search products"
                  autoComplete="off"
                />
                <button type="submit" className="btn btn-primary">
                  Search
                </button>
              </form>

              <div className="hero-ctas">
                <Link to="/products" className="btn btn-contrast" aria-label="Shop all products">
                  Shop Now <ArrowRight aria-hidden="true" />
                </Link>
                <Link to="/products?category=bats" className="btn btn-link">Browse Bats</Link>
              </div>

              <ul className="hero-points" aria-label="Key advantages">
                <li><ShieldCheck aria-hidden="true" /> Authentic brands only</li>
                <li><Package aria-hidden="true" /> Same-day dispatch (selected cities)</li>
                <li><Headphones aria-hidden="true" /> Expert support for sizing & pick</li>
              </ul>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="hero-badge">
                <Sparkles /> New season picks
              </div>
            </div>
          </div>
        </section>

        {/* Brand strip */}
        <section className="brands" aria-label="Trusted brands">
          <div className="container brands-row">
            {brands.map(b => (
              <div className="brand" key={b} aria-hidden="true">{b}</div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="categories" aria-labelledby="cat-title">
          <div className="container">
            <h2 id="cat-title" className="section-title">Shop by Category</h2>
            <div className="categories-grid" role="list">
              {categories.map((category) => (
                <Link
                  role="listitem"
                  key={category.name}
                  to={category.path}
                  className="category-card"
                  aria-label={`Shop ${category.name}`}
                >
                  <div className="category-image-wrapper">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      width="800"
                      height="500"
                    />
                  </div>
                  <div className="category-overlay" aria-hidden="true">
                    <h3 className="category-name">{category.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured collections (split banners) */}
        <section className="featured-splits" aria-label="Featured collections">
          <div className="container split-grid">
            <Link to="/products?collection=pro-series" className="split-card">
              <picture>
                <img
                  src="https://via.placeholder.com/1200x700/101827/FFFFFF?text=Pro+Series"
                  alt="Pro Series: premium willow bats and gloves"
                  loading="lazy"
                  width="1200"
                  height="700"
                />
              </picture>
              <div className="split-overlay">
                <h3>Pro Series</h3>
                <p>Match-ready specs tested by league players.</p>
                <span className="link">Explore</span>
              </div>
            </Link>

            <Link to="/products?collection=starter-kits" className="split-card">
              <picture>
                <img
                  src="https://via.placeholder.com/1200x700/0B132B/FFFFFF?text=Starter+Kits"
                  alt="Starter Kits: everything to get you game-ready"
                  loading="lazy"
                  width="1200"
                  height="700"
                />
              </picture>
              <div className="split-overlay">
                <h3>Starter Kits</h3>
                <p>All the essentials in one value bundle.</p>
                <span className="link">Build your kit</span>
              </div>
            </Link>
          </div>
        </section>

        {/* Bestsellers (scroll row) */}
        <section className="bestsellers" aria-labelledby="best-title">
          <div className="container">
            <div className="section-head">
              <h2 id="best-title" className="section-title">Bestsellers</h2>
              <Link to="/products" className="btn btn-small btn-ghost">View all</Link>
            </div>

            <div className="scroll-row" role="list">
              {loading ? (
                <div className="text-center py-8">Loading best sellers...</div>
              ) : bestsellers.length > 0 ? (
                bestsellers.map(item => (
                  <article className="product-card" key={item._id} role="listitem">
                    <Link to={`/product/${item.product._id}`} className="product-media">
                      <img
                        src={item.product.images?.[0] || 'https://via.placeholder.com/640x640/111827/FFFFFF?text=Product'}
                        alt={item.product.name}
                        loading="lazy"
                        width="640"
                        height="640"
                      />
                    </Link>
                    <div className="product-info">
                      <Link to={`/product/${item.product._id}`} className="product-name">{item.product.name}</Link>
                      <div className="product-meta">
                        <div className="rating" aria-label={`Rating ${item.product.rating} out of 5`}>
                          <Star aria-hidden="true" /> {item.product.rating || 0}
                        </div>
                        <div className="price">₹{item.product.price}</div>
                      </div>
                      <div className="product-actions">
                        <Link to={`/product/${item.product._id}`} className="btn btn-small btn-primary">
                          View
                        </Link>
                        <button className="btn btn-small btn-ghost" type="button" aria-label="Add to wishlist">
                          Wishlist
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="text-center py-8">No best sellers available</div>
              )}
            </div>
          </div>
        </section>

        {/* Value props */}
        <section className="value-props" aria-label="Why shop with us">
          <div className="container props-grid">
            <div className="prop">
              <div className="prop-icon"><Truck /></div>
              <h3>Fast, Free Shipping</h3>
              <p>Free shipping across India on orders over ₹3,000.</p>
            </div>
            <div className="prop">
              <div className="prop-icon"><Shield /></div>
              <h3>Secure Payment</h3>
              <p>Razorpay/UPI/cards with PCI-DSS compliance.</p>
            </div>
            <div className="prop">
              <div className="prop-icon"><RotateCcw /></div>
              <h3>Easy Returns</h3>
              <p>30-day hassle-free returns & size exchanges.</p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="testimonials" aria-labelledby="test-title">
          <div className="container">
            <h2 id="test-title" className="section-title">Players love us</h2>
            <div className="test-grid">
              <blockquote className="quote" aria-label="Customer review">
                <p>“The bat pickup is unreal. Got my highest score this season.”</p>
                <footer>— Arjun, Club Opener</footer>
              </blockquote>
              <blockquote className="quote" aria-label="Customer review">
                <p>“Quick delivery before a tournament and great sizing help.”</p>
                <footer>— Rhea, All-rounder</footer>
              </blockquote>
              <blockquote className="quote" aria-label="Customer review">
                <p>“Value bundles are perfect for our academy newcomers.”</p>
                <footer>— Coach Imran</footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="newsletter" aria-labelledby="news-title">
          <div className="container news-wrap">
            <div className="news-text">
              <h2 id="news-title">Get match-winning deals</h2>
              <p>Sign up for drops, tips & early access.</p>
            </div>
            <form className="news-form" onSubmit={(e)=>e.preventDefault()} aria-label="Subscribe to newsletter">
              <label className="sr-only" htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="you@example.com" required />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq" aria-labelledby="faq-title">
          <div className="container">
            <h2 id="faq-title" className="section-title">FAQs</h2>
            <details className="faq-item">
              <summary>How do I choose the right bat size?</summary>
              <p>Use our size guide on each bat page. You can also message support with your height & role.</p>
            </details>
            <details className="faq-item">
              <summary>Do you knock-in bats before shipping?</summary>
              <p>Yes, add “Knocking & Oiling” at checkout. We’ll prep it for nets.</p>
            </details>
            <details className="faq-item">
              <summary>What is your return policy?</summary>
              <p>30-day returns (unused, with tags). Defects are fully covered under warranty.</p>
            </details>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Cricket Store</h3>
              <p className="text-gray-300 mb-4">
                Your trusted partner for premium cricket equipment. Quality gear for players at every level.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
                <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/products" className="text-gray-300 hover:text-white">All Products</Link></li>
                <li><Link to="/products?category=bats" className="text-gray-300 hover:text-white">Cricket Bats</Link></li>
                <li><Link to="/products?category=balls" className="text-gray-300 hover:text-white">Cricket Balls</Link></li>
                <li><Link to="/products?category=gloves" className="text-gray-300 hover:text-white">Gloves</Link></li>
                <li><Link to="/products?category=pads" className="text-gray-300 hover:text-white">Pads</Link></li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">Contact Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Shipping Info</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Returns & Exchanges</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Size Guide</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Track Order</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-gray-300">
                <p>📧 support@cricketstore.com</p>
                <p>📞 +91 98765 43210</p>
                <p>📍 123 Sports Street, Mumbai, India</p>
                <p>🕒 Mon-Sat: 9AM-8PM</p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Cricket Store. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
