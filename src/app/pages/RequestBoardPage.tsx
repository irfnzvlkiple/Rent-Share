import { useState } from "react";
import { MessageSquarePlus, Clock, User, Send, ChevronDown, ChevronUp, X } from "lucide-react";

type Response = {
  id: number;
  studentId: string;
  message: string;
  timeAgo: string;
};

type Request = {
  id: number;
  studentId: string;
  message: string;
  timeAgo: string;
  responses: Response[];
  isOwn?: boolean;
};

const INITIAL_REQUESTS: Request[] = [
  {
    id: 1,
    studentId: "2024****23",
    message: "Need a scientific calculator for 3 days (Oct 20-22). Engineering exam coming up! 📐",
    timeAgo: "5 minutes ago",
    responses: [
      { id: 1, studentId: "2023****77", message: "I have a Casio FX-991ES! DM me on WhatsApp 😊", timeAgo: "2 min ago" },
      { id: 2, studentId: "2024****55", message: "I can lend mine, available from Oct 19. Block A.", timeAgo: "1 min ago" },
    ],
  },
  {
    id: 2,
    studentId: "2023****56",
    message: "Looking for Database Systems textbook by Silberschatz. Willing to pay RM5/day. 📚",
    timeAgo: "1 hour ago",
    responses: [
      { id: 1, studentId: "2022****91", message: "I have it! 7th edition, good condition. Contact me.", timeAgo: "45 min ago" },
      { id: 2, studentId: "2024****33", message: "Check the library first floor rack 3!", timeAgo: "30 min ago" },
      { id: 3, studentId: "2023****18", message: "I can rent mine for RM4/day, hostel block B", timeAgo: "15 min ago" },
      { id: 4, studentId: "2024****62", message: "Sold mine last semester sorry 😅", timeAgo: "10 min ago" },
      { id: 5, studentId: "2022****44", message: "PM me, still have it!", timeAgo: "5 min ago" },
    ],
  },
  {
    id: 3,
    studentId: "2024****89",
    message: "Anyone has a portable WiFi router? Need it for group project presentation tomorrow 🛜",
    timeAgo: "2 hours ago",
    responses: [
      { id: 1, studentId: "2023****72", message: "I have a TP-Link pocket router, free to borrow!", timeAgo: "1h 30m ago" },
    ],
  },
  {
    id: 4,
    studentId: "2023****34",
    message: "Need a camera or good smartphone for video recording. Final year project documentation 🎥",
    timeAgo: "3 hours ago",
    responses: [
      { id: 1, studentId: "2024****11", message: "I have a Canon EOS M50, RM15/day.", timeAgo: "2h ago" },
      { id: 2, studentId: "2022****88", message: "My iPhone 14 Pro has great video, RM10/day", timeAgo: "1h ago" },
      { id: 3, studentId: "2024****29", message: "Gopro Hero 10 available, DM me!", timeAgo: "30 min ago" },
    ],
  },
  {
    id: 5,
    studentId: "2024****12",
    message: "Looking for Arduino starter kit. Just for 1 week to complete lab assignment ⚡",
    timeAgo: "5 hours ago",
    responses: [],
  },
];

const AVATAR_COLORS = [
  "linear-gradient(135deg, #059669, #3B82F6)",
  "linear-gradient(135deg, #3B82F6, #8B5CF6)",
  "linear-gradient(135deg, #FBBF24, #F97316)",
  "linear-gradient(135deg, #EC4899, #8B5CF6)",
  "linear-gradient(135deg, #059669, #FBBF24)",
];

export function RequestBoardPage() {
  const [requests, setRequests] = useState<Request[]>(INITIAL_REQUESTS);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [requestText, setRequestText] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [respondingTo, setRespondingTo] = useState<number | null>(null);
  const [responseText, setResponseText] = useState("");

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestText.trim()) return;
    const newRequest: Request = {
      id: Date.now(),
      studentId: "2024****67",
      message: requestText,
      timeAgo: "Just now",
      responses: [],
      isOwn: true,
    };
    setRequests([newRequest, ...requests]);
    setRequestText("");
    setIsCreateOpen(false);
  };

  const handleSubmitResponse = (e: React.FormEvent, requestId: number) => {
    e.preventDefault();
    if (!responseText.trim()) return;
    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              responses: [
                ...r.responses,
                {
                  id: Date.now(),
                  studentId: "2024****67",
                  message: responseText,
                  timeAgo: "Just now",
                },
              ],
            }
          : r
      )
    );
    setResponseText("");
    setRespondingTo(null);
    setExpandedId(requestId);
  };

  return (
    <div className="min-h-screen" style={{ background: "#F9FAFB" }}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)" }}>
              📋
            </div>
            <h1 className="text-3xl font-black text-gray-800">Request Board</h1>
          </div>
          <p className="text-gray-500 ml-13">
            Ask the community for items you need. Fellow students will respond if they can help! 🤝
          </p>
        </div>

        {/* Create Request Button */}
        <button
          onClick={() => setIsCreateOpen(true)}
          className="w-full mb-6 p-4 rounded-2xl font-bold text-white transition-all hover:scale-[1.01] flex items-center justify-center gap-2 shadow-lg"
          style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}
        >
          <MessageSquarePlus className="w-5 h-5" />
          ✍️ Post a New Request
        </button>

        {/* Create Request Modal */}
        {isCreateOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-black text-gray-800">📝 Create a Request</h2>
                <button onClick={() => setIsCreateOpen(false)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                Describe what you need, for how long, and any other details. The community will be notified!
              </p>
              <form onSubmit={handleSubmitRequest}>
                <textarea
                  value={requestText}
                  onChange={(e) => setRequestText(e.target.value)}
                  placeholder="e.g., Need a scientific calculator for 3 days (Oct 20-22). Engineering exam! 📐"
                  className="w-full h-32 p-4 rounded-xl border-2 border-gray-100 focus:border-[#059669] focus:outline-none resize-none transition-all text-sm"
                  style={{ background: "#F9FAFB" }}
                  required
                />
                <div className="flex gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setIsCreateOpen(false)}
                    className="flex-1 h-11 px-4 rounded-xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 h-11 px-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.02]"
                    style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}
                  >
                    <Send className="w-4 h-4" />
                    Post Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Requests Feed */}
        <div className="space-y-4">
          {requests.map((request, idx) => (
            <div
              key={request.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md"
            >
              {request.isOwn && (
                <div className="px-6 py-2 text-xs font-bold text-white" style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
                  ✨ Your Request
                </div>
              )}
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-white font-black text-lg shadow"
                    style={{ background: AVATAR_COLORS[idx % AVATAR_COLORS.length] }}
                  >
                    {request.studentId.slice(0, 2)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-bold text-gray-800">Student {request.studentId}</span>
                      <span className="text-gray-300">•</span>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock className="w-3 h-3" />
                        {request.timeAgo}
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4 leading-relaxed">{request.message}</p>

                    <div className="flex items-center gap-3 flex-wrap">
                      <button
                        onClick={() => {
                          setRespondingTo(respondingTo === request.id ? null : request.id);
                          setResponseText("");
                        }}
                        className="px-4 py-2 rounded-xl text-sm font-bold text-white transition-all hover:scale-[1.02] shadow-sm"
                        style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}
                      >
                        💬 Respond
                      </button>

                      {request.responses.length > 0 && (
                        <button
                          onClick={() => setExpandedId(expandedId === request.id ? null : request.id)}
                          className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:scale-[1.02]"
                          style={{ background: "#EEF2FF", color: "#3B82F6" }}
                        >
                          {expandedId === request.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          {request.responses.length} {request.responses.length === 1 ? "response" : "responses"}
                        </button>
                      )}

                      {request.responses.length === 0 && (
                        <span className="text-xs text-gray-400 italic">No responses yet — be the first!</span>
                      )}
                    </div>

                    {/* Response input */}
                    {respondingTo === request.id && (
                      <form onSubmit={(e) => handleSubmitResponse(e, request.id)} className="mt-4">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={responseText}
                            onChange={(e) => setResponseText(e.target.value)}
                            placeholder="Type your response here..."
                            autoFocus
                            className="flex-1 h-10 px-4 rounded-xl border-2 border-gray-100 focus:border-[#059669] focus:outline-none text-sm transition-all"
                            style={{ background: "#F9FAFB" }}
                            required
                          />
                          <button
                            type="submit"
                            className="h-10 px-4 rounded-xl font-bold text-white flex items-center gap-1 text-sm shadow transition-all hover:scale-[1.02]"
                            style={{ background: "#059669" }}
                          >
                            <Send className="w-3.5 h-3.5" />
                            Send
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Expanded responses */}
                    {expandedId === request.id && request.responses.length > 0 && (
                      <div className="mt-4 space-y-3">
                        <div className="h-px bg-gray-100" />
                        {request.responses.map((resp, rIdx) => (
                          <div key={resp.id} className="flex gap-3 items-start">
                            <div
                              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-xs"
                              style={{ background: AVATAR_COLORS[(rIdx + 2) % AVATAR_COLORS.length] }}
                            >
                              {resp.studentId.slice(0, 2)}
                            </div>
                            <div className="flex-1 bg-gray-50 rounded-xl p-3">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-bold text-gray-700">Student {resp.studentId}</span>
                                <span className="text-xs text-gray-400">{resp.timeAgo}</span>
                              </div>
                              <p className="text-sm text-gray-600">{resp.message}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
