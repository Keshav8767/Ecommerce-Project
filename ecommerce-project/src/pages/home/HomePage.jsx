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
                    <div className="hero-content">
                        <div className="hero-text">
                            <h1 className="hero-headline">Everything you love, in one place.</h1>
                            <p className="hero-subheading">
                                Shop electronics, fashion, home essentials and more on Omnivo.
                            </p>
                            <a href="/" className="hero-cta button-primary">Shop Now</a>
                        </div>
                        <div className="hero-image-placeholder">
                            <span>[ Hero Image ]</span>
                        </div>
                    </div>
                </section>

                {/* Trust badges */}
                <section className="trust-badges">
                    <div className="trust-badge">
                        <span className="trust-icon">🚚</span>
                        <strong className="trust-title">Free Delivery</strong>
                        <span className="trust-subtitle">On orders over $50</span>
                    </div>
                    <div className="trust-badge">
                        <span className="trust-icon">🔒</span>
                        <strong className="trust-title">Secure Payments</strong>
                        <span className="trust-subtitle">256-bit SSL encryption</span>
                    </div>
                    <div className="trust-badge">
                        <span className="trust-icon">↩️</span>
                        <strong className="trust-title">Easy Returns</strong>
                        <span className="trust-subtitle">30-day hassle-free returns</span>
                    </div>
                    <div className="trust-badge">
                        <span className="trust-icon">💬</span>
                        <strong className="trust-title">24/7 Support</strong>
                        <span className="trust-subtitle">We're always here for you</span>
                    </div>
                </section>

                {/* Featured Products */}
                {featuredProducts.length > 0 && (
                    <section className="featured-section">
                        <div className="section-header">
                            <h2 className="section-title">Featured Products</h2>
                            <a href="/#all-products" className="view-all-link link-primary">View All →</a>
                        </div>
                        <div className="featured-scroll">
                            <ProductsGrid products={featuredProducts} loadCart={loadCart} />
                        </div>
                    </section>
                )}

                {/* All Products */}
                <section id="all-products" className="all-products-section">
                    <div className="section-header">
                        <h2 className="section-title">All Products</h2>
                    </div>
                    <ProductsGrid products={products} loadCart={loadCart} />
                </section>
            </div>
        </>
    );
}
