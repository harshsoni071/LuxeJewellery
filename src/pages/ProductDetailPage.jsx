import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Star,
  Minus,
  Plus,
  ZoomIn,
  ChevronRight,
  Shield,
  Truck,
  RotateCcw,
  Award,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));

  const [mainImage, setMainImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [activeTab, setActiveTab] = useState("description");
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes?.[0] || "");
    setMainImage(0);
    // Track recently viewed
    const prev = JSON.parse(sessionStorage.getItem("recentlyViewed") || "[]");
    const updated = [
      product.id,
      ...prev.filter((pid) => pid !== product.id),
    ].slice(0, 5);
    sessionStorage.setItem("recentlyViewed", JSON.stringify(updated));
    const viewed = updated
      .filter((pid) => pid !== product.id)
      .map((pid) => products.find((p) => p.id === pid))
      .filter(Boolean);
    setRecentlyViewed(viewed);
  }, [id]);

  if (!product) {
    return (
      <div className="pt-32 text-center py-20">
        <p className="font-display text-3xl text-gray-300">Product not found</p>
        <Link to="/products" className="btn-gold inline-block mt-6">
          Browse All
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div className="pt-20 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="flex items-center gap-2 text-[11px] font-body tracking-wide text-gray-400">
          <Link to="/" className="hover:text-gold-600">
            Home
          </Link>
          <ChevronRight size={10} />
          <Link to="/products" className="hover:text-gold-600">
            Shop
          </Link>
          <ChevronRight size={10} />
          <Link
            to={`/products?category=${product.category}`}
            className="hover:text-gold-600 capitalize"
          >
            {product.category}
          </Link>
          <ChevronRight size={10} />
          <span className="text-gray-600 line-clamp-1">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* Image Gallery */}
          <div>
            <div className="flex gap-3">
              {/* Thumbnails */}
              <div className="hidden md:flex flex-col gap-3 flex-shrink-0">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setMainImage(i)}
                    className={`w-16 h-20 overflow-hidden border-2 transition-all ${mainImage === i ? "border-gold-500" : "border-transparent hover:border-gray-300"}`}
                  >
                    <img
                      src={img}
                      alt={`View ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main image with zoom */}
              <div
                className="flex-1 relative overflow-hidden bg-cream-100 aspect-square md:aspect-[4/5] cursor-zoom-in"
                onMouseEnter={() => setZoomed(true)}
                onMouseLeave={() => setZoomed(false)}
                onMouseMove={handleMouseMove}
              >
                <img
                  src={product.images[mainImage]}
                  alt={product.name}
                  className={`w-full h-full object-cover transition-transform duration-200 ${zoomed ? "scale-150" : "scale-100"}`}
                  style={
                    zoomed
                      ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` }
                      : {}
                  }
                />
                <div className="absolute bottom-3 right-3 bg-white/80 backdrop-blur-sm p-1.5 pointer-events-none">
                  <ZoomIn size={14} className="text-gray-600" />
                </div>
                {discount > 0 && (
                  <div className="absolute top-3 left-3 bg-gold-500 text-white text-[10px] font-body tracking-wide px-2 py-1">
                    −{discount}%
                  </div>
                )}
              </div>
            </div>

            {/* Mobile thumbnails */}
            <div className="flex gap-2 mt-3 md:hidden">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(i)}
                  className={`w-12 h-14 overflow-hidden border-2 transition-all ${mainImage === i ? "border-gold-500" : "border-transparent"}`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="py-2">
            {/* Category badge */}
            <p className="font-accent text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-2 capitalize">
              {product.category} · {product.metal}
            </p>

            <h1 className="font-display text-3xl md:text-4xl font-light text-gray-900 leading-tight mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-gold-500 text-gold-500"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <span className="font-body text-sm text-gray-500">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-5">
              <span className="font-display text-3xl text-gray-900">
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <>
                  <span className="font-body text-lg text-gray-400 line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                  <span className="font-body text-sm text-green-600 font-medium">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <p className="font-body text-sm text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Specs inline */}
            <div className="grid grid-cols-2 gap-3 mb-6 p-4 bg-cream-100">
              {[
                { label: "Metal", value: product.metal },
                { label: "Weight", value: product.weight },
                { label: "Occasion", value: product.occasion },
                { label: "Category", value: product.category },
              ].map((spec) => (
                <div key={spec.label}>
                  <p className="font-body text-[10px] tracking-[0.2em] uppercase text-gray-400 mb-0.5">
                    {spec.label}
                  </p>
                  <p className="font-body text-sm text-gray-800 capitalize">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 1 && (
              <div className="mb-5">
                <p className="font-body text-xs tracking-[0.2em] uppercase font-medium text-gray-700 mb-2">
                  Size:{" "}
                  <span className="text-gold-600 font-medium">
                    {selectedSize}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-xs font-body border transition-all duration-200 ${
                        selectedSize === size
                          ? "border-gold-500 bg-gold-500 text-white"
                          : "border-gray-200 text-gray-700 hover:border-gold-400"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-200">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <Minus size={13} />
                </button>
                <span className="w-10 text-center font-body text-sm font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <Plus size={13} />
                </button>
              </div>
              <span className="font-body text-sm text-gray-500">
                Total: ₹{(product.price * quantity).toLocaleString()}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={() => addToCart(product, selectedSize, quantity)}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-900 text-white font-body text-xs tracking-widest uppercase py-4 hover:bg-gold-700 transition-colors"
              >
                <ShoppingBag size={14} />
                Add to Cart
              </button>
              <button
                onClick={() => {
                  addToCart(product, selectedSize, quantity);
                  navigate("/checkout");
                }}
                className="flex-1 btn-gold flex items-center justify-center gap-2 py-4"
              >
                Buy Now
              </button>
              <button
                onClick={() => addToWishlist(product)}
                className={`w-14 flex items-center justify-center border transition-all ${isInWishlist(product.id) ? "border-red-300 bg-red-50" : "border-gray-200 hover:border-gold-400"}`}
              >
                <Heart
                  size={16}
                  className={
                    isInWishlist(product.id)
                      ? "fill-red-500 text-red-500"
                      : "text-gray-500"
                  }
                />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 pt-5 border-t border-gray-100">
              {[
                {
                  icon: Shield,
                  text: "BIS Hallmarked",
                  sub: "Certified Purity",
                },
                { icon: Truck, text: "Free Shipping", sub: "Above ₹5,000" },
                {
                  icon: RotateCcw,
                  text: "15-Day Returns",
                  sub: "Easy Exchange",
                },
                { icon: Award, text: "Certificate", sub: "Authenticity" },
              ].map(({ icon: Icon, text, sub }) => (
                <div key={text} className="flex items-center gap-2">
                  <Icon size={15} className="text-gold-500 flex-shrink-0" />
                  <div>
                    <p className="font-body text-xs font-medium text-gray-800">
                      {text}
                    </p>
                    <p className="font-body text-[10px] text-gray-400">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="border-b border-gray-200 flex gap-0">
            {["description", "specifications", "reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`font-body text-xs tracking-widest uppercase px-4 md:px-8 py-4 border-b-2 transition-all capitalize ${activeTab === tab ? "border-gold-500 text-gold-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="py-8 max-w-3xl overflow-hidden">
            {activeTab === "description" && (
              <div>
                <p className="font-body text-sm text-gray-600 leading-relaxed mb-4">
                  {product.description}
                </p>
                <p className="font-body text-sm text-gray-600 leading-relaxed">
                  Each piece in our collection is individually crafted by master
                  artisans who have honed their skills over generations. We
                  source only the finest metals and gemstones, subjecting each
                  to rigorous quality checks before it becomes part of a LUXE
                  creation.
                </p>
              </div>
            )}
            {activeTab === "specifications" && (
              <table className="w-full text-sm table-fixed">
                <tbody>
                  {[
                    ["Metal Type", product.metal],
                    ["Weight", product.weight],
                    ["Occasion", product.occasion],
                    ["Available Sizes", product.sizes?.join(", ")],
                    ["Category", product.category],
                    ["Certification", "BIS Hallmarked"],
                    ["Warranty", "1 Year Manufacturing Warranty"],
                  ].map(([key, val]) => (
                    <tr key={key} className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-body text-xs tracking-widest uppercase text-gray-500 w-28 md:w-40 align-top">
                        {key}
                      </td>
                      <td className="py-3 font-body text-sm text-gray-800 capitalize break-words">
                        {val}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {activeTab === "reviews" && (
              <div>
                <div className="flex items-center gap-4 mb-8 p-4 md:p-6 bg-cream-100 overflow-hidden">
                  <div className="text-center">
                    <p className="font-display text-5xl font-light text-gray-900">
                      {product.rating}
                    </p>
                    <div className="flex justify-center my-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={
                            i < Math.floor(product.rating)
                              ? "fill-gold-500 text-gold-500"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                    <p className="font-body text-xs text-gray-500">
                      {product.reviews} reviews
                    </p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-3">
                        <span className="font-body text-xs text-gray-500 w-4">
                          {star}
                        </span>
                        <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gold-400 rounded-full"
                            style={{
                              width: `${star === 5 ? 65 : star === 4 ? 20 : star === 3 ? 10 : 3}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-6">
                  {["Priya M.", "Ananya S.", "Deepika R."].map((name, i) => (
                    <div key={name} className="border-b border-gray-100 pb-6">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-body text-sm font-medium text-gray-900">
                            {name}
                          </p>
                          <div className="flex gap-0.5 mt-0.5">
                            {[...Array(5)].map((_, j) => (
                              <Star
                                key={j}
                                size={10}
                                className={
                                  j < 5 - i * 0
                                    ? "fill-gold-500 text-gold-500"
                                    : "text-gray-300"
                                }
                              />
                            ))}
                          </div>
                        </div>
                        <span className="font-body text-xs text-gray-400">
                          Verified Purchase
                        </span>
                      </div>
                      <p className="font-body text-sm text-gray-600 leading-relaxed">
                        {
                          [
                            "Absolutely stunning piece! The craftsmanship is exceptional and it looks even more beautiful in person.",
                            "Perfect gift for my anniversary. The packaging was luxurious and the jewellery is gorgeous.",
                            "High quality and elegant. Received many compliments. Would highly recommend to everyone.",
                          ][i]
                        }
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="mb-8">
              <p className="section-subtitle">You May Also Like</p>
              <h2 className="section-title">Related Pieces</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <div className="mt-16">
            <div className="mb-8">
              <p className="section-subtitle">Your Journey</p>
              <h2 className="section-title">Recently Viewed</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {recentlyViewed.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
