import React from 'react';
import Image from 'next/image';
import aboutImg from '@/assets/about.jpg'; 

const About = () => {
    return (
        <section id="about" className="mx-6 py-16 bg-slate-50 rounded-3xl my-10">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div>
                    <span className="text-sm font-bold text-brandGreen tracking-wider uppercase">Who We Are</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2">
                        About <span className="text-brandGreen">Ghazzi Brands</span>...
                    </h2>
                    <p className="mt-4 text-slate-600 leading-relaxed">
                        We are dedicated to bringing you the finest selection of tech gadgets and electronics. Our mission is to make smart living accessible, affordable, and seamless for everyone.
                    </p>
                    <p className="mt-2 text-slate-600 leading-relaxed">
                        With top-tier customer service, premium product standards, and lightning-fast delivery, we ensure your shopping journey is nothing short of exceptional.
                    </p>
                </div>
                
                {/* 2. FIXED THE IMAGE WRAPPER AND TAG HERE */}
                <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-2xl">
                    <Image 
                        src={aboutImg}
                        alt="About GoCart Plus"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default About;