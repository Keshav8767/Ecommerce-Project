import { useState } from 'react';
import { NavLink, useNavigate, useSearchParams, Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import CartIcon from '../assets/images/icons/cart-icon.png';
import OmnivoLogo from '../assets/images/icons/Omnivo-logo.svg';
import './Header.css';

export function Header({ cart }) {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { user, signOut } = useAuth();
    const [showUserMenu, setShowUserMenu] = useState(false);

    const searchText = searchParams.get('search');

    const [search, setSearch] = useState(searchText || '');

    const updateSearchInput = (event) => {
        setSearch(event.target.value);
    };

    const searchProducts = () => {
        navigate(`/?search=${search}`);
    };

    const handleLogout = async () => {
        await signOut();
        setShowUserMenu(false);
        navigate('/');
    };

    let totalQuantity = 0;

    cart.forEach((cartItem) => {
        totalQuantity += cartItem.quantity;
    });

    return (
        <div className="header-wrapper">
            {/* Main header */}
            <div className="header">
                <div className="header-inner">
                    <div className="left-section">
                        <NavLink to="/" className="header-link logo-link">
                            <img className="logo" src={OmnivoLogo} alt="Omnivo" />
                        </NavLink>
                    </div>

                    <div className="middle-section">
                        <input
                            className="search-bar"
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={updateSearchInput}
                            onKeyDown={(e) => e.key === 'Enter' && searchProducts()}
                            aria-label="Search products"
                        />
                        <button className="search-button" onClick={searchProducts} aria-label="Search">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                        </button>
                    </div>

                    <div className="right-section">
                        {user ? (
                            <>
                                <div className="user-menu-container">
                                    <button 
                                        className="user-button header-link"
                                        onClick={() => setShowUserMenu(!showUserMenu)}
                                        aria-expanded={showUserMenu}
                                        aria-haspopup="true"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                            <circle cx="12" cy="7" r="4"/>
                                        </svg>
                                        <span className="user-name">{user.user_metadata?.name || 'Account'}</span>
                                        <svg className={`dropdown-arrow ${showUserMenu ? 'open' : ''}`} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="6 9 12 15 18 9"/>
                                        </svg>
                                    </button>
                                    
                                    {showUserMenu && (
                                        <div className="user-dropdown">
                                            <div className="user-dropdown-header">
                                                <div className="user-email">{user.email}</div>
                                            </div>
                                            <NavLink to="/orders" className="dropdown-link" onClick={() => setShowUserMenu(false)}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                                                    <line x1="3" y1="6" x2="21" y2="6"/>
                                                    <path d="M16 10a4 4 0 0 1-8 0"/>
                                                </svg>
                                                My Orders
                                            </NavLink>
                                            <button className="dropdown-link logout-link" onClick={handleLogout}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                                                    <polyline points="16 17 21 12 16 7"/>
                                                    <line x1="21" y1="12" x2="9" y2="12"/>
                                                </svg>
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="header-link auth-link">
                                    <span>Login</span>
                                </Link>
                                <Link to="/signup" className="header-link auth-link signup-link">
                                    <span>Sign Up</span>
                                </Link>
                            </>
                        )}

                        <NavLink className="cart-link header-link" to="/checkout">
                            <img className="cart-icon" src={CartIcon} alt="Cart" />
                            <div className="cart-quantity">{totalQuantity}</div>
                            <div className="cart-text">Cart</div>
                        </NavLink>
                    </div>
                </div>
            </div>

            {/* Navigation bar */}
            <nav className="header-navbar">
                <div className="navbar-inner">
                    <div className="navbar-categories">
                        <NavLink to="/?search=electronics" className="nav-link">Electronics</NavLink>
                        <NavLink to="/?search=mobiles" className="nav-link">Mobiles &amp; Accessories</NavLink>
                        <NavLink to="/?search=fashion" className="nav-link">Fashion</NavLink>
                        <NavLink to="/?search=home" className="nav-link">Home &amp; Kitchen</NavLink>
                        <NavLink to="/?search=beauty" className="nav-link">Beauty &amp; Personal Care</NavLink>
                        <NavLink to="/?search=grocery" className="nav-link">Grocery</NavLink>
                        <NavLink to="/?search=books" className="nav-link">Books &amp; Stationery</NavLink>
                        <NavLink to="/?search=sports" className="nav-link">Sports &amp; Fitness</NavLink>
                        <NavLink to="/?search=toys" className="nav-link">Toys &amp; Baby Care</NavLink>
                    </div>
                    <div className="navbar-highlights">
                        <NavLink to="/?search=sale" className="nav-link nav-link-sale">Sale</NavLink>
                        <NavLink to="/?search=new" className="nav-link">New Arrivals</NavLink>
                        <NavLink to="/?search=best" className="nav-link">Best Sellers</NavLink>
                    </div>
                </div>
            </nav>
        </div>
    );
}
