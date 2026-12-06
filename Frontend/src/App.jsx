
import { useMemo, useState } from 'react';
import {
  LayoutDashboard, ShoppingBag, Package, Users, ChartNoAxesCombined,
  Settings, Search, Bell, Menu, X, Sun, Moon, ArrowUpRight,
  Wallet, ShoppingCart, TrendingUp, Plus, Pencil,
  Trash2, ImagePlus, Filter, Eye, AlertTriangle, ChevronDown,
  CheckCircle, Truck, Clock, Save, Store, MapPin,
  BellRing
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const money = value => `₹${Number(value || 0).toLocaleString('en-IN')}`;

const initialProducts = [
  { id: 1, name: 'Smart LED Bulb', category: 'Smart Home', price: 499, stock: 48, description: 'Energy saving smart LED bulb.', image: '' },
  { id: 2, name: 'Wireless Headphones', category: 'Electronics', price: 1299, stock: 23, description: 'Premium wireless headphones.', image: '' },
  { id: 3, name: 'Smart Watch', category: 'Wearables', price: 1899, stock: 16, description: 'Modern smart watch.', image: '' },
  { id: 4, name: 'Mini Coffee Maker', category: 'Kitchen', price: 2499, stock: 8, description: 'Compact coffee maker.', image: '' }
];

const initialOrders = [
  { id: 'BY-1001', customer: 'Aarav Sharma', email: 'aarav@example.com', phone: '9876543210', date: '06 Dec 2026', items: 2, total: 1798, payment: 'Paid', status: 'Delivered' },
  { id: 'BY-1002', customer: 'Priya Patel', email: 'priya@example.com', phone: '9876543211', date: '06 Dec 2026', items: 1, total: 1299, payment: 'Paid', status: 'Shipped' },
  { id: 'BY-1003', customer: 'Rahul Verma', email: 'rahul@example.com', phone: '9876543212', date: '05 Dec 2026', items: 3, total: 4897, payment: 'Pending', status: 'Processing' },
  { id: 'BY-1004', customer: 'Sneha Gupta', email: 'sneha@example.com', phone: '9876543213', date: '05 Dec 2026', items: 1, total: 2499, payment: 'Paid', status: 'Pending' },
  { id: 'BY-1005', customer: 'Rohan Mehta', email: 'rohan@example.com', phone: '9876543214', date: '04 Dec 2026', items: 2, total: 2398, payment: 'Failed', status: 'Cancelled' }
];

const customersData = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@example.com', phone: '9876543210', orders: 5, spent: 12490, location: 'Mumbai' },
  { id: 2, name: 'Priya Patel', email: 'priya@example.com', phone: '9876543211', orders: 3, spent: 6890, location: 'Pune' },
  { id: 3, name: 'Rahul Verma', email: 'rahul@example.com', phone: '9876543212', orders: 4, spent: 9450, location: 'Thane' },
  { id: 4, name: 'Sneha Gupta', email: 'sneha@example.com', phone: '9876543213', orders: 2, spent: 4998, location: 'Nashik' },
  { id: 5, name: 'Rohan Mehta', email: 'rohan@example.com', phone: '9876543214', orders: 1, spent: 2398, location: 'Mumbai' }
];

const revenueData = [
  { day: 'Mon', revenue: 4200, orders: 12 },
  { day: 'Tue', revenue: 5800, orders: 18 },
  { day: 'Wed', revenue: 4900, orders: 15 },
  { day: 'Thu', revenue: 7200, orders: 24 },
  { day: 'Fri', revenue: 6100, orders: 20 },
  { day: 'Sat', revenue: 8900, orders: 32 },
  { day: 'Sun', revenue: 7600, orders: 27 }
];

export default function App() {
  const [active, setActive] = useState('Dashboard');
  const [dark, setDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [customers] = useState(customersData);

  const [productModal, setProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [orderModal, setOrderModal] = useState(null);
  const [customerModal, setCustomerModal] = useState(null);

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [orderFilter, setOrderFilter] = useState('All');
  const [paymentFilter, setPaymentFilter] = useState('All');
  const [customerFilter, setCustomerFilter] = useState('All');

  const [settings, setSettings] = useState({
    storeName: 'BUYIT',
    email: 'support@buyit.in',
    phone: '9876543210',
    address: 'Mumbai, Maharashtra',
    currency: 'INR',
    orderAlerts: true,
    stockAlerts: true,
    emailUpdates: false
  });

  const [form, setForm] = useState({
    name: '',
    category: 'Smart Home',
    price: '',
    stock: '',
    description: '',
    image: ''
  });

  const [settingsSaved, setSettingsSaved] = useState(false);

  // ADMIN PROFILE
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileModal, setProfileModal] = useState(false);

  const [adminProfile, setAdminProfile] = useState({
    name: 'BUYIT Admin',
    email: 'admin@buyit.in',
    phone: '9876543210',
    role: 'Store Manager'
  });

  const [profileDraft, setProfileDraft] = useState({
    name: 'BUYIT Admin',
    email: 'admin@buyit.in',
    phone: '9876543210',
    role: 'Store Manager'
  });

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Orders', icon: ShoppingBag },
    { name: 'Products', icon: Package },
    { name: 'Customers', icon: Users },
    { name: 'Analytics', icon: ChartNoAxesCombined }
  ];

  const filteredProducts = useMemo(() => products.filter(p => {
    const match = `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase());
    return match && (categoryFilter === 'All' || p.category === categoryFilter);
  }), [products, search, categoryFilter]);

  const filteredOrders = useMemo(() => orders.filter(o => {
    const match = `${o.id} ${o.customer} ${o.email}`.toLowerCase().includes(search.toLowerCase());
    return match && (orderFilter === 'All' || o.status === orderFilter)
      && (paymentFilter === 'All' || o.payment === paymentFilter);
  }), [orders, search, orderFilter, paymentFilter]);

  const filteredCustomers = customers.filter(c => {
    const match = `${c.name} ${c.email} ${c.phone} ${c.location}`.toLowerCase().includes(search.toLowerCase());
    return match && (customerFilter === 'All' || c.location === customerFilter);
  });

  const stockUnits = products.reduce((sum, p) => sum + Number(p.stock), 0);
  const inventoryValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  const lowStock = products.filter(p => p.stock < 10).length;
  const totalRevenue = orders.filter(o => o.payment === 'Paid').reduce((sum, o) => sum + o.total, 0);
  const statusClass = value => value.toLowerCase().replace(/\s+/g, '-');

  function navigate(page) {
    setActive(page);
    setSearch('');
    setSidebarOpen(false);
    setProfileOpen(false);
  }

  function openAddProduct() {
    setEditingProduct(null);
    setForm({ name: '', category: 'Smart Home', price: '', stock: '', description: '', image: '' });
    setProductModal(true);
  }

  function openEditProduct(product) {
    setEditingProduct(product);
    setForm({ ...product });
    setProductModal(true);
  }

  function saveProduct(e) {
    e.preventDefault();
    const item = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      id: editingProduct ? editingProduct.id : Date.now()
    };

    setProducts(prev => editingProduct
      ? prev.map(p => p.id === item.id ? item : p)
      : [item, ...prev]);

    setProductModal(false);
  }

  function deleteProduct(id) {
    if (window.confirm('Delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  }

  function uploadImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setForm(prev => ({ ...prev, image: reader.result }));
    reader.readAsDataURL(file);
  }

  function updateOrder(id, key, value) {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, [key]: value } : o));
    setOrderModal(prev => prev?.id === id ? { ...prev, [key]: value } : prev);
  }

  function saveSettings(e) {
    e.preventDefault();
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  }

  function openProfile(mode = 'edit') {
    setProfileDraft({ ...adminProfile });
    setProfileModal(true);
    setProfileOpen(false);
  }

  function saveProfile(e) {
    e.preventDefault();
    setAdminProfile({ ...profileDraft });
    setProfileModal(false);
  }

  const Stat = ({ label, value, icon: Icon, note }) => (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className="stat-icon"><Icon size={19} /></div>
      </div>
      <h2>{value}</h2>
      <div className="stat-change"><span>{note}</span></div>
    </div>
  );

  const Empty = ({ icon: Icon, title, message }) => (
    <div className="empty-state">
      <Icon size={35} />
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );

  return (
    <div className={`app-shell ${dark ? 'dark-theme' : 'light-theme'}`}>
      {sidebarOpen && <div className="mobile-overlay" onClick={() => setSidebarOpen(false)} />}

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">B</div>
          <span>BUY<span className="brand-accent">IT</span></span>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="nav-label">MENU</div>

        <nav className="nav-list">
          {navItems.map(item => (
            <button
              key={item.name}
              className={`nav-item ${active === item.name ? 'active' : ''}`}
              onClick={() => navigate(item.name)}
            >
              <item.icon size={18} />
              <span>{item.name}</span>
              {item.name === 'Orders' && <span className="nav-count">{orders.length}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="nav-label">PREFERENCES</div>

          <button
            className={`nav-item ${active === 'Settings' ? 'active' : ''}`}
            onClick={() => navigate('Settings')}
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>

          {/* PROFILE DROPDOWN */}
          <div className="profile-wrap">
            <button
              className="sidebar-profile"
              onClick={() => setProfileOpen(v => !v)}
            >
              <div className="profile-avatar">
                {adminProfile.name.charAt(0).toUpperCase() || 'B'}
              </div>

              <div className="profile-info">
                <strong>{adminProfile.name}</strong>
                <small>{adminProfile.role}</small>
              </div>

              <ChevronDown size={16} />
            </button>

            {profileOpen && (
              <div className="profile-dropdown">
                <button onClick={() => openProfile('view')}>
                  <Users size={16} />
                  My Profile
                </button>

                <button onClick={() => openProfile('edit')}>
                  <Pencil size={16} />
                  Edit Profile
                </button>

                <button onClick={() => navigate('Settings')}>
                  <Settings size={16} />
                  Account Settings
                </button>

                <button
                  className="logout-option"
                  onClick={() => {
                    setProfileOpen(false);
                    window.alert('Login system abhi connected nahi hai.');
                  }}
                >
                  <X size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setSidebarOpen(true)}>
              <Menu size={21} />
            </button>

            <div>
              <h1>{active}</h1>
              <p>Welcome back! Here's what's happening with your store.</p>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="global-search">
              <Search size={16} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={`Search ${active.toLowerCase()}...`}
              />
              {search && <button onClick={() => setSearch('')}><X size={14} /></button>}
            </div>

            <button className="icon-button" title="Notifications">
              <Bell size={18} /><i />
            </button>

            <button className="icon-button" onClick={() => setDark(v => !v)} title="Toggle theme">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        <div className="page-content">
          {active === 'Dashboard' && <>
            <div className="page-heading">
              <div><h2>Dashboard Overview</h2><p>Store performance overview</p></div>
              <button className="primary-button" onClick={() => navigate('Analytics')}>
                <ChartNoAxesCombined size={16} /> View Analytics
              </button>
            </div>

            <div className="stats-grid">
              <Stat label="Paid Revenue" value={money(totalRevenue)} icon={Wallet} note="From paid preview orders" />
              <Stat label="Total Orders" value={orders.length} icon={ShoppingCart} note="Orders in current preview" />
              <Stat label="Total Products" value={products.length} icon={Package} note="Products in catalogue" />
              <Stat label="Customers" value={customers.length} icon={Users} note="Sample customer records" />
            </div>

            <div className="dashboard-grid">
              <section className="panel revenue-panel">
                <div className="panel-heading">
                  <div><h3>Revenue Overview</h3><p>Illustrative weekly revenue</p></div>
                  <span className="period-tag">Last 7 days <ChevronDown size={13} /></span>
                </div>

                <div className="chart-total">
                  <h2>₹48,290</h2>
                  <span className="positive"><TrendingUp size={14} /> Preview</span>
                </div>

                <div className="chart-wrap">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#5BC0BE" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="#5BC0BE" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 10 }} />
                      <Tooltip contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }} />
                      <Area type="monotone" dataKey="revenue" stroke="#5BC0BE" strokeWidth={3} fill="url(#revenueFill)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>

              <section className="panel quick-panel">
                <div className="panel-heading"><div><h3>Inventory Snapshot</h3><p>Current product stock</p></div></div>
                <div className="quick-number">{stockUnits}<span> units in stock</span></div>
                <div className="quick-row"><span>Total products</span><strong>{products.length}</strong></div>
                <div className="quick-row"><span>Low stock items</span><strong className="warning-text">{lowStock}</strong></div>
                <div className="quick-row"><span>Inventory value</span><strong>{money(inventoryValue)}</strong></div>
                <button className="outline-button full-button" onClick={() => navigate('Products')}>
                  Manage Products <ArrowUpRight size={15} />
                </button>
              </section>
            </div>

            <section className="panel recent-panel">
              <div className="panel-heading">
                <div><h3>Recent Orders</h3><p>Sample order activity</p></div>
                <button className="text-button" onClick={() => navigate('Orders')}>View all <ArrowUpRight size={14} /></button>
              </div>

              <div className="table-scroll">
                <table>
                  <thead><tr><th>ORDER ID</th><th>CUSTOMER</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
                  <tbody>
                    {orders.slice(0, 4).map(o => (
                      <tr key={o.id}>
                        <td className="order-id">{o.id}</td>
                        <td>{o.customer}</td>
                        <td>{o.date}</td>
                        <td>{money(o.total)}</td>
                        <td><span className={`status-badge ${statusClass(o.status)}`}>{o.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>}

          {active === 'Products' && <>
            <div className="page-heading">
              <div><h2>Products Management</h2><p>Manage your store inventory</p></div>
              <button className="primary-button" onClick={openAddProduct}><Plus size={16} /> Add Product</button>
            </div>

            <div className="stats-grid inventory-stats">
              <Stat label="Total Products" value={products.length} icon={Package} note="Catalogue products" />
              <Stat label="Stock Units" value={stockUnits} icon={ShoppingBag} note="Available units" />
              <Stat label="Inventory Value" value={money(inventoryValue)} icon={Wallet} note="Based on listed prices" />
              <Stat label="Low Stock" value={lowStock} icon={AlertTriangle} note="Below 10 units" />
            </div>

            <section className="panel inventory-panel">
              <div className="inventory-toolbar">
                <div><h2>All Products</h2><p>{filteredProducts.length} products shown</p></div>
                <div className="inventory-filters">
                  <div className="filter-select">
                    <Filter size={14} />
                    <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
                      <option>All</option><option>Smart Home</option><option>Electronics</option><option>Wearables</option><option>Kitchen</option><option>Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {filteredProducts.length ? (
                <div className="product-grid">
                  {filteredProducts.map(p => (
                    <article className="inventory-card" key={p.id}>
                      <div className="inventory-image">
                        {p.image ? <img src={p.image} alt={p.name} /> : <div className="image-placeholder"><ImagePlus size={27} /><span>Product image</span></div>}
                        <span className={`stock-label ${p.stock < 10 ? 'low-stock' : 'in-stock'}`}>{p.stock < 10 ? 'Low Stock' : 'In Stock'}</span>
                      </div>
                      <div className="inventory-details">
                        <span className="category-label">{p.category}</span>
                        <h3>{p.name}</h3>
                        <p>{p.description}</p>
                        <div className="inventory-bottom"><strong>{money(p.price)}</strong><span>{p.stock} units</span></div>
                        <div className="inventory-actions">
                          <button className="edit-button" onClick={() => openEditProduct(p)}><Pencil size={13} /> Edit</button>
                          <button className="delete-button" onClick={() => deleteProduct(p.id)}><Trash2 size={13} /> Delete</button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : <Empty icon={Package} title="No products found" message="Try another search or filter." />}
            </section>
          </>}

          {active === 'Orders' && <>
            <div className="page-heading">
              <div><h2>Orders Management</h2><p>Track and manage customer orders</p></div>
              <button className="outline-button" onClick={() => { setSearch(''); setOrderFilter('All'); setPaymentFilter('All'); }}>
                <Filter size={15} /> Clear Filters
              </button>
            </div>

            <div className="stats-grid order-stats">
              <Stat label="Total Orders" value={orders.length} icon={ShoppingBag} note="Preview records" />
              <Stat label="Pending" value={orders.filter(o => o.status === 'Pending').length} icon={Clock} note="Awaiting processing" />
              <Stat label="Shipped" value={orders.filter(o => o.status === 'Shipped').length} icon={Truck} note="On the way" />
              <Stat label="Delivered" value={orders.filter(o => o.status === 'Delivered').length} icon={CheckCircle} note="Successfully delivered" />
            </div>

            <section className="panel inventory-panel orders-panel">
              <div className="inventory-toolbar">
                <div><h2>All Orders</h2><p>{filteredOrders.length} orders shown · Sample data</p></div>
                <div className="inventory-filters">
                  <div className="filter-select">
                    <Filter size={14} />
                    <select value={orderFilter} onChange={e => setOrderFilter(e.target.value)}>
                      <option value="All">All Status</option><option>Pending</option><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option>
                    </select>
                  </div>
                  <div className="filter-select">
                    <select value={paymentFilter} onChange={e => setPaymentFilter(e.target.value)}>
                      <option value="All">All Payments</option><option>Paid</option><option>Pending</option><option>Failed</option>
                    </select>
                  </div>
                </div>
              </div>

              {filteredOrders.length ? (
                <div className="table-scroll orders-table-scroll">
                  <table className="orders-table">
                    <thead><tr><th>ORDER ID</th><th>CUSTOMER</th><th>DATE</th><th>ITEMS</th><th>TOTAL</th><th>PAYMENT</th><th>STATUS</th><th>ACTION</th></tr></thead>
                    <tbody>
                      {filteredOrders.map(o => (
                        <tr key={o.id}>
                          <td className="order-id">{o.id}</td>
                          <td><div className="customer-cell"><strong>{o.customer}</strong><small>{o.email}</small></div></td>
                          <td>{o.date}</td><td>{o.items}</td>
                          <td><strong>{money(o.total)}</strong></td>
                          <td><span className={`status-badge ${statusClass(o.payment)}`}>{o.payment}</span></td>
                          <td><span className={`status-badge ${statusClass(o.status)}`}>{o.status}</span></td>
                          <td><button className="view-order-button" onClick={() => setOrderModal(o)}><Eye size={14} /> View</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <Empty icon={ShoppingBag} title="No orders found" message="Try changing your search or filters." />}
            </section>
          </>}

          {active === 'Customers' && <>
            <div className="page-heading">
              <div><h2>Customers</h2><p>View your customer directory</p></div>
              <span className="period-tag">{filteredCustomers.length} customers</span>
            </div>

            <div className="stats-grid">
              <Stat label="Total Customers" value={customers.length} icon={Users} note="Sample customer records" />
              <Stat label="Customer Orders" value={customers.reduce((s, c) => s + c.orders, 0)} icon={ShoppingCart} note="Across listed customers" />
              <Stat label="Customer Spending" value={money(customers.reduce((s, c) => s + c.spent, 0))} icon={Wallet} note="Illustrative total" />
              <Stat label="Cities" value={new Set(customers.map(c => c.location)).size} icon={MapPin} note="Locations represented" />
            </div>

            <section className="panel inventory-panel">
              <div className="inventory-toolbar">
                <div><h2>Customer Directory</h2><p>Customer details and order activity</p></div>
                <div className="filter-select">
                  <Filter size={14} />
                  <select value={customerFilter} onChange={e => setCustomerFilter(e.target.value)}>
                    <option value="All">All Cities</option><option>Mumbai</option><option>Pune</option><option>Thane</option><option>Nashik</option>
                  </select>
                </div>
              </div>

              {filteredCustomers.length ? (
                <div className="table-scroll">
                  <table>
                    <thead><tr><th>CUSTOMER</th><th>PHONE</th><th>LOCATION</th><th>ORDERS</th><th>TOTAL SPENT</th><th>ACTION</th></tr></thead>
                    <tbody>
                      {filteredCustomers.map(c => (
                        <tr key={c.id}>
                          <td><div className="customer-cell"><strong>{c.name}</strong><small>{c.email}</small></div></td>
                          <td>{c.phone}</td><td>{c.location}</td><td>{c.orders}</td>
                          <td><strong>{money(c.spent)}</strong></td>
                          <td><button className="view-order-button" onClick={() => setCustomerModal(c)}><Eye size={14} /> View</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <Empty icon={Users} title="No customers found" message="Try a different search or city." />}
            </section>
          </>}

          {active === 'Analytics' && <>
            <div className="page-heading">
              <div><h2>Analytics Overview</h2><p>Understand your store performance</p></div>
              <span className="period-tag">Illustrative sample data</span>
            </div>

            <div className="stats-grid">
              <Stat label="Paid Revenue" value={money(totalRevenue)} icon={Wallet} note="From preview paid orders" />
              <Stat label="Average Order" value={money(orders.length ? totalRevenue / orders.length : 0)} icon={ShoppingCart} note="Paid revenue / all orders" />
              <Stat label="Products Listed" value={products.length} icon={Package} note="Current catalogue" />
              <Stat label="Stock Value" value={money(inventoryValue)} icon={TrendingUp} note="Listed price × stock" />
            </div>

            <div className="dashboard-grid analytics-grid">
              <section className="panel revenue-panel">
                <div className="panel-heading"><div><h3>Weekly Revenue</h3><p>Illustrative revenue by day</p></div></div>
                <div className="chart-wrap">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 10 }} />
                      <Tooltip contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }} />
                      <Bar dataKey="revenue" fill="#5BC0BE" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>

              <section className="panel quick-panel">
                <div className="panel-heading"><div><h3>Order Status</h3><p>Current sample order breakdown</p></div></div>
                {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
                  <div className="quick-row" key={s}><span>{s}</span><strong>{orders.filter(o => o.status === s).length}</strong></div>
                ))}
              </section>
            </div>
          </>}

          {active === 'Settings' && <>
            <div className="page-heading"><div><h2>Store Settings</h2><p>Manage your store preferences</p></div></div>

            <form className="settings-form" onSubmit={saveSettings}>
              <section className="panel settings-panel">
                <div className="settings-title"><Store size={20} /><div><h3>Store Information</h3><p>Basic details about your business</p></div></div>
                <div className="settings-grid">
                  <label>Store Name<input value={settings.storeName} onChange={e => setSettings({ ...settings, storeName: e.target.value })} /></label>
                  <label>Support Email<input type="email" value={settings.email} onChange={e => setSettings({ ...settings, email: e.target.value })} /></label>
                  <label>Phone Number<input value={settings.phone} onChange={e => setSettings({ ...settings, phone: e.target.value })} /></label>
                  <label>Store Address<input value={settings.address} onChange={e => setSettings({ ...settings, address: e.target.value })} /></label>
                  <label>Currency<select value={settings.currency} onChange={e => setSettings({ ...settings, currency: e.target.value })}><option value="INR">INR - Indian Rupee</option><option value="USD">USD - US Dollar</option></select></label>
                </div>
              </section>

              <section className="panel settings-panel">
                <div className="settings-title"><BellRing size={20} /><div><h3>Notifications</h3><p>Choose which alerts you want to receive</p></div></div>
                <div className="toggle-row"><div><strong>New order alerts</strong><small>Get notified when a new order arrives</small></div><input type="checkbox" checked={settings.orderAlerts} onChange={e => setSettings({ ...settings, orderAlerts: e.target.checked })} /></div>
                <div className="toggle-row"><div><strong>Low stock alerts</strong><small>Get notified when products are running low</small></div><input type="checkbox" checked={settings.stockAlerts} onChange={e => setSettings({ ...settings, stockAlerts: e.target.checked })} /></div>
                <div className="toggle-row"><div><strong>Email updates</strong><small>Receive store activity by email</small></div><input type="checkbox" checked={settings.emailUpdates} onChange={e => setSettings({ ...settings, emailUpdates: e.target.checked })} /></div>
              </section>

              <div className="settings-save">
                <span>{settingsSaved ? 'Settings saved in this session!' : 'Changes are local until backend is connected.'}</span>
                <button className="primary-button" type="submit"><Save size={16} /> Save Settings</button>
              </div>
            </form>
          </>}
        </div>
      </main>

      {/* ADD / EDIT PRODUCT MODAL */}
      {productModal && (
        <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setProductModal(false)}>
          <div className="product-modal">
            <div className="modal-header">
              <div><h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2><p>Enter your product information</p></div>
              <button className="modal-close" onClick={() => setProductModal(false)}><X size={20} /></button>
            </div>

            <form onSubmit={saveProduct}>
              <label>Product Name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter product name" /></label>
              <div className="form-row">
                <label>Category<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option>Smart Home</option><option>Electronics</option><option>Wearables</option><option>Kitchen</option><option>Other</option></select></label>
                <label>Price (₹)<input required min="1" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} /></label>
              </div>
              <label>Stock Quantity<input required min="0" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} /></label>
              <label>Description<textarea rows="3" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe product..." /></label>
              <label>Product Image<input type="file" accept="image/*" onChange={uploadImage} /></label>
              {form.image && <img className="image-preview" src={form.image} alt="Product preview" />}
              <div className="modal-actions">
                <button type="button" className="outline-button" onClick={() => setProductModal(false)}>Cancel</button>
                <button type="submit" className="primary-button">{editingProduct ? 'Save Changes' : 'Add Product'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ORDER MODAL */}
      {orderModal && (
        <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setOrderModal(null)}>
          <div className="product-modal order-modal">
            <div className="modal-header">
              <div><h2>Order Details</h2><p>{orderModal.id}</p></div>
              <button className="modal-close" onClick={() => setOrderModal(null)}><X size={20} /></button>
            </div>

            <div className="order-detail-content">
              <div className="order-detail-row"><span>Customer</span><strong>{orderModal.customer}</strong></div>
              <div className="order-detail-row"><span>Email</span><strong>{orderModal.email}</strong></div>
              <div className="order-detail-row"><span>Phone</span><strong>{orderModal.phone}</strong></div>
              <div className="order-detail-row"><span>Date</span><strong>{orderModal.date}</strong></div>
              <div className="order-detail-row"><span>Items</span><strong>{orderModal.items}</strong></div>
              <div className="order-detail-row"><span>Total</span><strong>{money(orderModal.total)}</strong></div>

              <label className="order-select-label">Payment Status<select value={orderModal.payment} onChange={e => updateOrder(orderModal.id, 'payment', e.target.value)}><option>Pending</option><option>Paid</option><option>Failed</option></select></label>
              <label className="order-select-label">Order Status<select value={orderModal.status} onChange={e => updateOrder(orderModal.id, 'status', e.target.value)}><option>Pending</option><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></label>
              <p className="order-note">Changes are reflected in this dashboard session only.</p>
            </div>

            <div className="modal-actions"><button className="primary-button" onClick={() => setOrderModal(null)}>Done</button></div>
          </div>
        </div>
      )}

      {/* CUSTOMER MODAL */}
      {customerModal && (
        <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setCustomerModal(null)}>
          <div className="product-modal order-modal">
            <div className="modal-header">
              <div><h2>Customer Details</h2><p>Customer profile</p></div>
              <button className="modal-close" onClick={() => setCustomerModal(null)}><X size={20} /></button>
            </div>

            <div className="order-detail-content">
              <div className="order-detail-row"><span>Name</span><strong>{customerModal.name}</strong></div>
              <div className="order-detail-row"><span>Email</span><strong>{customerModal.email}</strong></div>
              <div className="order-detail-row"><span>Phone</span><strong>{customerModal.phone}</strong></div>
              <div className="order-detail-row"><span>Location</span><strong>{customerModal.location}</strong></div>
              <div className="order-detail-row"><span>Total Orders</span><strong>{customerModal.orders}</strong></div>
              <div className="order-detail-row"><span>Total Spent</span><strong>{money(customerModal.spent)}</strong></div>
            </div>

            <div className="modal-actions"><button className="primary-button" onClick={() => setCustomerModal(null)}>Close</button></div>
          </div>
        </div>
      )}

      {/* PROFILE MODAL */}
      {profileModal && (
        <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setProfileModal(false)}>
          <div className="product-modal profile-modal">
            <div className="modal-header">
              <div><h2>My Profile</h2><p>Manage your administrator details</p></div>
              <button className="modal-close" onClick={() => setProfileModal(false)}><X size={20} /></button>
            </div>

            <div className="profile-modal-avatar">
              {profileDraft.name.charAt(0).toUpperCase() || 'B'}
            </div>

            <form onSubmit={saveProfile}>
              <label>Full Name<input required value={profileDraft.name} onChange={e => setProfileDraft({ ...profileDraft, name: e.target.value })} /></label>
              <label>Email Address<input required type="email" value={profileDraft.email} onChange={e => setProfileDraft({ ...profileDraft, email: e.target.value })} /></label>
              <label>Phone Number<input required value={profileDraft.phone} onChange={e => setProfileDraft({ ...profileDraft, phone: e.target.value })} /></label>
              <label>Role<input value={profileDraft.role} onChange={e => setProfileDraft({ ...profileDraft, role: e.target.value })} /></label>

              <div className="modal-actions">
                <button type="button" className="outline-button" onClick={() => setProfileModal(false)}>Cancel</button>
                <button type="submit" className="primary-button"><Save size={16} /> Save Profile</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
