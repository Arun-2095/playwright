import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  ChevronRight,
  Clock,
  CheckCircle2,
  Bike,
  Utensils,
  Store,
  User,
  LogOut,
  Lock,
  ArrowRight,
  Mail,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle
} from 'lucide-react';

const DELIVERY_PARTNERS = [
  { id: 101, name: 'Alex Johnson', phone: '+1234567' },
  { id: 102, name: 'Sam Rivera', phone: '+7654321' },
];

const MOCK_CREDENTIALS = [
  { email: 'user@test.com', password: 'password123', role: 'customer', name: 'John Doe', id: 'CUST-01' },
  { email: 'chef@hotel.com', password: 'password123', role: 'restaurant', name: 'Gourmet Hub Admin', id: 'REST-01' },
  { email: 'rider@test.com', password: 'password123', role: 'driver', name: 'Alex Johnson', id: 'DRIV-101' },
];

export default function App() {
  const [user, setUser] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('browse');
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);

  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // --- DATA FETCHING ---
  useEffect(() => {
    const fetchRecipes = async () => {
      if (!user || user.role !== 'customer') return;

      setIsLoading(true);
      setFetchError(null);
      try {
        // In a real environment, this points to your assets folder or API endpoint
        // For this demo, we simulate the fetch logic
        const response = await fetch('https://dummyjson.com/recipes');
        if (!response.ok) throw new Error('Failed to fetch recipes');

        const data = await response.json();

        // Map external API data to our app's internal format
        const formattedMenu = data.recipes.slice(0, 8).map(recipe => ({
          id: recipe.id,
          name: recipe.name,
          price: Math.floor(Math.random() * 10) + 12, // Random price for demo
          description: recipe.instructions.slice(0, 1).join(' '),
          category: recipe.cuisine,
          image: '🥘'
        }));

        setMenuItems(formattedMenu);
      } catch (err) {
        setFetchError("Couldn't load the menu. Please try again later.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecipes();
  }, [user]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const foundUser = MOCK_CREDENTIALS.find(u => u.email === email && u.password === password);

    if (foundUser) {
      setUser(foundUser);
      setLoginError('');
      setActiveTab(foundUser.role === 'customer' ? 'browse' : 'dashboard');
    } else {
      setLoginError('Invalid email or password.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setEmail('');
    setPassword('');
    setCart([]);
    setMenuItems([]);
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price, 0),
      status: 'pending',
      timestamp: new Date().toLocaleTimeString(),
      customerName: user.name,
      deliveryPartner: null,
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
    setActiveTab('my-orders');
  };

  const updateOrderStatus = (orderId, status, partner = null) => {
    setOrders(prev => prev.map(order =>
      order.id === orderId ? { ...order, status, deliveryPartner: partner || order.deliveryPartner } : order
    ));
  };

  // --- VIEWS ---

  const LoginView = () => (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-slate-100 mb-6">
          <div className="text-center mb-8">
            <div className="bg-orange-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="text-orange-600" size={32} />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">FlashFeast</h1>
            <p className="text-slate-500 mt-2">Sign in to start ordering</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="text-xs  font-bold uppercase text-slate-400 mb-1 block ml-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-black bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-orange-500/20 outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-slate-400 mb-1 block ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-black rounded-2xl py-3 pl-12 pr-12  outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {loginError && <p className="text-red-500 text-xs font-medium text-center">{loginError}</p>}

            <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all">
              Sign In
            </button>
          </form>
        </div>
        <div className="bg-slate-900 rounded-2xl p-6 text-white text-xs space-y-2">
          <p className="font-bold text-orange-400">DEMO ACCOUNTS (pwd: password123)</p>
          <p onClick={() => setEmail('user@test.com')} className="cursor-pointer hover:underline text-slate-300">Customer: user@test.com</p>
          <p onClick={() => setEmail('chef@hotel.com')} className="cursor-pointer hover:underline text-slate-300">Restaurant: chef@hotel.com</p>
          <p onClick={() => setEmail('rider@test.com')} className="cursor-pointer hover:underline text-slate-300">Rider: rider@test.com</p>
        </div>
      </div>
    </div>
  );

  const CustomerView = () => {
    const addToCart = (item) => setCart([...cart, item]);
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return (
      <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-24">
        <header className="bg-white p-4 shadow-sm flex justify-between items-center sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-orange-600" size={24} />
            <h1 className="text-xl font-bold">FlashFeast</h1>
          </div>
          <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500"><LogOut size={20} /></button>
        </header>

        <div className="flex bg-white border-b px-4 gap-6">
          <button onClick={() => setActiveTab('browse')} className={`py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'browse' ? 'text-orange-600 border-orange-600' : 'text-gray-400 border-transparent'}`}>Explore Menu</button>
          <button onClick={() => setActiveTab('my-orders')} className={`py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'my-orders' ? 'text-orange-600 border-orange-600' : 'text-gray-400 border-transparent'}`}>My Orders</button>
        </div>

        {activeTab === 'browse' ? (
          <div className="p-4 space-y-4">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-3xl text-white shadow-lg">
              <p className="text-orange-100 text-sm">Welcome back, {user.name}</p>
              <h2 className="text-2xl font-bold mt-1">Fresh Recipes Daily</h2>
            </div>

            <h3 className="font-bold text-gray-800 pt-2">Menu from API</h3>

            {isLoading && (
              <div className="flex flex-col items-center py-12 text-gray-400">
                <Loader2 className="animate-spin mb-2" />
                <p className="text-sm">Fetching delicacies...</p>
              </div>
            )}

            {fetchError && (
              <div className="bg-red-50 p-4 rounded-2xl flex items-center gap-3 text-red-600 text-sm">
                <AlertCircle size={20} />
                <p>{fetchError}</p>
              </div>
            )}

            {menuItems.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div className="flex gap-4">
                  <div className="text-3xl bg-gray-50 w-14 h-14 flex items-center justify-center rounded-xl">{item.image}</div>
                  <div>
                    <h4 className="font-bold text-gray-800">{item.name}</h4>
                    <p className="text-[10px] text-gray-400 leading-tight mt-0.5 line-clamp-1">{item.description}</p>
                    <p className="text-orange-600 font-bold mt-1">${item.price}</p>
                  </div>
                </div>
                <button
                  date-testId={`add-to-cart-${item.name}`}
                  onClick={() => addToCart(item)}
                  className="bg-orange-500 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold hover:bg-orange-600"
                >
                  +
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-20 text-gray-500">No orders yet</div>
            ) : (
              orders.map(order => (
                <div key={order.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-[10px] font-mono text-gray-400 uppercase">{order.id}</span>
                      <p className="text-sm font-bold text-gray-800">${order.total}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] uppercase font-black bg-blue-100 text-blue-700">
                      {order.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {cart.length > 0 && activeTab === 'browse' && (
          <div className="fixed bottom-6 left-4 right-4 max-w-[calc(448px-2rem)] mx-auto bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between">
            <div>
              <p className="text-lg font-bold">${total}</p>
            </div>
            <button onClick={placeOrder} className="bg-orange-500 px-6 py-2 rounded-xl font-bold flex items-center gap-2">
              Checkout <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    );
  };

  const RestaurantView = () => (
    <div className="max-w-5xl mx-auto p-6 bg-gray-50 min-h-screen">
      <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-3xl shadow-sm">
        <h1 className="text-2xl font-black text-gray-900">Kitchen Portal</h1>
        <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 font-bold text-sm flex items-center gap-2">
          <LogOut size={18} /> Logout
        </button>
      </header>

      <div className="grid lg:grid-cols-2 gap-8">
        <section>
          <h2 className="font-black text-gray-800 mb-4">Incoming Queue</h2>
          <div className="space-y-4">
            {orders.filter(o => o.status === 'pending').map(order => (
              <div key={order.id} className="bg-white p-6 rounded-3xl border border-gray-100">
                <div className="flex justify-between mb-4">
                  <p className="font-bold">{order.customerName}</p>
                  <p className="text-orange-600 font-bold">${order.total}</p>
                </div>
                <button onClick={() => updateOrderStatus(order.id, 'preparing')} className="w-full bg-slate-900 text-white py-3 rounded-2xl font-bold">
                  Start Preparation
                </button>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="font-black text-gray-800 mb-4">Kitchen</h2>
          {orders.filter(o => o.status === 'preparing').map(order => (
            <div key={order.id} className="bg-white p-6 rounded-3xl border-2 border-orange-100 mb-4">
              <button onClick={() => updateOrderStatus(order.id, 'ready')} className="w-full bg-orange-500 text-white py-3 rounded-2xl font-bold">
                Mark as Ready
              </button>
            </div>
          ))}
        </section>
      </div>
    </div>
  );

  const DriverView = () => (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-black">Driver App</h1>
        <button onClick={handleLogout} className="text-gray-400"><LogOut /></button>
      </header>
      <div className="space-y-4">
        {orders.filter(o => o.status === 'out_for_delivery' || o.status === 'ready').map(order => (
          <div key={order.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-black text-lg">Order {order.id}</h4>
            <p className="text-sm text-slate-400 mb-4">{order.customerName}</p>
            <button
              onClick={() => updateOrderStatus(order.id, 'delivered')}
              className="w-full bg-orange-500 text-white py-4 rounded-2xl font-black"
            >
              Confirm Delivery
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  if (!user) return <LoginView />;

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {user.role === 'customer' && <CustomerView />}
      {user.role === 'restaurant' && <RestaurantView />}
      {user.role === 'driver' && <DriverView />}
    </div>
  );
}