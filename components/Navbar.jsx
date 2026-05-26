'use client'
import { Search, ShoppingCart } from "lucide-react";
import Link from "next/link";
import Image from "next/image"; 
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import shopLogo from '@/assets/logo.png';

const Navbar = () => {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const cartCount = useSelector(state => state.cart.total);

    const handleSearch = (e) => {
        e.preventDefault();
        router.push(`/shop?search=${search}`);
    }

    return (
        <nav className="relative bg-white">
            <div className="mx-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto py-4 transition-all">

                    {/* BRAND LOGO TEXT SECTION */}
                    <Link href="/" className="relative text-4xl font-semibold text-slate-700 select-none group">
                        {/* Changed to your new logo sage green */}
                        <span className="text-brandGreen tracking-tight">Ghazzi</span>
                        Brands
                        {/* Changed to your new logo terracotta orange */}
                        <span className="text-brandOrange text-5xl leading-none">.</span>
                        
                        <p className="absolute text-[11px] font-semibold -top-2 -right-6 px-2 py-0.5 rounded-full flex items-center gap-2 text-white bg-brandOrange whitespace-nowrap shadow-sm">
                            Explore more, Spend less
                        </p>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden sm:flex items-center gap-4 lg:gap-8 text-slate-600 font-medium">
                        <Link href="/" className="hover:text-brandOrange transition-colors">Home</Link>
                        <Link href="/shop" className="hover:text-brandOrange transition-colors">Shop</Link>
                        <Link href="/#about" className="hover:text-brandOrange transition-colors">About</Link>
                        <Link href="#footer" className="hover:text-brandOrange transition-colors">Contact</Link>

                        <form onSubmit={handleSearch} className="hidden xl:flex items-center w-xs text-sm gap-2 bg-slate-100 px-4 py-3 rounded-full border border-transparent focus-within:border-brandGreen/30 transition-all">
                            <Search size={18} className="text-slate-500" />
                            <input 
                                className="w-full bg-transparent outline-none placeholder-slate-500 text-slate-700" 
                                type="text" 
                                placeholder="Search products" 
                                value={search} 
                                onChange={(e) => setSearch(e.target.value)} 
                                required 
                            />
                        </form>

                        {/* CART COMPONENT LINK */}
                        <Link href="/cart" className="relative flex items-center gap-2 text-slate-600 hover:text-brandDark transition-colors mr-2">
                            <ShoppingCart size={18} />
                            <span>Cart</span>
                            {/* Changed notification badge to use brandOrange */}
                            <button className="absolute -top-1.5 left-2.5 text-[9px] font-bold text-white bg-brandOrange size-4 rounded-full flex items-center justify-center animate-pulse">
                                {cartCount}
                            </button>
                        </Link>

                        {/* GRAPHIC LOGO EMBLEM */}
                        <Link href="/" className="flex items-center justify-center transition-transform hover:scale-105 active:scale-95">
                            <Image
                                src={shopLogo}
                                alt="Shop Logo"
                                className="h-11 w-11 object-contain rounded-full border border-slate-100 shadow-sm"
                            />
                        </Link>
                    </div>

                    {/* Mobile View Placeholder */}
                    <div className="sm:hidden">
                        <Link href="/">
                            <Image src={shopLogo} alt="Logo" className="h-9 w-9 rounded-full" />
                        </Link>
                    </div>
                </div>
            </div>
            <hr className="border-slate-200" />
        </nav>
    );
};

export default Navbar;