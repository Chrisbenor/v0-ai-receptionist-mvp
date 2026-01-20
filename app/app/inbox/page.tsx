"use client"

import { useState } from "react"
import { Send, MoreVertical, Phone, Mail, Globe, Clock, User, Bot, ChevronRight, Inbox } from "lucide-react"
import { Button } from "@/components/ui/button"

// Mock data
const mockConversations = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+1 555-0123",
    lastMessage: "I'd like to book an appointment for tomorrow",
    status: "waiting",
    unread: true,
    timestamp: "2 min ago",
    source: "Website Widget",
    intent: "Book appointment",
  },
  {
    id: "2",
    name: "Mike Chen",
    email: "mike.chen@company.com",
    phone: "+1 555-0456",
    lastMessage: "What are your business hours?",
    status: "bot",
    unread: false,
    timestamp: "15 min ago",
    source: "Website Widget",
    intent: "FAQ",
  },
  {
    id: "3",
    name: "Emily Davis",
    email: "emily.d@email.com",
    phone: "+1 555-0789",
    lastMessage: "Thank you, I'll see you then!",
    status: "closed",
    unread: false,
    timestamp: "1 hour ago",
    source: "Website Widget",
    intent: "Book appointment",
  },
]

const mockMessages = [
  { id: "1", role: "assistant", content: "Hi! Welcome to Acme Corp. How can I help you today?", timestamp: "2:30 PM" },
  { id: "2", role: "user", content: "I'd like to book an appointment for tomorrow", timestamp: "2:31 PM" },
  {
    id: "3",
    role: "assistant",
    content: "I'd be happy to help you book an appointment! What time works best for you? We have availability at 10 AM, 2 PM, and 4 PM.",
    timestamp: "2:31 PM",
  },
]

const statusColors: Record<string, { bg: string; text: string; label: string }> = {
  bot: { bg: "bg-blue-500/20", text: "text-blue-400", label: "Bot handling" },
  waiting: { bg: "bg-yellow-500/20", text: "text-yellow-400", label: "Waiting" },
  assigned: { bg: "bg-purple-500/20", text: "text-purple-400", label: "Assigned" },
  closed: { bg: "bg-white/10", text: "text-white/50", label: "Closed" },
}

export default function InboxPage() {
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0])
  const [messageInput, setMessageInput] = useState("")
  const [showLeadPanel, setShowLeadPanel] = useState(true)
  const [handoffMode, setHandoffMode] = useState<"bot" | "human">("bot")

  const handleSendMessage = () => {
    if (!messageInput.trim()) return
    // In production, this would send to the backend
    setMessageInput("")
  }

  return (
    <div className="h-[calc(100vh-7rem)] flex gap-4">
      {/* Conversation List */}
      <div className="w-80 shrink-0 bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col">
        <div className="p-4 border-b border-white/10">
          <h2 className="text-lg font-semibold text-white font-heading">Conversations</h2>
          <p className="text-sm text-white/50">3 active conversations</p>
        </div>

        <div className="flex-1 overflow-y-auto">
          {mockConversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedConversation(conv)}
              className={`w-full p-4 text-left border-b border-white/5 transition-colors ${
                selectedConversation.id === conv.id ? "bg-purple-500/10" : "hover:bg-white/5"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-white text-sm font-semibold shrink-0">
                  {conv.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-medium truncate ${conv.unread ? "text-white" : "text-white/70"}`}>
                      {conv.name}
                    </span>
                    <span className="text-xs text-white/40 shrink-0">{conv.timestamp}</span>
                  </div>
                  <p className={`text-sm truncate ${conv.unread ? "text-white/80" : "text-white/50"}`}>
                    {conv.lastMessage}
                  </p>
                  <div className="mt-1">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${statusColors[conv.status].bg} ${statusColors[conv.status].text}`}
                    >
                      {statusColors[conv.status].label}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Thread */}
      <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-white text-sm font-semibold">
              {selectedConversation.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div>
              <h3 className="font-medium text-white">{selectedConversation.name}</h3>
              <p className="text-sm text-white/50">{selectedConversation.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10 bg-transparent"
            >
              Assign to me
            </Button>

            <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1">
              <button
                onClick={() => setHandoffMode("bot")}
                className={`flex items-center gap-1 px-3 py-1.5 rounded text-sm transition-colors ${
                  handoffMode === "bot" ? "bg-purple-500/20 text-purple-400" : "text-white/50 hover:text-white"
                }`}
              >
                <Bot className="w-4 h-4" />
                Bot
              </button>
              <button
                onClick={() => setHandoffMode("human")}
                className={`flex items-center gap-1 px-3 py-1.5 rounded text-sm transition-colors ${
                  handoffMode === "human" ? "bg-purple-500/20 text-purple-400" : "text-white/50 hover:text-white"
                }`}
              >
                <User className="w-4 h-4" />
                Human
              </button>
            </div>

            <button
              onClick={() => setShowLeadPanel(!showLeadPanel)}
              className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <ChevronRight className={`w-5 h-5 transition-transform ${showLeadPanel ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {mockMessages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                  msg.role === "user"
                    ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white"
                    : "bg-white/10 text-white"
                }`}
              >
                <p className="text-sm">{msg.content}</p>
                <p className={`text-xs mt-1 ${msg.role === "user" ? "text-white/70" : "text-white/40"}`}>
                  {msg.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Composer */}
        <div className="p-4 border-t border-white/10">
          {/* Quick Replies */}
          <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
            {["Thanks for reaching out!", "Let me check on that", "Is there anything else?"].map((reply) => (
              <button
                key={reply}
                onClick={() => setMessageInput(reply)}
                className="shrink-0 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                {reply}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500/50"
            />
            <Button
              onClick={handleSendMessage}
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 px-4"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Lead Panel */}
      {showLeadPanel && (
        <div className="w-72 shrink-0 bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-white/10">
            <h3 className="font-semibold text-white">Lead Info</h3>
          </div>

          <div className="p-4 space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <User className="w-4 h-4 text-white/40" />
                <span className="text-white">{selectedConversation.name}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-white/40" />
                <span className="text-white/70">{selectedConversation.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-white/40" />
                <span className="text-white/70">{selectedConversation.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Globe className="w-4 h-4 text-white/40" />
                <span className="text-white/70">{selectedConversation.source}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="w-4 h-4 text-white/40" />
                <span className="text-white/70">Active {selectedConversation.timestamp}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-white/40 mb-2">Intent</p>
              <span className="inline-flex px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">
                {selectedConversation.intent}
              </span>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full border-purple-500/30 text-white hover:bg-purple-500/10 bg-transparent"
              >
                Create deal
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full border-purple-500/30 text-white hover:bg-purple-500/10 bg-transparent"
              >
                Send email
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
