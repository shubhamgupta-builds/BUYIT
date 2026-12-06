
import { useEffect, useMemo, useState } from 'react';
import {
    Search, ShoppingBag, X, ArrowRight,
    Heart, Star, Truck, ShieldCheck, RefreshCw,
    Trash2
} from 'lucide-react';
import './Storefront.css';

const products = [
    { id: 1, name: 'Wireless Bluetooth Speaker', category: 'Electronics', price: 899, oldPrice: 1299, rating: 4.8, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=85' },
    { id: 2, name: 'Modern Table Lamp', category: 'Home & Living', price: 699, oldPrice: 999, rating: 4.7, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&q=85' },
    { id: 3, name: 'Smart Watch', category: 'Electronics', price: 1499, oldPrice: 1999, rating: 4.9, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85' },
    { id: 4, name: 'Minimal Desk Organizer', category: 'Accessories', price: 499, oldPrice: 699, rating: 4.6, image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700&q=85' },
    { id: 5, name: 'Premium Headphones', category: 'Electronics', price: 1199, oldPrice: 1599, rating: 4.8, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=85' },
    { id: 6, name: 'Modern Home Decor', category: 'Home & Living', price: 799, oldPrice: 1099, rating: 4.7, image: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=700&q=85' },
    { id: 7, name: 'Portable Camera', category: 'Electronics', price: 1899, oldPrice: 2499, rating: 4.9, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700&q=85' },
    { id: 8, name: 'Lifestyle Bottle', category: 'Accessories', price: 399, oldPrice: 599, rating: 4.5, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&q=85' }
];

const categories = [
    { name: 'Electronics', subtitle: 'Smart everyday tech', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700&q=85' },
    { name: 'Home & Living', subtitle: 'Make life beautiful', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700&q=85' },
    { name: 'Accessories', subtitle: 'Everyday essentials', image: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=700&q=85' }
];

export default function Storefront() {

    // LOAD SAVED CART
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem('buyit_cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch {
            return [];
        }
    });

    const [activeCategory, setActiveCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [searchOpen, setSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [notice, setNotice] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [detailQuantity, setDetailQuantity] = useState(1);

    // SAVE CART AUTOMATICALLY
    useEffect(() => {
        try {
            localStorage.setItem('buyit_cart', JSON.stringify(cart));
        } catch (error) {
            console.error('Unable to save cart:', error);
        }
    }, [cart]);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesCategory =
                activeCategory === 'All' || product.category === activeCategory;

            const matchesSearch =
                product.name.toLowerCase().includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, search]);

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const cartTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    // SHIPPING CALCULATION
    const shippingCharge = cartTotal === 0 || cartTotal >= 999 ? 0 : 49;
    const grandTotal = cartTotal + shippingCharge;
    const amountForFreeShipping = Math.max(0, 999 - cartTotal);

    const showNotice = message => {
        setNotice(message);
        setTimeout(() => setNotice(''), 2200);
    };

    // ADD TO CART
    const addToCart = (product, amount = 1) => {
        setCart(current => {
            const existing = current.find(item => item.id === product.id);

            if (existing) {
                return current.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + amount }
                        : item
                );
            }

            return [...current, { ...product, quantity: amount }];
        });

        showNotice(`${product.name} added to cart`);
    };

    // CHANGE QUANTITY
    const changeQuantity = (id, amount) => {
        setCart(current =>
            current
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity + amount }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    };

    // REMOVE PRODUCT
    const removeFromCart = id => {
        const removedItem = cart.find(item => item.id === id);

        setCart(current =>
            current.filter(item => item.id !== id)
        );

        if (removedItem) {
            showNotice(`${removedItem.name} removed from cart`);
        }
    };

    // CLEAR ENTIRE CART
    const clearCart = () => {
        setCart([]);
        showNotice('Cart cleared successfully');
    };

    const openProductDetails = product => {
        setSelectedProduct(product);
        setDetailQuantity(1);
        setMenuOpen(false);
        setSearchOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const selectCategory = category => {
        setSelectedProduct(null);
        setActiveCategory(category);
        setMenuOpen(false);

        setTimeout(() => {
            document.getElementById('products')?.scrollIntoView({
                behavior: 'smooth'
            });
        }, 50);
    };

    const toggleSearch = () => {
        setSearchOpen(current => !current);
        setMenuOpen(false);
    };

    const closeSearch = () => {
        setSearchOpen(false);
        setSearch('');
    };

    return (
        <div className="storefront">

            <div className="store-announcement">
                <p>Free shipping on orders above ₹999</p>
            </div>

            <header className="store-header">

                <button
                    className={`mobile-menu-btn ${menuOpen ? 'is-active' : ''}`}
                    onClick={() => {
                        setMenuOpen(current => !current);
                        setSearchOpen(false);
                    }}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav className={`store-nav ${menuOpen ? 'nav-open' : ''}`}>
                    <button onClick={() => {
                        setSelectedProduct(null);
                        setMenuOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}>
                        Home
                    </button>

                    <button onClick={() => selectCategory('Electronics')}>
                        Electronics
                    </button>

                    <button onClick={() => selectCategory('Home & Living')}>
                        Home & Living
                    </button>

                    <button onClick={() => selectCategory('Accessories')}>
                        Accessories
                    </button>
                </nav>

                <a
                    className="store-logo"
                    href="#home"
                    onClick={() => {
                        setSelectedProduct(null);
                        setMenuOpen(false);
                    }}
                >
                    BUYIT<span>.</span>
                </a>

                <div className="store-actions">

                    <button
                        className={`header-icon search-toggle ${searchOpen ? 'search-active' : ''}`}
                        onClick={toggleSearch}
                        aria-label={searchOpen ? 'Close search' : 'Open search'}
                        aria-expanded={searchOpen}
                    >
                        <Search className="search-icon" size={21} />
                        <X className="search-close-icon" size={21} />
                    </button>

                    <button
                        className="header-icon cart-icon"
                        onClick={() => setCartOpen(true)}
                        aria-label="Shopping cart"
                    >
                        <ShoppingBag size={21} />
                        <span>{cartCount}</span>
                    </button>

                </div>
            </header>

            <div className={`search-panel ${searchOpen ? 'search-panel-open' : ''}`}>
                <div className="store-search">
                    <Search size={19} />

                    <input
                        placeholder="Search products..."
                        value={search}
                        tabIndex={searchOpen ? 0 : -1}
                        onChange={e => {
                            setSearch(e.target.value);
                            setSelectedProduct(null);
                        }}
                    />

                    <button
                        onClick={closeSearch}
                        aria-label="Close search"
                        tabIndex={searchOpen ? 0 : -1}
                    >
                        <X size={19} />
                    </button>
                </div>
            </div>

            <main>

                {selectedProduct ? (

                    <section className="product-details-page">

                        <button
                            className="back-products-btn"
                            onClick={() => setSelectedProduct(null)}
                        >
                            ← Back to Products
                        </button>

                        <div className="product-details-layout">

                            <div className="details-image">
                                <img src={selectedProduct.image} alt={selectedProduct.name} />

                                <span>
                                    {Math.round((1 - selectedProduct.price / selectedProduct.oldPrice) * 100)}% OFF
                                </span>
                            </div>

                            <div className="details-info">

                                <span className="product-category">{selectedProduct.category}</span>
                                <h1>{selectedProduct.name}</h1>

                                <div className="details-rating">
                                    <Star size={17} fill="currentColor" />
                                    {selectedProduct.rating} / 5
                                </div>

                                <div className="details-price">
                                    <strong>₹{selectedProduct.price.toLocaleString('en-IN')}</strong>
                                    <del>₹{selectedProduct.oldPrice.toLocaleString('en-IN')}</del>
                                </div>

                                <p className="details-description">
                                    Discover the perfect everyday essential with {selectedProduct.name}.
                                    Thoughtfully selected to bring convenience, style and value to your everyday life.
                                </p>

                                <div className="details-quantity">
                                    <span>Quantity</span>
                                    <div>
                                        <button onClick={() => setDetailQuantity(q => Math.max(1, q - 1))}>−</button>
                                        <strong>{detailQuantity}</strong>
                                        <button onClick={() => setDetailQuantity(q => q + 1)}>+</button>
                                    </div>
                                </div>

                                <button
                                    className="primary-btn details-add-btn"
                                    onClick={() => {
                                        addToCart(selectedProduct, detailQuantity);
                                        setCartOpen(true);
                                    }}
                                >
                                    Add to Cart — ₹{(selectedProduct.price * detailQuantity).toLocaleString('en-IN')}
                                    <ShoppingBag size={18} />
                                </button>

                                <div className="details-benefits">
                                    <p><Truck size={18} /> Free shipping above ₹999</p>
                                    <p><ShieldCheck size={18} /> Secure shopping</p>
                                    <p><RefreshCw size={18} /> Easy returns</p>
                                </div>

                            </div>
                        </div>
                    </section>

                ) : (

                    <>

                        <section className="store-hero" id="home">
                            <div className="hero-content">
                                <span className="hero-eyebrow">SMARTER LIVING STARTS HERE</span>

                                <h1>Good things.<br />Smart choices.</h1>

                                <p>
                                    Discover everyday essentials and clever gadgets
                                    that make your life simpler and better.
                                </p>

                                <button
                                    className="primary-btn"
                                    onClick={() => document.getElementById('products')?.scrollIntoView({
                                        behavior: 'smooth'
                                    })}
                                >
                                    Explore Collection <ArrowRight size={18} />
                                </button>
                            </div>

                            <div className="hero-image">
                                <img
                                    src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&q=90"
                                    alt="Modern collection of gadgets"
                                />

                                <div className="hero-image-label">
                                    <span>THE SMART COLLECTION</span>
                                    <strong>Everyday, upgraded.</strong>
                                </div>
                            </div>
                        </section>

                        <section className="store-benefits">
                            <div>
                                <Truck />
                                <span><strong>Free Shipping</strong><small>On orders above ₹999</small></span>
                            </div>
                            <div>
                                <ShieldCheck />
                                <span><strong>Secure Shopping</strong><small>Safe checkout experience</small></span>
                            </div>
                            <div>
                                <RefreshCw />
                                <span><strong>Easy Returns</strong><small>Simple return process</small></span>
                            </div>
                        </section>

                        <section className="store-section category-section" id="categories">
                            <div className="section-heading">
                                <div>
                                    <span className="section-kicker">BROWSE BY INTEREST</span>
                                    <h2>Explore categories</h2>
                                </div>

                                <button className="text-link" onClick={() => selectCategory('All')}>
                                    View all <ArrowRight size={17} />
                                </button>
                            </div>

                            <div className="category-grid">
                                {categories.map(category => (
                                    <button
                                        className="category-card"
                                        key={category.name}
                                        onClick={() => selectCategory(category.name)}
                                    >
                                        <img src={category.image} alt={category.name} />

                                        <div className="category-overlay">
                                            <span>{category.subtitle}</span>
                                            <h3>{category.name}</h3>
                                            <span className="category-arrow"><ArrowRight size={19} /></span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </section>

                        <section className="store-section products-section" id="products">
                            <div className="section-heading">
                                <div>
                                    <span className="section-kicker">OUR PICKS FOR YOU</span>
                                    <h2>Popular products</h2>
                                    <p>Useful finds. Thoughtful choices. Everyday value.</p>
                                </div>

                                <button
                                    className="text-link"
                                    onClick={() => {
                                        setActiveCategory('All');
                                        setSearch('');
                                    }}
                                >
                                    Clear filters <ArrowRight size={17} />
                                </button>
                            </div>

                            <div className="product-filters">
                                {['All', 'Electronics', 'Home & Living', 'Accessories'].map(category => (
                                    <button
                                        key={category}
                                        className={activeCategory === category ? 'filter-active' : ''}
                                        onClick={() => setActiveCategory(category)}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>

                            <div className="product-grid">
                                {filteredProducts.map(product => (
                                    <article className="product-card" key={product.id}>
                                        <div className="product-image-wrap">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                onClick={() => openProductDetails(product)}
                                                style={{ cursor: 'pointer' }}
                                            />

                                            <span className="product-discount">
                                                {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
                                            </span>

                                            <button className="wishlist-btn" aria-label="Add to wishlist">
                                                <Heart size={18} />
                                            </button>

                                            <button
                                                className="view-details-btn"
                                                onClick={() => openProductDetails(product)}
                                            >
                                                View Details <ArrowRight size={15} />
                                            </button>

                                            <button className="quick-add" onClick={() => addToCart(product)}>
                                                Add to cart <ShoppingBag size={16} />
                                            </button>
                                        </div>

                                        <div className="product-info">
                                            <span className="product-category">{product.category}</span>

                                            <h3
                                                className="clickable-product-name"
                                                onClick={() => openProductDetails(product)}
                                            >
                                                {product.name}
                                            </h3>

                                            <div className="product-rating">
                                                <Star size={14} fill="currentColor" />
                                                <span>{product.rating}</span>
                                            </div>

                                            <div className="product-price">
                                                <strong>₹{product.price.toLocaleString('en-IN')}</strong>
                                                <del>₹{product.oldPrice.toLocaleString('en-IN')}</del>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            {filteredProducts.length === 0 && (
                                <div className="no-products">
                                    <h3>No products found</h3>
                                    <p>Try another search or category.</p>
                                    <button onClick={() => {
                                        setSearch('');
                                        setActiveCategory('All');
                                    }}>
                                        Show all products
                                    </button>
                                </div>
                            )}
                        </section>

                        <section className="store-promo">
                            <div>
                                <span className="section-kicker">A LITTLE MORE VALUE</span>
                                <h2>Make room for<br />smarter living.</h2>
                                <p>Find thoughtful everyday essentials at prices you'll love.</p>

                                <button className="primary-btn" onClick={() => selectCategory('All')}>
                                    Shop all products <ArrowRight size={18} />
                                </button>
                            </div>

                            <img
                                src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1000&q=85"
                                alt="Thoughtful everyday essentials"
                            />
                        </section>

                    </>
                )}

            </main>

            <footer className="store-footer">
                <div className="footer-main">
                    <div className="footer-brand">
                        <a
                            className="store-logo"
                            href="#home"
                            onClick={() => setSelectedProduct(null)}
                        >
                            BUYIT<span>.</span>
                        </a>

                        <p>
                            Shop smart. Live better.<br />
                            Everyday essentials, thoughtfully chosen.
                        </p>
                    </div>

                    <div>
                        <h4>Explore</h4>
                        <a href="#home" onClick={() => setSelectedProduct(null)}>Home</a>
                        <a href="#categories" onClick={() => setSelectedProduct(null)}>Categories</a>
                        <a href="#products" onClick={() => setSelectedProduct(null)}>Popular products</a>
                    </div>

                    <div>
                        <h4>Customer care</h4>
                        <a href="#footer">Contact us</a>
                        <a href="#footer">Shipping information</a>
                        <a href="#footer">Returns & refunds</a>
                    </div>

                    <div>
                        <h4>Stay connected</h4>
                        <p>Get updates on new finds and offers.</p>
                        <div className="newsletter">
                            <input placeholder="Your email address" type="email" />
                            <button aria-label="Subscribe"><ArrowRight /></button>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom" id="footer">
                    <span>© 2026 BUYIT. All rights reserved.</span>
                    <span>Made for smarter everyday living.</span>
                </div>
            </footer>

            {notice && <div className="store-toast">{notice}</div>}

            {cartOpen && (
                <div
                    className="cart-backdrop"
                    onClick={() => setCartOpen(false)}
                >
                    <aside
                        className="cart-drawer"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="cart-heading">
                            <div>
                                <h2>Your cart</h2>
                                <span>{cartCount} items</span>
                            </div>

                            <button
                                onClick={() => setCartOpen(false)}
                                aria-label="Close cart"
                            >
                                <X />
                            </button>
                        </div>

                        {cart.length === 0 ? (

                            <div className="empty-cart">
                                <ShoppingBag size={42} />
                                <h3>Your cart is empty</h3>
                                <p>Looks like you haven't added anything yet.</p>

                                <button
                                    className="primary-btn"
                                    onClick={() => setCartOpen(false)}
                                >
                                    Continue shopping
                                </button>
                            </div>

                        ) : (

                            <>

                                <div className="cart-items">

                                    {cart.map(item => (
                                        <div className="cart-item" key={item.id}>

                                            <img src={item.image} alt={item.name} />

                                            <div className="cart-item-info">

                                                <div className="cart-item-title">
                                                    <h4>{item.name}</h4>

                                                    <button
                                                        className="remove-cart-item"
                                                        onClick={() => removeFromCart(item.id)}
                                                        aria-label={`Remove ${item.name}`}
                                                        title="Remove product"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </div>

                                                <strong>
                                                    ₹{item.price.toLocaleString('en-IN')}
                                                </strong>

                                                <div className="quantity-control">
                                                    <button
                                                        onClick={() => changeQuantity(item.id, -1)}
                                                        aria-label="Decrease quantity"
                                                    >
                                                        −
                                                    </button>

                                                    <span>{item.quantity}</span>

                                                    <button
                                                        onClick={() => changeQuantity(item.id, 1)}
                                                        aria-label="Increase quantity"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                <small className="cart-line-total">
                                                    Item total: ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                                </small>

                                            </div>
                                        </div>
                                    ))}

                                </div>

                                <div className="cart-summary">

                                    {cartTotal < 999 && (
                                        <p className="free-shipping-message">
                                            Add ₹{amountForFreeShipping.toLocaleString('en-IN')} more for free shipping!
                                        </p>
                                    )}

                                    {cartTotal >= 999 && (
                                        <p className="free-shipping-success">
                                            <Truck size={16} />
                                            Congratulations! You unlocked free shipping.
                                        </p>
                                    )}

                                    <div>
                                        <span>Subtotal</span>
                                        <strong>
                                            ₹{cartTotal.toLocaleString('en-IN')}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Shipping</span>
                                        <strong>
                                            {shippingCharge === 0
                                                ? 'FREE'
                                                : `₹${shippingCharge}`}
                                        </strong>
                                    </div>

                                    <div className="cart-grand-total">
                                        <span>Total</span>
                                        <strong>
                                            ₹{grandTotal.toLocaleString('en-IN')}
                                        </strong>
                                    </div>

                                    <p>Shipping is free on orders above ₹999.</p>

                                    <button
                                        className="primary-btn"
                                        onClick={() => alert('Checkout will be connected with the backend later.')}
                                    >
                                        Proceed to checkout <ArrowRight size={18} />
                                    </button>

                                    <button
                                        className="clear-cart-btn"
                                        onClick={clearCart}
                                    >
                                        Clear entire cart
                                    </button>

                                </div>

                            </>

                        )}

                    </aside>
                </div>
            )}

        </div>
    );
}
