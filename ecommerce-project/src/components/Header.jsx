import { useState } from 'react';
import { NavLink, useNavigate, useSearchParams } from 'react-router';
import CartIcon from '../assets/images/icons/cart-icon.png';
import SearchIcon from '../assets/images/icons/search-icon.png';
import OmnivoLogo from '../assets/images/icons/Omnivo-logo.png';
import './Header.css';

export function Header({ cart }) {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const searchText = searchParams.get('search');

    const [search, setSearch] = useState(searchText || '');

    const updateSearchInput = (event) => {
        setSearch(event.target.value);
    };

    const searchProducts = () => {
        navigate(`/?search=${search}`);
    };

    let totalQuantity = 0;

    cart.forEach((cartItem) => {
        totalQuantity += cartItem.quantity;
    });

    return (
        <div className="header-wrapper">
            {/* Top bar */}
            <div className="header-topbar">
                <span className="header-topbar-left">Omnivo — Your everyday marketplace</span>
                <span className="header-topbar-right">
                    <NavLink to="/orders" className="topbar-link">My Account</NavLink>
                </span>
            </div>

            {/* Main header */}
            <div className="header">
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
                    />
                    <button className="search-button" onClick={searchProducts}>
                        <img className="search-icon" src={SearchIcon} alt="Search" />
                    </button>
                </div>

                <div className="right-section">
                    <NavLink className="orders-link header-link" to="/orders">
                        <span className="orders-text">Orders</span>
                    </NavLink>

                    <NavLink className="cart-link header-link" to="/checkout">
                        <img className="cart-icon" src={CartIcon} alt="Cart" />
                        <div className="cart-quantity">{totalQuantity}</div>
                        <div className="cart-text">Cart</div>
                    </NavLink>
                </div>
            </div>

            {/* Navigation bar */}
            <nav className="header-navbar">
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
            </nav>
        </div>
    );
}
