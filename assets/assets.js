import logoAsics from "./Asics.png";
import logoPuma from "./Puma.png";
import logoAdidas from "./Adidas.png";
import logoNike from "./Nike.png";
import logoBrooks from "./Brooks.png";

import gs_logo from "./gs_logo.jpg"
import brand_logo from "./logo.png" // This serves as your brand logo asset
import upload_area from "./upload_area.svg"
import hero_model_img from "./hero_model_img.png"
import hero_product_img1 from "./hero_product_img1.png"
import hero_product_img2 from "./hero_product_img2.png"
import product_img1 from "./product_img1.png"
import product_img2 from "./product_img2.png"
import product_img3 from "./product_img3.png"
import product_img4 from "./product_img4.png"
import product_img5 from "./product_img5.png"
import product_img6 from "./product_img6.png"
import product_img7 from "./product_img7.png"
import product_img8 from "./product_img8.png"
import product_img9 from "./product_img9.png"
import product_img10 from "./product_img10.png"
import product_img11 from "./product_img11.png"
import product_img12 from "./product_img12.png"
import { ClockFadingIcon, HeadsetIcon, SendIcon } from "lucide-react";
import profile_pic1 from "./profile_pic1.jpg"
import profile_pic2 from "./profile_pic2.jpg"
import profile_pic3 from "./profile_pic3.jpg"

export const assets = {
    upload_area, hero_model_img,
    hero_product_img1, hero_product_img2, gs_logo,
    product_img1, product_img2, product_img3, product_img4, product_img5, product_img6,
    product_img7, product_img8, product_img9, product_img10, product_img11, product_img12,
}

export const categories = [
    { name: "Puma", logo: logoPuma },
    { name: "Asics", logo: logoAsics },
    { name: "Adidas", logo: logoAdidas },
    { name: "Nike", logo: logoNike },
    { name: "Brooks", logo: logoBrooks }
];

export const dummyRatingsData = [
    { id: "rat_1", rating: 4.2, review: "The quality feels premium, it's comfortable to use, and it delivers exactly what was promised. Highly recommend!", user: { name: 'Kristin Watson', image: profile_pic1 }, productId: "prod_1", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530', product: { name: 'Running Shoes', category:'Sports Shoes', id:'prod_1'} },
    { id: "rat_2", rating: 5.0, review: "This product is great. I love it! Perfect fit and incredible traction.", user: { name: 'Jenny Wilson', image: profile_pic2 }, productId: "prod_2", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530', product: { name: 'Running Shoes', category:'Sports Shoes', id:'prod_1'} }
]

// Configuration block for single product vendor connections
export const dummyStoreData = {
    id: "store_1",
    userId: "user_1",
    name: "Ghazzi Brands",
    description: "Discover premium style and everyday comfort at Ghazzi Brands, your trusted destination for quality footwear online.",
    username: "ghazzibrands",
    address: "Block 3 Hazara town Quetta, Pakistan",
    status: "approved",
    isActive: true,
    logo: brand_logo, // Linked perfectly to logo.png
    email: "ghazzibrands@gmail.com",
    contact: "+92 3258 153769",
    createdAt: "2025-09-04T09:04:16.189Z",
    updatedAt: "2025-09-04T09:04:44.273Z",
    user: {
        id: "user_31dOriXqC4TATvc0brIhlYbwwc5",
        name: "Iftikhar Ali",
        email: "ghazzibrands@gmail.com",
        image: gs_logo,
    }
}

export const productDummyData = [
    {
        id: "prod_1",
        name: "ASICS Women's Gel-Nimbus 18 Running Shoes",
        description: "Engineered for high-mileage runners, these sports shoes feature advanced cushioning. Seamless FluidFit mesh conforms dynamically to your foot for outdoor training.",
        mrp: 4500, price: 3800, images: [product_img1, product_img2, product_img3, product_img4],
        category: "Sports Shoes", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_2",
        name: "ASICS Men's Gel-Venture 5 Trail Running Shoes",
        description: "Built to handle rugged outdoor paths, the ASICS Gel-Venture 5 provides an exceptional fit and everyday comfort. It features a durable synthetic mesh upper and a specialized rearfoot GEL® cushioning system that absorbs shock smoothly during heel strikes. Complete with an engineered trail-specific outsole, its reversed traction lugs deliver confident grip when running uphill and downhill on loose dirt, gravel, or muddy tracks.",
        mrp: 4500, price: 3900, images: [product_img2],
        category: "Sports Shoes", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_3",
        name: "Teva Outdoor Adventure Trail Sandals",
        description: "Durable and breathable sports sandals perfect for hiking, water paths, and summer walking tracks.",
        mrp: 4500, price: 3800, images: [product_img3],
        category: "Sandals", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_4",
        name: "Nike Air Max Premium Casual Shoes",
        description: "Stylish everyday sneakers designed for premium casual shoes style and urban streetwear.",
        mrp: 4500, price: 3800, images: [product_img4],
        category: "Casual Shoes", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_5",
        name: "Brooks Beast Heavy Duty Grippers",
        description: "High traction trail grippers engineered with robust treading for maximum stabilization on rugged terrains.",
        mrp: 4500, price: 3800, images: [product_img5],
        category: "Grippers", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_6",
        name: "Adidas Speedcourt Turf Sports Shoes",
        description: "Flexible indoor sports shoes offering non-marking rubber outsoles for peak performance.",
        mrp: 3800, price: 2900, images: [product_img6],
        category: "Sports Shoes", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_7",
        name: "Classic Leather Casual Shoes",
        description: "Minimalist leather smart casual shoes designed to go perfectly with any lifestyle wear choice.",
        mrp: 3500, price: 2900, images: [product_img7],
        category: "Casual Shoes", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_8",
        name: "Wave Runner Pro Grippers",
        description: "Mud-resistant structural grippers optimized for running safely across wet surfaces.",
        mrp: 4500, price: 3800, images: [product_img8],
        category: "Grippers", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_9",
        name: "Air Cushion Comfort Sandals",
        description: "Ergonomic lightweight sandals featuring soft strap closures for relaxed daytime usage.",
        mrp: 3900, price: 3500, images: [product_img9],
        category: "Sandals", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_10",
        name: "Puma Urban Street Casual Shoes",
        description: "Low-profile canvas casual shoes for lightweight daily cruising and skateboarding.",
        mrp: 3800, price: 2900, images: [product_img10],
        category: "Casual Shoes", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_11",
        name: "HyperGrip Pro Field Grippers",
        description: "Professional grade field grippers boasting spiked rubber layout configurations for intense traction grids.",
        mrp: 3900, price: 2900, images: [product_img11],
        category: "Grippers", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_12",
        name: "Trekker Lite Beach Sandals",
        description: "Waterproof synthetic beach sandals optimized to dry instantly.",
        mrp: 3900, price: 3500, images: [product_img12],
        category: "Sandals", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData,
    },
    {
        id: "prod_13", name: "Vortex Racer Sports Shoes", description: "Aerodynamic sports shoes with breathability grids.",
        mrp: 80, price: 29, images: [product_img1], category: "Sports Shoes", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData
    },
    {
        id: "prod_14", name: "City Walker Casual Shoes", description: "Memory foam casual shoes built for long days on your feet.",
        mrp: 90, price: 29, images: [product_img2], category: "Casual Shoes", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData
    },
    {
        id: "prod_15", name: "Alpine Explorer Grippers", description: "Heavy insulated mountain grippers for cold weather paths.",
        mrp: 120, price: 29, images: [product_img3], category: "Grippers", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData
    },
    {
        id: "prod_16", name: "River Crossing Sandals", description: "Strap-locked river sandals built with secure anti-slip underfoot footbeds.",
        mrp: 75, price: 29, images: [product_img4], category: "Sandals", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData
    },
    {
        id: "prod_17", name: "Velocity Marathon Sports Shoes", description: "Pro endurance track racing sports shoes.",
        mrp: 130, price: 29, images: [product_img5], category: "Sports Shoes", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData
    },
    {
        id: "prod_18", name: "Metro Deck Casual Shoes", description: "Suede casual shoes offering clean formal minimalist aesthetic lines.",
        mrp: 110, price: 29, images: [product_img6], category: "Casual Shoes", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData
    },
    {
        id: "prod_19", name: "Apex Mud Grippers", description: "Deep lug specialized sports grippers for trail tracking runs.",
        mrp: 140, price: 29, images: [product_img7], category: "Grippers", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData
    },
    {
        id: "prod_20", name: "Sahara Breathable Sandals", description: "Open ventilation leather sandals for hot dry climates.",
        mrp: 95, price: 29, images: [product_img8], category: "Sandals", storeId: "seller_1", inStock: true, store: dummyStoreData, rating: dummyRatingsData
    }
];

export const ourSpecsData = [
    { title: "Free Shipping", description: "Enjoy fast, free delivery on order above Rs.2000 ,just reliable doorstep.", icon: SendIcon, accent: '#E67E43' },
    { title: "7 Days easy Return", description: "Any damage or not same product? No worries. Return any item within 7 days.", icon: ClockFadingIcon, accent: '#FF8904' },
    { title: "24/7 Customer Support", description: "We're here for you. Get expert help with our customer support.", icon: HeadsetIcon, accent: '#A684FF' }
]

export const addressDummyData = {
    id: "addr_1", userId: "user_1", name: "John Doe", email: "johndoe@example.com", street: "123 Main St", city: "New York", state: "NY", zip: "10001", country: "USA", phone: "1234567890", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530',
}

export const couponDummyData = [
    { code: "NEW20", description: "20% Off for New Users", discount: 20, forNewUser: true, forMember: false, isPublic: false, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:35:31.183Z" }
]

export const dummyUserData = {
    id: "user_31dQbH27HVtovbs13X2cmqefddM", name: "GhazziBrands User", email: "customer@example.com", image: gs_logo, cart: {}
}

export const orderDummyData = [
    {
        id: "cmemm75h5001jtat89016h1p3", total: 214.2, status: "DELIVERED", userId: "user_31dQbH27HVtovbs13X2cmqefddM", storeId: "store_1", addressId: "cmemm6g95001ftat8omv9b883", isPaid: false, paymentMethod: "COD", createdAt: "2025-08-22T09:15:03.929Z", updatedAt: "2025-08-22T09:15:50.723Z", isCouponUsed: true, coupon: null,
        orderItems: [
            { orderId: "cmemm75h5001jtat89016h1p3", productId: "prod_1", quantity: 1, price: 29, product: productDummyData[0], }
        ],
        address: addressDummyData, user: dummyUserData
    }
]

// FIXED HERE: Replaced old happy_store references with brand_logo variable reference links
export const storesDummyData = [
    {
        id: "store_1", userId: "user_31dOriXqC4TATvc0brIhlYbwwc5", name: "Ghazzi Brands", description: "Discover premium style and everyday comfort at Ghazzi Brands.", username: "ghazzibrands", address: "Block 3 Hazara town Quetta", status: "approved", isActive: true, logo: brand_logo, email: "ghazzibrands@gmail.com", contact: "+92 3258 153769", createdAt: "2025-08-22T08:34:15.155Z", updatedAt: "2025-08-22T08:34:47.162Z", user: dummyUserData,
    }
]

export const dummyAdminDashboardData = {
    "orders": 6, "stores": 1, "products": 20, "revenue": "959.10", "allOrders": []
}

export const dummyStoreDashboardData = {
    "ratings": dummyRatingsData, "totalOrders": 2, "totalEarnings": 636, "totalProducts": 20
}