import { useState } from "react";
import { Star, Package, MessageSquare, Clock, Edit, X, Camera, Check } from "lucide-react";
import { useAuth } from "../context/AuthContext";

type ProfileData = {
  name: string;
  studentId: string;
  faculty: string;
  hostelBlock: string;
  phone: string;
  rating: number;
  totalRatings: number;
  itemsShared: number;
  itemsBorrowed: number;
  joinedDate: string;
};

const UTHM_FACULTIES = [
  "Civil Engineering and Built Environment (FKAAB)",
  "Electrical and Electronic Engineering (FKEE)",
  "Mechanical and Manufacturing Engineering (FKMP)",
  "Technology Management and Business (FPTP)",
  "Technical and Vocational Education (FPTV)",
  "Computer Science and Information Technology (FSKTM)",
  "Applied Sciences and Technology (FAST)",
  "Engineering Technology (FTK)",
];

const UTHM_HOSTELS = [
  "KK1 (Kolej Kediaman 1)", "KK2 (Kolej Kediaman 2)", "KK3 (Kolej Kediaman 3)",
  "KK4 (Kolej Kediaman 4)", "KK5 (Kolej Kediaman 5)", "KK6 (Kolej Kediaman 6)",
  "KK7 (Kolej Kediaman 7)", "KK8 (Kolej Kediaman 8)", "KK9 (Kolej Kediaman 9)",
  "KK10 (Kolej Kediaman 10)", "Off Campus",
];

function StarRating({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5">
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
            className="w-5 h-5"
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

const REVIEWS = [
  { id: 1, reviewer: "2023****45", rating: 5, comment: "Super responsible! Calculator was in perfect condition 🙌", date: "Oct 2024" },
  { id: 2, reviewer: "2024****12", rating: 5, comment: "Very fast to respond, great communication!", date: "Sep 2024" },
  { id: 3, reviewer: "2022****88", rating: 4, comment: "Good lender, item was clean and well kept.", date: "Sep 2024" },
  { id: 4, reviewer: "2024****33", rating: 5, comment: "Recommended! Will borrow again 👍", date: "Aug 2024" },
];

const AVATAR_COLORS = [
  "linear-gradient(135deg, #059669, #3B82F6)",
  "linear-gradient(135deg, #3B82F6, #8B5CF6)",
  "linear-gradient(135deg, #FBBF24, #F97316)",
  "linear-gradient(135deg, #EC4899, #8B5CF6)",
];

export function ProfilePage() {
  const { user, login } = useAuth();
  const initialProfile: ProfileData = {
    name: user?.name || "Student",
    studentId: user?.studentId || "BCXXXXXX",
    faculty: user?.faculty || "Computer Science and Information Technology (FSKTM)",
    hostelBlock: user?.hostelBlock || "KK1",
    phone: user?.phone || "+60 12-000 0000",
    rating: 4.9,
    totalRatings: 24,
    itemsShared: 8,
    itemsBorrowed: 15,
    joinedDate: "March 2024",
  };
  const [profile, setProfile] = useState<ProfileData>(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<ProfileData>(initialProfile);
  const [reviews, setReviews] = useState(REVIEWS);
  const [myRating, setMyRating] = useState(0);
  const [myReview, setMyReview] = useState("");
  const [showReviewForm, setShowReviewForm] = useState(false);

  const myItems = [
    {
      id: 1,
      name: "Engineering Calculator",
      price: 5,
      status: "available",
      image: "https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?w=300&h=200&fit=crop&auto=format",
      emoji: "🔢",
    },
    {
      id: 2,
      name: "Laptop Stand",
      price: 4,
      status: "borrowed",
      image: "https://images.unsplash.com/photo-1625297671662-f073f2a91528?w=300&h=200&fit=crop&auto=format",
      emoji: "💻",
    },
    {
      id: 3,
      name: "Programming Books Set",
      price: 3,
      status: "available",
      image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=300&h=200&fit=crop&auto=format",
      emoji: "📚",
    },
  ];

  const borrowHistory = [
    { id: 1, itemName: "Arduino Starter Kit", borrowedFrom: "Sarah Lee", period: "Oct 10 - Oct 15", status: "returned" },
    { id: 2, itemName: "Camera Canon EOS", borrowedFrom: "Kumar S.", period: "Oct 5 - Oct 8", status: "returned" },
    { id: 3, itemName: "Portable WiFi", borrowedFrom: "Lisa Wong", period: "Oct 18 - Oct 20", status: "active" },
  ];

  const handleSaveProfile = () => {
    setProfile(editForm);
    login({ name: editForm.name, studentId: editForm.studentId, faculty: editForm.faculty, hostelBlock: editForm.hostelBlock, phone: editForm.phone });
    setIsEditing(false);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!myRating || !myReview.trim()) return;
    setReviews([
      {
        id: Date.now(),
        reviewer: "2024****67",
        rating: myRating,
        comment: myReview,
        date: "Jun 2026",
      },
      ...reviews,
    ]);
    setMyRating(0);
    setMyReview("");
    setShowReviewForm(false);
  };

  return (
    <div className="min-h-screen" style={{ background: "#F9FAFB" }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div
          className="rounded-3xl p-8 mb-8 text-white relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #059669 0%, #3B82F6 60%, #8B5CF6 100%)" }}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-8 text-9xl">🎓</div>
          </div>
          <div className="relative flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-4xl font-black text-white border-2 border-white/30">
                  {profile.name.charAt(0)}
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#FBBF24] flex items-center justify-center">
                  <Camera className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-black mb-1">{profile.name}</h1>
                <p className="text-white/80 text-sm mb-1">Student ID: {profile.studentId}</p>
                <p className="text-white/70 text-sm mb-3">{profile.faculty} · {profile.hostelBlock}</p>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-xl">
                    <Star className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" />
                    <span className="font-black">{profile.rating}</span>
                    <span className="text-sm opacity-80">({profile.totalRatings} reviews)</span>
                  </div>
                  <div className="text-sm opacity-80">Member since {profile.joinedDate}</div>
                </div>
              </div>
            </div>
            <button
              onClick={() => { setEditForm(profile); setIsEditing(true); }}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl font-bold text-sm transition-all hover:scale-[1.02] shadow-lg"
              style={{ color: "#059669" }}
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Edit Profile Modal */}
        {isEditing && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-black text-gray-800">✏️ Edit Profile</h2>
                <button onClick={() => setIsEditing(false)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl border-2 border-gray-100 focus:border-[#059669] focus:outline-none transition-all bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Faculty</label>
                  <select
                    value={editForm.faculty}
                    onChange={(e) => setEditForm({ ...editForm, faculty: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl border-2 border-gray-100 focus:border-[#059669] focus:outline-none transition-all bg-gray-50 appearance-none text-sm"
                  >
                    {UTHM_FACULTIES.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Hostel / Kolej Kediaman</label>
                  <select
                    value={editForm.hostelBlock}
                    onChange={(e) => setEditForm({ ...editForm, hostelBlock: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl border-2 border-gray-100 focus:border-[#059669] focus:outline-none transition-all bg-gray-50 appearance-none text-sm"
                  >
                    {UTHM_HOSTELS.map((h) => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Phone Number</label>
                  <input
                    type="text"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl border-2 border-gray-100 focus:border-[#059669] focus:outline-none transition-all bg-gray-50"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setIsEditing(false)} className="flex-1 h-11 rounded-xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200 transition-colors">
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="flex-1 h-11 rounded-xl font-bold text-white flex items-center justify-center gap-2 shadow transition-all hover:scale-[1.02]"
                  style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}
                >
                  <Check className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: "📦", label: "Items Shared", value: profile.itemsShared, color: "#059669", bg: "#E8F8F3" },
            { icon: "🤝", label: "Items Borrowed", value: profile.itemsBorrowed, color: "#3B82F6", bg: "#EFF6FF" },
            { icon: "⭐", label: "Trust Score", value: profile.rating, color: "#FBBF24", bg: "#FFF8E8" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-black mb-1" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-xs font-medium text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* My Uploaded Items */}
          <div>
            <h2 className="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-xl">📦</span> My Uploaded Items
            </h2>
            <div className="space-y-3">
              {myItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex">
                  <div className="w-28 h-28 shrink-0 bg-gray-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 p-4">
                    <h3 className="font-bold text-gray-800 text-sm mb-1">{item.emoji} {item.name}</h3>
                    <div className="flex items-center gap-1 mb-2">
                      <span className="text-base font-black" style={{ color: "#059669" }}>RM{item.price}</span>
                      <span className="text-xs text-gray-400">/day</span>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-bold"
                      style={{
                        background: item.status === "available" ? "#E8F8F3" : "#FFF8E8",
                        color: item.status === "available" ? "#059669" : "#D97706",
                      }}
                    >
                      {item.status === "available" ? "✅ Available" : "📤 Borrowed Out"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Borrow History */}
          <div>
            <h2 className="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-xl">📋</span> Borrow History
            </h2>
            <div className="space-y-3">
              {borrowHistory.map((record) => (
                <div key={record.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-800 text-sm">{record.itemName}</h3>
                      <p className="text-xs text-gray-500">from {record.borrowedFrom}</p>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-bold"
                      style={{
                        background: record.status === "active" ? "#EFF6FF" : "#F3F4F6",
                        color: record.status === "active" ? "#3B82F6" : "#6B7280",
                      }}
                    >
                      {record.status === "active" ? "🔵 Active" : "✓ Returned"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{record.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-gray-800 flex items-center gap-2">
              <span className="text-xl">⭐</span> Reviews ({reviews.length})
            </h2>
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-4 py-2 rounded-xl text-sm font-bold text-white shadow transition-all hover:scale-[1.02]"
              style={{ background: "linear-gradient(135deg, #FBBF24, #F97316)" }}
            >
              {showReviewForm ? "✕ Cancel" : "+ Leave a Review"}
            </button>
          </div>

          {showReviewForm && (
            <form onSubmit={handleSubmitReview} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
              <h3 className="font-bold text-gray-700 mb-3">⭐ Rate this student</h3>
              <div className="mb-3">
                <StarRating value={myRating} onChange={setMyRating} />
                {myRating > 0 && (
                  <p className="text-xs text-gray-400 mt-1">
                    {["", "Poor", "Fair", "Good", "Very Good", "Excellent! 🌟"][myRating]}
                  </p>
                )}
              </div>
              <textarea
                value={myReview}
                onChange={(e) => setMyReview(e.target.value)}
                placeholder="Share your experience borrowing from this student..."
                className="w-full h-24 p-3 rounded-xl border-2 border-gray-100 focus:border-[#FBBF24] focus:outline-none resize-none text-sm transition-all"
                style={{ background: "#F9FAFB" }}
                required
              />
              <button
                type="submit"
                className="mt-3 px-5 py-2 rounded-xl text-sm font-bold text-white shadow transition-all hover:scale-[1.02]"
                style={{ background: "linear-gradient(135deg, #FBBF24, #F97316)" }}
              >
                Submit Review ⭐
              </button>
            </form>
          )}

          <div className="space-y-3">
            {reviews.map((review, idx) => (
              <div key={review.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0"
                    style={{ background: AVATAR_COLORS[idx % AVATAR_COLORS.length] }}
                  >
                    {review.reviewer.slice(0, 2)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-bold text-gray-700">Student {review.reviewer}</span>
                      <span className="text-xs text-gray-400">{review.date}</span>
                    </div>
                    <StarRating value={review.rating} />
                    <p className="text-sm text-gray-600 mt-2">{review.comment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
