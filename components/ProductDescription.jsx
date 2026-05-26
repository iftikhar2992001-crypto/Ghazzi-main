'use client'
import { ArrowRight, StarIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

const ProductDescription = ({ product }) => {

    const [selectedTab, setSelectedTab] = useState('Description')

    return (
        <div className="my-18 text-sm text-slate-600">

            {/* Tabs Layout Row */}
            <div className="flex border-b border-slate-200 mb-6 max-w-2xl">
                {['Description', 'Reviews'].map((tab, index) => (
                    /* UPDATED: Added border-brandOrange and text-brandOrange to the active tab state */
                    <button 
                        className={`${
                            tab === selectedTab 
                                ? 'border-b-[2px] border-brandOrange text-brandOrange font-semibold' 
                                : 'text-slate-400 hover:text-brandGreen'
                        } px-3 py-2 font-medium transition-colors duration-200`} 
                        key={index} 
                        onClick={() => setSelectedTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Description Tab Display */}
            {selectedTab === "Description" && (
                <p className="max-w-xl leading-relaxed">{product.description}</p>
            )}

            {/* Reviews Tab Display */}
            {selectedTab === "Reviews" && (
                <div className="flex flex-col gap-3 mt-14">
                    {product.rating.map((item, index) => (
                        <div key={index} className="flex gap-5 mb-10">
                            <Image src={item.user.image} alt="" className="size-10 rounded-full" width={100} height={100} />
                            <div>
                                <div className="flex items-center" >
                                    {Array(5).fill('').map((_, index) => (
                                        <StarIcon 
                                            key={index} 
                                            size={18} 
                                            className='text-transparent mt-0.5' 
                                            /* CHANGED: Swapped old green hex '#00C950' out for brandOrange hex '#E67E43' */
                                            fill={item.rating >= index + 1 ? "#E67E43" : "#D1D5DB"} 
                                        />
                                    ))}
                                </div>
                                <p className="text-sm max-w-lg my-4">{item.review}</p>
                                <p className="font-medium text-slate-800">{item.user.name}</p>
                                <p className="mt-3 font-light text-xs">{new Date(item.createdAt).toDateString()}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Vendor Store Page Redirection Info */}
            <div className="flex gap-3 mt-14">
                <Image src={product.store.logo} alt="" className="size-11 rounded-full ring ring-slate-200 shadow-sm" width={100} height={100} />
                <div>
                    <p className="font-medium text-slate-600">Product by {product.store.name}</p>
                    {/* Added smooth animation on link hover */}
                    <Link href={`/shop/${product.store.username}`} className="flex items-center gap-1.5 text-brandOrange font-medium hover:underline transition-all"> 
                        view store <ArrowRight size={14} />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default ProductDescription