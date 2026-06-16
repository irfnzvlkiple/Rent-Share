import { useState } from "react";
import { useParams, Link } from "react-router";
import { MapPin, Star, Phone, MessageCircle, QrCode, ShieldCheck, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

const ITEMS_DB: Record<string, {
  id: number; name: string; price: number; location: string; description: string;
  images: string[]; owner: { name: string; studentId: string; rating: number; itemsShared: number };
  phone: string; category: string; emoji: string;
}> = {
  "1": {
    id: 1, name: "Engineering Calculator (Casio FX-991ES)", price: 5, location: "Block A Hostel",
    description: "Scientific calculator in excellent condition. Perfect for engineering students. All functions working properly. Comes with original case and manual. Great for calculus, statistics, and complex maths!",
    images: [
      "https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1648201637025-1c77b9be3013?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1709880945165-d2208c6ad2ec?w=800&h=600&fit=crop&auto=format",
    ],
    owner: { name: "Ahmad bin Abdullah", studentId: "2024****89", rating: 4.8, itemsShared: 12 },
    phone: "+60 12-345 6789", category: "electronics", emoji: "🔢",
  },
  "2": {
    id: 2, name: "Data Structures & Algorithms Textbook", price: 3, location: "Engineering Faculty",
    description: "Comprehensive textbook covering arrays, linked lists, trees, graphs, sorting, and more. Excellent for CS and Engineering students. 7th edition, minimal highlights, clean condition.",
    images: [
      "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1553729784-e91953dec042?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?w=800&h=600&fit=crop&auto=format",
    ],
    owner: { name: "Sarah Tan", studentId: "2023****56", rating: 5.0, itemsShared: 8 },
    phone: "+60 11-234 5678", category: "books", emoji: "📚",
  },
};

function StarRating({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange?.(star)}
          onMouseEnter={() => onChange && setHovered(star)}
          onMouseLeave={() => onChange && setHovered(0)}
          className={`transition-transform ${onChange ? "hover:scale-125 cursor-pointer" : "cursor-default"}`}
        >
          <Star
            className="w-6 h-6"
            style={{
              fill: star <= (hovered || value) ? "#FBBF24" : "none",
              color: star <= (hovered || value) ? "#FBBF24" : "#D1D5DB",
            }}
          />
        </button>
      ))}
    </div>
  );
}

const SAMPLE_REVIEWS = [
  { id: 1, reviewer: "2023****45", rating: 5, comment: "Calculator was in perfect condition, great lender! 🙌", date: "Oct 2024" },
  { id: 2, reviewer: "2024****12", rating: 4, comment: "Good item, responded fast. Highly recommend!", date: "Sep 2024" },
];

const AVATAR_COLORS = [
  "linear-gradient(135deg, #059669, #3B82F6)",
  "linear-gradient(135deg, #FBBF24, #F97316)",
];

export function ItemDetailsPage() {
  const { id } = useParams();
  const itemId = id || "1";
  const item = ITEMS_DB[itemId] || ITEMS_DB["1"];

  const [activeImg, setActiveImg] = useState(0);
  const [reviews, setReviews] = useState(SAMPLE_REVIEWS);
  const [myRating, setMyRating] = useState(0);
  const [myReview, setMyReview] = useState("");
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handlePrevImg = () => setActiveImg((prev) => (prev - 1 + item.images.length) % item.images.length);
  const handleNextImg = () => setActiveImg((prev) => (prev + 1) % item.images.length);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!myRating || !myReview.trim()) return;
    setReviews([
      { id: Date.now(), reviewer: "2024****67", rating: myRating, comment: myReview, date: "Jun 2026" },
      ...reviews,
    ]);
    setMyRating(0);
    setMyReview("");
    setShowReviewForm(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen" style={{ background: "#F9FAFB" }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Link
          to="/app/browse"
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-[#059669] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to browse
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Image Gallery */}
          <div className="space-y-3">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-gray-100 relative group">
              <img src={item.images[activeImg]} alt={item.name} className="w-full h-full object-cover transition-all duration-300" />
              {item.images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImg}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-white/90 flex items-center justify-center shadow hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft className="w-5 h-5 text-gray-700" />
                  </button>
                  <button
                    onClick={handleNextImg}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-white/90 flex items-center justify-center shadow hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight className="w-5 h-5 text-gray-700" />
                  </button>
                </>
              )}
              <div
                className="absolute top-3 left-3 px-3 py-1 rounded-xl text-xs font-bold text-white"
                style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}
              >
                {item.emoji} {item.category}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {item.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(idx)}
                  className="aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all"
                  style={{ borderColor: activeImg === idx ? "#059669" : "transparent" }}
                >
                  <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-200" />
                </button>
              ))}
            </div>
          </div>

          {/* Item Details */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h1 className="text-2xl font-black text-gray-800 mb-3">{item.emoji} {item.name}</h1>

              <div className="flex items-center gap-4 mb-4 flex-wrap">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-50">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{item.location}</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E8F8F3]">
                  <ShieldCheck className="w-4 h-4" style={{ color: "#059669" }} />
                  <span className="text-sm font-bold" style={{ color: "#059669" }}>Verified Item</span>
                </div>
              </div>

              <div className="mb-5">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black" style={{ color: "#059669" }}>RM{item.price}</span>
                  <span className="text-gray-400">per day</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 mb-4">
                <h3 className="font-bold text-gray-700 mb-2">📝 Description</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>

              {/* Owner */}
              <div className="rounded-2xl p-4 flex items-center gap-3" style={{ background: "#F9FAFB" }}>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-lg shrink-0"
                  style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}
                >
                  {item.owner.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-gray-800 text-sm">{item.owner.name}</div>
                  <div className="text-xs text-gray-400">ID: {item.owner.studentId}</div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <Star className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" />
                    <span className="font-black text-gray-700">{item.owner.rating}</span>
                  </div>
                  <div className="text-xs text-gray-400">{item.owner.itemsShared} items shared</div>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-black text-gray-800 mb-4">📞 Contact Seller</h3>

              <div className="space-y-3 mb-4">
                <a
                  href={`tel:${item.phone}`}
                  className="flex items-center gap-3 p-4 rounded-2xl font-bold text-white transition-all hover:scale-[1.02] shadow"
                  style={{ background: "linear-gradient(135deg, #059669, #34D399)" }}
                >
                  <Phone className="w-5 h-5" />
                  <div className="flex-1">
                    <div className="text-sm font-bold">📞 Call Seller</div>
                    <div className="text-xs opacity-80">{item.phone}</div>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${item.phone.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-2xl font-bold text-white transition-all hover:scale-[1.02] shadow"
                  style={{ background: "linear-gradient(135deg, #3B82F6, #60A5FA)" }}
                >
                  <MessageCircle className="w-5 h-5" />
                  <div className="flex-1">
                    <div className="text-sm font-bold">💬 WhatsApp</div>
                    <div className="text-xs opacity-80">Chat directly</div>
                  </div>
                </a>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <QrCode className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-bold text-gray-600">Payment QR Code</span>
                </div>
                <div className="w-36 aspect-square mx-auto rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-200">
                  <QrCode className="w-16 h-16 text-gray-300" />
                </div>
              </div>

              <div className="mt-4 p-3 rounded-xl text-sm text-center font-bold" style={{ background: "#FFF8E8", color: "#D97706" }}>
                ⚠️ Self-collection only — contact seller to arrange pickup
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-black text-gray-800 flex items-center gap-2">
              ⭐ Reviews ({reviews.length})
            </h2>
            {!submitted && (
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="px-4 py-2 rounded-xl text-sm font-bold text-white shadow transition-all hover:scale-[1.02]"
                style={{ background: "linear-gradient(135deg, #FBBF24, #F97316)" }}
              >
                {showReviewForm ? "✕ Cancel" : "✍️ Leave a Review"}
              </button>
            )}
            {submitted && (
              <span className="px-4 py-2 rounded-xl text-sm font-bold" style={{ background: "#E8F8F3", color: "#059669" }}>
                ✅ Review submitted!
              </span>
            )}
          </div>

          {showReviewForm && (
            <form onSubmit={handleSubmitReview} className="mb-6 p-5 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50">
              <h3 className="font-bold text-gray-700 mb-3">How was your experience?</h3>
              <div className="mb-3">
                <StarRating value={myRating} onChange={setMyRating} />
                {myRating > 0 && (
                  <p className="text-xs text-gray-400 mt-1">
                    {["", "Poor 😕", "Fair 😐", "Good 👍", "Very Good 😊", "Excellent! 🌟"][myRating]}
                  </p>
                )}
              </div>
              <textarea
                value={myReview}
                onChange={(e) => setMyReview(e.target.value)}
                placeholder="Share your experience with this item and lender..."
                className="w-full h-24 p-3 rounded-xl border-2 border-gray-200 focus:border-[#FBBF24] focus:outline-none resize-none text-sm transition-all bg-white"
                required
              />
              <button
                type="submit"
                className="mt-3 px-5 py-2.5 rounded-xl text-sm font-bold text-white shadow transition-all hover:scale-[1.02]"
                style={{ background: "linear-gradient(135deg, #FBBF24, #F97316)" }}
              >
                Submit Review ⭐
              </button>
            </form>
          )}

          <div className="space-y-4">
            {reviews.map((review, idx) => (
              <div key={review.id} className="flex gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0"
                  style={{ background: AVATAR_COLORS[idx % AVATAR_COLORS.length] }}
                >
                  {review.reviewer.slice(0, 2)}
                </div>
                <div className="flex-1 bg-gray-50 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-bold text-gray-700">Student {review.reviewer}</span>
                    <span className="text-xs text-gray-400">{review.date}</span>
                  </div>
                  <div className="mb-2">
                    <StarRating value={review.rating} />
                  </div>
                  <p className="text-sm text-gray-600">{review.comment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
