import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Header } from '../../components/Header';
import './HomePage.css';
import { ProductsGrid } from './ProductsGrid';

export function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([]);
    const [searchParams] = useSearchParams();
    const search = searchParams.get('search');

    useEffect(() => {
        const getHomeData = async () => {
            const urlPath = search ? `/api/products?search=${search}` : '/api/products';
            const response = await axios.get(urlPath);
            setProducts(response.data);
        };

        getHomeData();
    }, [search]);

    const featuredProducts = products.slice(0, 6);

    return (
        <>
            <title>Omnivo — Everything you love, in one place</title>
            <link rel="icon" type="image/svg+xml" href="home-favicon.png" />

            <Header cart={cart} />

            <div className="home-page">
                {/* Hero section */}
                <section className="hero-section">
                    <div className="hero-content page-container">
                        <div className="hero-text">
                            <h1 className="hero-headline">Everything you love, in one place.</h1>
                            <p className="hero-subheading">
                                Shop electronics, fashion, home essentials and more.
                            </p>
                            <a href="/" className="hero-cta button-primary">Shop Now</a>
                        </div>
                        <div className="hero-decorative" aria-hidden="true">
                            <a href="/?search=electronics" className="hero-category-card">
                                <img src="/images/products/intermediate-composite-basketball.jpg" alt="Electronics" className="hero-category-image" />
                                <span className="hero-category-label">Electronics</span>
                            </a>
                            <a href="/?search=fashion" className="hero-category-card">
                                <img src="/images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg" alt="Fashion" className="hero-category-image" />
                                <span className="hero-category-label">Fashion</span>
                            </a>
                            <a href="/?search=home" className="hero-category-card">
                                <img src="/images/products/elegant-white-dinner-plate-set.jpg" alt="Home & Kitchen" className="hero-category-image" />
                                <span className="hero-category-label">Home & Kitchen</span>
                            </a>
                            <a href="/?search=sports" className="hero-category-card">
                                <img src="/images/products/athletic-skateboard-shoes-gray.jpg" alt="Sports & Fitness" className="hero-category-image" />
                                <span className="hero-category-label">Sports & Fitness</span>
                            </a>
                        </div>
                    </div>
                </section>

                {/* Trust badges */}
                <section className="trust-badges">
                    <div className="page-container trust-badges-inner">
                    <div className="trust-badge">
                        <span className="trust-icon" style={{ color: '#3B1C4A' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                        </span>
                        <strong className="trust-title">Free Delivery</strong>
                    </div>
                    <div className="trust-badge">
                        <span className="trust-icon" style={{ color: '#3B1C4A' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        </span>
                        <strong className="trust-title">Secure Payments</strong>
                    </div>
                    <div className="trust-badge">
                        <span className="trust-icon" style={{ color: '#3B1C4A' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.74"/></svg>
                        </span>
                        <strong className="trust-title">Easy Returns</strong>
                    </div>
                    <div className="trust-badge">
                        <span className="trust-icon" style={{ color: '#3B1C4A' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                        </span>
                        <strong className="trust-title">24/7 Support</strong>
                    </div>
                    </div>
                </section>

                {/* Featured Products */}
                {featuredProducts.length > 0 && (
                    <section className="featured-section">
                        <div className="page-container">
                            <div className="section-header">
                                <h2 className="section-title">Featured Products</h2>
                                <a href="/#all-products" className="view-all-link link-primary">View All →</a>
                            </div>
                            <div className="featured-scroll">
                                <ProductsGrid products={featuredProducts} loadCart={loadCart} />
                            </div>
                        </div>
                    </section>
                )}

                {/* All Products */}
                <section id="all-products" className="all-products-section">
                    <div className="page-container">
                        <div className="section-header">
                            <h2 className="section-title">All Products</h2>
                        </div>
                        <ProductsGrid products={products} loadCart={loadCart} />
                    </div>
                </section>
            </div>
        </>
    );
}
