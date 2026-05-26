'use client'
import React from 'react'

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-slate-50 py-16 px-6 text-slate-700">
            <div className="max-w-3xl mx-auto bg-white p-8 sm:p-12 rounded-2xl shadow-sm border border-slate-100">
                <h1 className="text-3xl font-bold text-brandDark mb-2">Privacy Policy</h1>
                <p className="text-xs text-slate-400 mb-8">Last Updated: May 2026</p>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold text-brandGreen mb-3">1. Information We Collect</h2>
                    <p className="leading-relaxed">
                        We collect personal information that you provide to us directly when creating an account, making a purchase on Ghazzi Brands, or subscribing to our newsletters.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold text-brandGreen mb-3">2. How We Use Your Information</h2>
                    <p className="leading-relaxed">
                        Your data helps us process your e-commerce orders smoothly, ship your products to your address securely, and provide reliable customer support.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold text-brandGreen mb-3">3. Secure Payments</h2>
                    <p className="leading-relaxed">
                        All transaction data is encrypted and completely secured. We never store credit card records or private payment credentials on our local servers.
                    </p>
                </section>
            </div>
        </div>
    )
}

export default PrivacyPolicy