import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
    Search,
    Heart,
    User,
    ShoppingCart,
    ChevronDown,
    Truck,
    RefreshCcw,
    Headphones,
    HelpCircle,
    Trash2
} from "lucide-react";
import { RiFacebookFill, RiTwitterXFill, RiInstagramLine, RiYoutubeFill, RiPhoneLine } from "react-icons/ri";
import { FcShop } from "react-icons/fc";
import logo from '../../assets/logo.png';
import { useCart, useWishlist } from "../Context/CartContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const categories = [
    "Computer & Laptop",
    "Computer Accessories",
    "SmartPhone",
    "Headphone",
    "Mobile Accessories",
    "Gaming Console",
    "Camera & Photo",
    "TV & Home Appliances",
    "Watches & Accessories",
    "GPS & Navigation",
    "Wearable Technology"
];

const Navbar = () => {



    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [supportOpen, setSupportOpen] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "" });

 const [cartOpen, setCartOpen] = useState(false);
  const { cart, addToCart, removeFromCart, removeItem } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  const cartCount = cart.reduce((a, b) => a + (b.qty || 1), 0);
  const cartTotal = cart.reduce((a, b) => a + b.price * (b.qty || 1), 0);


    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success("Your message has been sent!");
        setFormData({ name: "", email: "" });
    };

    return (
        <header className="w-full">

                {/* Top Banner */}
                <div className="bg-black">
                    <div className="max-w-7xl mx-auto text-white text-sm py-2 px-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="bg-yellow-400 text-black px-2 py-0.5 text-xs font-semibold rounded">Black</span>
                            <span>Friday</span>
                        </div>
                        <p className="text-yellow-300">Up to 59% OFF</p>
                        <button className="bg-yellow-400 text-black px-4 py-1 text-xs font-semibold rounded">SHOP NOW</button>
                    </div>
                </div>

                {/* Middle Navbar */}
                <div className="bg-[#0B4A78] text-white py-4">
                    <div className="max-w-7xl mx-auto md:flex items-center justify-between hidden">
                        <p className="text-xs opacity-80">Welcome to Clicon online eCommerce store.</p>
                        <div className="flex items-center gap-4 text-xs">
                            <span>Follow us:</span>
                            <div className="flex gap-2 text-lg">
                                <RiFacebookFill />
                                <RiTwitterXFill />
                                <RiInstagramLine />
                                <RiYoutubeFill />
                            </div>
                        </div>
                    </div>

                    <div className="mt-4"><hr /></div>

                    <div className="max-w-7xl mx-auto mt-4 flex items-center justify-between">
                        <Link to='/' className="flex items-center gap-2">
                            <img src={logo} alt="Logo" className="w-10 h-10" />
                            <div className="text-[32px] font-bold tracking-wide">CLICON</div>
                        </Link>

                        <div className="md:flex w-[45%] hidden">
                            <input
                                type="text"
                                placeholder="Search for anything..."
                                className="w-full py-2 px-4 rounded-l-full bg-white text-black focus:outline-none"
                            />
                            <button className="bg-yellow-400 px-4 rounded-r-full flex items-center justify-center">
                                <Search size={20} className="text-black" />
                            </button>
                        </div>

                        {/* Wishlist & Cart */}
                        <div className="flex items-center gap-6 text-white relative">
                            {/* Wishlist */}
                            <div className="relative">
                                <Heart size={20} className="cursor-pointer" />
                                {wishlist.length > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                        {wishlist.length}
                                    </span>
                                )}
                            </div>

                            {/* Cart */}
                            <div className="relative">
                                <ShoppingCart
                                    size={20}
                                    className="cursor-pointer"
                                    onClick={() => setCartOpen(!cartOpen)}
                                />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}

                                {/* Cart Dropdown */}
                                {cartOpen && (
                                    <div className="absolute right-0 mt-2 w-80 bg-white text-black shadow-lg rounded-lg p-4 z-50">
                                        {cart.length === 0 ? (
                                            <p className="text-center text-gray-600">Your cart is empty</p>
                                        ) : (
                                            <div className="space-y-4 max-h-96 overflow-y-auto">
                                                {cart.map((item) => (
                                                    <div key={item.id} className="flex justify-between items-center">
                                                        <div>
                                                            <p className="font-medium">{item.title}</p>
                                                            <p className="text-sm text-gray-600">Qty: {item.qty}</p>
                                                            <div className="flex gap-2 mt-1 items-center">
                                                                <button
                                                                    onClick={() => removeFromCart(item.id)}
                                                                    className="bg-red-500 text-white px-2 rounded"
                                                                >
                                                                    -
                                                                </button>
                                                                <button
                                                                    onClick={() => addToCart(item)}
                                                                    className="bg-green-500 text-white px-2 rounded"
                                                                >
                                                                    +
                                                                </button>
                                                                <button
                                                                    onClick={() => removeItem(item.id)}
                                                                    className="text-red-600 ml-2"
                                                                >
                                                                    <Trash2 size={16} />
                                                                </button>
                                                            </div>
                                                        </div>
                                                        <p className="font-semibold">${(item.price * item.qty).toFixed(2)}</p>
                                                    </div>
                                                ))}
                                                <hr />
                                                <div className="flex justify-between font-bold">
                                                    <span>Total:</span>
                                                    <span>${cartTotal.toFixed(2)}</span>
                                                </div>
                                                <Link to="/checkout">
                                                    <button className="w-full mt-2 bg-orange-500 text-white py-2 rounded cursor-pointer">
                                                        Go to Checkout
                                                    </button>
                                                </Link>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            <div className="cursor-pointer">
                                <User  onClick={() => setSupportOpen(!supportOpen)}
                                    size={20} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Customer Support / Need Help */}
                <div className="relative mt-2">
                    {supportOpen && (
                        <div className="absolute right-0 mt-2 w-96 bg-white shadow-lg rounded p-4 z-50">

                            <form onSubmit={handleSubmit} className="space-y-4 p-4">
                                <h2 className="text-center text-lg font-semibold">Sign in to your account</h2>

                                {/* Email */}
                                <div className="flex flex-col">
                                    <label htmlFor="email" className="text-sm mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                    />
                                </div>

                                {/* Password */}
                                <div className="flex flex-col">
                                    <label htmlFor="password" className="text-sm mb-1 flex justify-between items-center">
                                        Password
                                        <a href="/forgot-password" className="text-blue-500 text-xs hover:underline">
                                            Forgot Password
                                        </a>
                                    </label>
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password || ""}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        required
                                        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                    />
                                </div>

                                {/* Login Button */}
                                <button
                                    type="submit"
                                    className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 flex justify-center items-center gap-2"
                                >
                                    LOGIN <span className="ml-1">→</span>
                                </button>

                                {/* Create Account */}
                                <div className="text-center text-sm mt-2">
                                    Don’t have an account?{" "}
                                    <a href="/register" className="text-orange-500 font-semibold hover:underline">
                                        CREATE ACCOUNT
                                    </a>
                                </div>
                            </form>


                        </div>
                    )}
                </div>



                {/* Bottom Category Navbar */}
                <div className="bg-white">
                    <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-6">
                        <div className="hidden md:flex items-center gap-6 text-sm">
                            {/* All Category Dropdown */}
                            <div className="relative group">
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        `flex items-center gap-1 font-medium hover:px-4 hover:py-2 hover:bg-orange-500 hover:rounded ${isActive ? ' text-black rounded px-4 py-2' : 'text-black'
                                        }`
                                    }
                                >
                                    All Category <ChevronDown size={16} />
                                </NavLink>

                                <div className="absolute left-0 mt-2 w-60 bg-white shadow-lg border rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                    <ul className="flex flex-col cursor-pointer">
                                        {categories.map((cat) => (
                                            <li key={cat}>
                                                <NavLink
                                                    to={`/category/${cat.replace(/\s+/g, '-').toLowerCase()}`}
                                                    className={({ isActive }) =>
                                                        `block px-4 py-2 hover:bg-gray-100 ${isActive ? 'bg-orange-500 text-white rounded' : 'text-black'
                                                        }`
                                                    }
                                                >
                                                    {cat}
                                                </NavLink>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
{/* 
                            <NavLink
                                to='/shop'
                                className={({ isActive }) =>
                                    `flex items-center gap-1 ${isActive ? 'text-orange-500 font-bold' : 'text-black'}`
                                }
                            >
                                <FcShop size={16} /> Shop
                            </NavLink> */}

                            <NavLink
                                to='/trackorder'
                                className={({ isActive }) =>
                                    `flex items-center gap-1 ${isActive ? 'text-orange-500 font-bold' : 'text-black'}`
                                }
                            >
                                <Truck size={16} /> Track Order
                            </NavLink>

                            <NavLink
                                to='/compair'
                                className={({ isActive }) =>
                                    `flex items-center gap-1 ${isActive ? 'text-orange-500 font-bold' : 'text-black'}`
                                }
                            >
                                <RefreshCcw size={16} /> Compare
                            </NavLink>

                            <NavLink to='/support' className="flex items-center gap-1"><Headphones size={16} /> Customer Support</NavLink>
                            <NavLink to='/help' className="flex items-center gap-1"><HelpCircle size={16} /> Need Help</NavLink>
                        </div>

                        {/* Mobile Hamburger */}
                        <div className="md:hidden flex items-center gap-4">
                            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="bg-orange-500 text-white px-3 py-2 rounded">
                                Menu
                            </button>
                        </div>

                        <div className="text-sm font-medium flex items-center gap-2">
                            <RiPhoneLine /> +1 202-555-0104
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="md:hidden bg-white border-t border-gray-200">
                            <ul className="flex flex-col px-4 py-2">
                                {categories.map((cat) => (
                                    <li key={cat}>
                                        <NavLink
                                            to={`/category/${cat.replace(/\s+/g, '-').toLowerCase()}`}
                                            className={({ isActive }) =>
                                                `block px-4 py-2 hover:bg-gray-100 ${isActive ? 'bg-orange-500 text-white rounded' : 'text-black'
                                                }`
                                            }
                                        >
                                            {cat}
                                        </NavLink>
                                    </li>
                                ))}
                                <li>
                                    <NavLink
                                        to='/trackorder'
                                        className={({ isActive }) =>
                                            `flex items-center gap-2 px-4 py-2 ${isActive ? 'bg-orange-500 text-white rounded' : 'text-black'
                                            }`
                                        }
                                    >
                                        <Truck size={16} /> Track Order
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        to='/compair'
                                        className={({ isActive }) =>
                                            `flex items-center gap-2 px-4 py-2 ${isActive ? 'bg-orange-500 text-white rounded' : 'text-black'
                                            }`
                                        }
                                    >
                                        <RefreshCcw size={16} /> Compare
                                    </NavLink>
                                </li>
                                <li className="px-4 py-2 flex items-center gap-2"><Headphones size={16} /> Customer Support</li>
                                <li className="px-4 py-2 flex items-center gap-2"><HelpCircle size={16} /> Need Help</li>
                            </ul>
                        </div>
                    )}
                </div>
                <ToastContainer position="top-right" autoClose={2000} />


        </header>
    );
};

export default Navbar;
