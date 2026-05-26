'use client'
import React, { Suspense } from 'react'
import { useSelector } from 'react-redux'
import { useSearchParams, useRouter } from 'next/navigation'
import ProductCard from '@/components/ProductCard'

const ShopContent = () => {
    const router = useRouter()
    
    // 1. Fetch raw product list from your state
    const products = useSelector(state => state.product.list)
    
    // 2. Safely read URL paths
    const searchParams = useSearchParams()
    const categoryFilter = searchParams.get('category')
    const searchQuery = searchParams.get('search')

    // 3. SECURE FILTER LOOP
    const filteredProducts = products.filter(product => {
        
        // Handle Footer Link clicks
        if (categoryFilter) {
            const targetWords = categoryFilter.toLowerCase().split('-').filter(Boolean);
            const nameText = (product.name || '').toLowerCase();
            const descriptionText = (product.description || '').toLowerCase();
            const categoryText = (product.category || '').toLowerCase();

            // Strict check: every single keyword must be found
            const matchesAllKeywords = targetWords.every(word => 
                nameText.includes(word) || 
                descriptionText.includes(word) || 
                categoryText.includes(word)
            );

            if (!matchesAllKeywords) return false;
        }

        // Handle Navbar search inputs
        if (searchQuery) {
            const query = searchQuery.toLowerCase().trim();
            if (query !== '') {
                const nameText = (product.name || '').toLowerCase();
                const descriptionText = (product.description || '').toLowerCase();
                const categoryText = (product.category || '').toLowerCase();

                if (!nameText.includes(query) && !descriptionText.includes(query) && !categoryText.includes(query)) {
                    return false;
                }
            }
        }

        return true; 
    })

    // Dynamic Header Title
    let pageTitle = "All Products"
    if (categoryFilter) {
        pageTitle = categoryFilter.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())
    } else if (searchQuery) {
        pageTitle = `Search Results for "${searchQuery}"`
    }

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-brandDark mb-2">{pageTitle}</h1>
            <p className="text-sm text-slate-400 mb-8">
                Showing {filteredProducts.length} items found
            </p>

            {/* CRITICAL CHECK: We evaluate and map strictly through filteredProducts */}
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                    {filteredProducts.map((product, index) => (
                        <ProductCard key={index} product={product} />
                    ))}
                </div>
            ) : (
                /* This block is guaranteed to show now if filteredProducts is empty! */
                <div className="text-center py-24 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center">
                    <div className="size-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 mb-4 text-2xl">
                        🔎
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-1">No products found</h3>
                    <p className="text-slate-500 max-w-sm mb-6 text-sm px-4">
                        We couldn't find anything matching your keywords. Try checking your spelling or looking for a different term.
                    </p>
                    <button 
                        onClick={() => router.push('/shop')} 
                        className="bg-brandDark text-brandCream hover:bg-brandOrange hover:text-white px-6 py-2.5 text-sm font-semibold rounded-lg transition-all active:scale-95 shadow-sm"
                    >
                        Clear Filters
                    </button>
                </div>
            )}
        </div>
    )
}

const ShopPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 py-12 px-6">
            <Suspense fallback={
                <div className="max-w-7xl mx-auto text-center py-20 text-slate-500 font-medium">
                    Loading shop data...
                </div>
            }>
                <ShopContent />
            </Suspense>
        </div>
    )
}

export default ShopPage