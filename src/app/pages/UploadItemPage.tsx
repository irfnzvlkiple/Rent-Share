import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { Upload, QrCode, X, Plus, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const UTHM_LOCATIONS = [
  "KK1 (Kolej Kediaman 1)",
  "KK2 (Kolej Kediaman 2)",
  "KK3 (Kolej Kediaman 3)",
  "KK4 (Kolej Kediaman 4)",
  "KK5 (Kolej Kediaman 5)",
  "KK6 (Kolej Kediaman 6)",
  "KK7 (Kolej Kediaman 7)",
  "KK8 (Kolej Kediaman 8)",
  "KK9 (Kolej Kediaman 9)",
  "KK10 (Kolej Kediaman 10)",
  "PTTA (Library)",
  "FKAAB Building",
  "FKEE Building",
  "FKMP Building",
  "FPTP Building",
  "FPTV Building",
  "FSKTM Building",
  "FAST Building",
  "FTK Building",
  "Blok B1/B2",
  "Blok B6/B7/B8",
  "Blok C11",
  "Blok C12",
  "Blok E14/E15",
  "DTC (Main Hall)",
  "Pusat Kesihatan (Clinic)",
  "Sports Complex",
];

export function UploadItemPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    location: user?.hostelBlock || "",
    contactNumber: user?.phone || "",
    condition: "good",
  });
  const [images, setImages] = useState<string[]>([]);
  const [qrImage, setQrImage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const qrInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      if (images.length >= 5) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImages((prev) => prev.length < 5 ? [...prev, ev.target?.result as string] : prev);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const handleQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setQrImage(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const removeImage = (idx: number) => setImages((prev) => prev.filter((_, i) => i !== idx));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate("/app/profile"), 2200);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#F9FAFB" }}>
        <div className="text-center">
          <div className="w-24 h-24 rounded-full bg-[#059669]/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-12 h-12 text-[#059669]" />
          </div>
          <h2 className="text-2xl font-black text-gray-800 mb-2">Item Uploaded! 🎉</h2>
          <p className="text-gray-400">Your item is now visible to UTHM students</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#F9FAFB" }}>
      {/* Header banner */}
      <div className="py-6 px-4" style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-black text-white mb-1">📤 Upload Item</h1>
          <p className="text-white/80 text-sm">Share your items with fellow UTHM students and earn while helping 🤝</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Image Upload Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <label className="block text-sm font-black text-gray-700 mb-3">
              📸 Item Photos <span className="text-gray-400 font-normal text-xs">(up to 5 photos)</span>
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-3">
              {images.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 group">
                  <img src={img} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removeImage(idx)}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="w-3 h-3 text-white" />
                  </button>
                  {idx === 0 && (
                    <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-bold text-white"
                      style={{ background: "#059669" }}>MAIN</div>
                  )}
                </div>
              ))}
              {images.length < 5 && (
                <button type="button" onClick={() => fileInputRef.current?.click()}
                  className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-1 hover:border-[#059669] hover:bg-[#059669]/5 transition-all cursor-pointer">
                  <Plus className="w-6 h-6 text-gray-300" />
                  <span className="text-[10px] text-gray-400 font-bold">Add Photo</span>
                </button>
              )}
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
            {images.length === 0 && (
              <button type="button" onClick={() => fileInputRef.current?.click()}
                className="w-full py-8 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-[#059669] hover:bg-[#059669]/5 transition-all">
                <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-2xl">📷</div>
                <p className="text-sm font-bold text-gray-500">Click to upload photos</p>
                <p className="text-xs text-gray-400">PNG, JPG up to 5MB each</p>
              </button>
            )}
          </div>

          {/* Item Details */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-black text-gray-700 mb-4">📝 Item Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Item Name *</label>
                <input name="name" type="text" value={formData.name} onChange={handleChange}
                  placeholder="e.g., Engineering Calculator Casio FX-991ES"
                  className="w-full h-11 px-4 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm"
                  required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Category *</label>
                  <select name="category" value={formData.category} onChange={handleChange}
                    className="w-full h-11 px-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm appearance-none"
                    required>
                    <option value="">Select...</option>
                    <option value="books">📚 Books & Notes</option>
                    <option value="electronics">💻 Electronics</option>
                    <option value="tools">🔧 Tools & Equipment</option>
                    <option value="stationery">🖊️ Stationery</option>
                    <option value="cameras">📷 Cameras</option>
                    <option value="components">⚡ Electronic Components</option>
                    <option value="sports">⚽ Sports Equipment</option>
                    <option value="other">📦 Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Price (RM/day) *</label>
                  <input name="price" type="number" min="1" step="0.50" value={formData.price} onChange={handleChange}
                    placeholder="e.g., 5"
                    className="w-full h-11 px-4 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm"
                    required />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Condition *</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: "new", label: "🌟 Like New" },
                    { value: "good", label: "👍 Good" },
                    { value: "fair", label: "👌 Fair" },
                  ].map((opt) => (
                    <label key={opt.value} className="cursor-pointer">
                      <input type="radio" name="condition" value={opt.value}
                        checked={formData.condition === opt.value}
                        onChange={handleChange} className="sr-only" />
                      <div className="h-10 rounded-xl flex items-center justify-center text-xs font-bold border-2 transition-all"
                        style={{
                          borderColor: formData.condition === opt.value ? "#059669" : "#E5E7EB",
                          background: formData.condition === opt.value ? "#E8F8F3" : "white",
                          color: formData.condition === opt.value ? "#059669" : "#6B7280",
                        }}>
                        {opt.label}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Description *</label>
                <textarea name="description" value={formData.description} onChange={handleChange}
                  placeholder="Describe the item's condition, features, and any important details for borrowers..."
                  className="w-full h-28 p-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none resize-none transition-all text-sm"
                  required />
              </div>
            </div>
          </div>

          {/* Location & Contact */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-black text-gray-700 mb-4">📍 Location & Contact</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Pickup Location *</label>
                <select name="location" value={formData.location} onChange={handleChange}
                  className="w-full h-11 px-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm appearance-none"
                  required>
                  <option value="">Select location...</option>
                  {UTHM_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Contact Number *</label>
                <input name="contactNumber" type="tel" value={formData.contactNumber} onChange={handleChange}
                  placeholder="+60 12-345 6789"
                  className="w-full h-11 px-4 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm"
                  required />
              </div>
            </div>
          </div>

          {/* QR Code Upload */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-black text-gray-700 mb-3">💳 Payment QR Code <span className="text-gray-400 font-normal text-xs">(Optional)</span></h3>
            <input ref={qrInputRef} type="file" accept="image/*" className="hidden" onChange={handleQrUpload} />
            {qrImage ? (
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-[#059669]">
                  <img src={qrImage} alt="QR Code" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#059669] mb-1">✅ QR Code uploaded!</p>
                  <button type="button" onClick={() => { setQrImage(null); if (qrInputRef.current) qrInputRef.current.value = ""; }}
                    className="text-xs text-red-500 hover:underline">Remove</button>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => qrInputRef.current?.click()}
                className="w-full py-6 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center gap-2 hover:border-[#059669] hover:bg-[#059669]/5 transition-all">
                <QrCode className="w-8 h-8 text-gray-300" />
                <p className="text-sm font-bold text-gray-500">Upload payment QR code</p>
                <p className="text-xs text-gray-400">DuitNow, Touch 'n Go, etc.</p>
              </button>
            )}
          </div>

          {/* Reminder */}
          <div className="p-4 rounded-2xl border border-amber-200" style={{ background: "#FFF8E8" }}>
            <h4 className="font-bold text-amber-700 text-sm mb-1">⚠️ Important Reminders</h4>
            <ul className="text-xs text-amber-600 space-y-0.5">
              <li>• Only share items you own and can lend safely</li>
              <li>• Self-collection only at UTHM campus — no delivery</li>
              <li>• Borrowers will contact you directly via phone/WhatsApp</li>
              <li>• Set a fair price based on item value and condition</li>
            </ul>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pb-4">
            <button type="button" onClick={() => navigate("/app")}
              className="flex-1 h-12 rounded-xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200 transition-colors">
              Cancel
            </button>
            <button type="submit"
              className="flex-1 h-12 rounded-xl font-bold text-white flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-[1.02]"
              style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
              <Upload className="w-5 h-5" /> Upload Item 🚀
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
