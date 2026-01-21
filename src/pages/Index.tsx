import { Header } from "@/components/Header";
import { HeroBanner } from "@/components/HeroBanner";
import { ProductCard } from "@/components/ProductCard";
import { Footer } from "@/components/Footer";

import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";

const products = [
  { id: 1, brand: "Roadster", name: "Men Casual Jacket", image: product1, price: 1299, originalPrice: 2599, discount: 50, rating: 4.3, reviews: 2456 },
  { id: 2, brand: "MANGO", name: "Women Floral Print Dress", image: product2, price: 1899, originalPrice: 3799, discount: 50, rating: 4.5, reviews: 1823 },
  { id: 3, brand: "H&M", name: "Kids Colorblock Hoodie", image: product3, price: 599, originalPrice: 999, discount: 40, rating: 4.4, reviews: 892 },
  { id: 4, brand: "Puma", name: "Women Active Sports Set", image: product4, price: 1499, originalPrice: 2999, discount: 50, rating: 4.6, reviews: 3241 },
  { id: 5, brand: "Van Heusen", name: "Men Formal Blazer", image: product5, price: 3499, originalPrice: 6999, discount: 50, rating: 4.2, reviews: 1567 },
  { id: 6, brand: "Libas", name: "Women Ethnic Kurta Set", image: product6, price: 1199, originalPrice: 2399, discount: 50, rating: 4.4, reviews: 2789 },
  { id: 7, brand: "Nike", name: "Unisex Running Shoes", image: product7, price: 4999, originalPrice: 8995, discount: 44, rating: 4.7, reviews: 4532 },
  { id: 8, brand: "Lavie", name: "Women Handbag Collection", image: product8, price: 2499, originalPrice: 4999, discount: 50, rating: 4.3, reviews: 1245 },
];

const categories = [
  { title: "Men's Fashion", discount: "40-80% OFF", gradient: "from-blue-500 to-indigo-600" },
  { title: "Women's Ethnic", discount: "50-70% OFF", gradient: "from-pink-500 to-rose-500" },
  { title: "Kids' Wear", discount: "30-60% OFF", gradient: "from-orange-400 to-pink-500" },
  { title: "Footwear", discount: "40-70% OFF", gradient: "from-teal-500 to-cyan-500" },
  { title: "Accessories", discount: "50-80% OFF", gradient: "from-purple-500 to-pink-500" },
  { title: "Activewear", discount: "40-60% OFF", gradient: "from-green-500 to-teal-500" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroBanner />
        
        {/* Categories Section */}
        <section className="container py-10">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            SHOP BY CATEGORY
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {categories.map((category) => (
              <a
                key={category.title}
                href="#"
                className={`group relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br ${category.gradient} flex items-end p-4 hover-lift`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="relative text-white">
                  <h3 className="font-bold text-sm leading-tight">{category.title}</h3>
                  <p className="text-xs opacity-90 mt-1">{category.discount}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Deals Banner */}
        <section className="bg-gradient-to-r from-primary to-myntra-orange py-6">
          <div className="container text-center">
            <p className="text-white/80 text-sm uppercase tracking-wider">Limited Time Offer</p>
            <h2 className="text-white text-3xl md:text-4xl font-bold mt-1">
              MEGA SALE: FLAT 50-80% OFF
            </h2>
            <p className="text-white/90 mt-2">On 5 Lakh+ Styles | Free Shipping on first order</p>
          </div>
        </section>

        {/* Products Section */}
        <section className="container py-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              TRENDING NOW
            </h2>
            <a href="#" className="text-primary font-semibold text-sm hover:underline">
              View All →
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-secondary py-10">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="p-4">
                <div className="text-3xl mb-2">📦</div>
                <h3 className="font-bold text-foreground">Free Shipping</h3>
                <p className="text-sm text-muted-foreground mt-1">On orders above Rs. 799</p>
              </div>
              <div className="p-4">
                <div className="text-3xl mb-2">↩️</div>
                <h3 className="font-bold text-foreground">Easy Returns</h3>
                <p className="text-sm text-muted-foreground mt-1">14 day return policy</p>
              </div>
              <div className="p-4">
                <div className="text-3xl mb-2">💳</div>
                <h3 className="font-bold text-foreground">Secure Payments</h3>
                <p className="text-sm text-muted-foreground mt-1">100% secure checkout</p>
              </div>
              <div className="p-4">
                <div className="text-3xl mb-2">✨</div>
                <h3 className="font-bold text-foreground">100% Original</h3>
                <p className="text-sm text-muted-foreground mt-1">Authentic products only</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
