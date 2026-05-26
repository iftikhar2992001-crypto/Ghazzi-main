import Image from "next/image";
import { categories } from "@/assets/assets";

const CategoriesMarquee = () => {
    return (
        <div className="overflow-hidden w-full relative max-w-7xl mx-auto select-none group sm:my-20">
            {/* Left fade gradient for smooth blur effect */}
            <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
            
            {/* The infinite scrolling row container */}
            <div className="flex min-w-[200%] items-center animate-[marqueeScroll_10s_linear_infinite] sm:animate-[marqueeScroll_40s_linear_infinite] group-hover:[animation-play-state:paused] gap-6" >
                {[...categories, ...categories, ...categories, ...categories].map((item, index) => (
                    <button 
                        key={index} 
                        className="flex items-center justify-center bg-slate-50 px-6 py-3 rounded-xl hover:bg-slate-600 hover:scale-105 active:scale-95 transition-all duration-300 border border-slate-100 min-w-[120px] h-14"
                    >
                        {/* Render the logo PNG image inside the button */}
                        <Image 
                            src={item.logo} 
                            alt={item.name}
                            className="h-6 w-auto object-contain max-w-[85px] invert-0 dark:brightness-100" 
                        />
                    </button>
                ))}
            </div>
            
            {/* Right fade gradient for smooth blur effect */}
            <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />
        </div>
    );
};

export default CategoriesMarquee;