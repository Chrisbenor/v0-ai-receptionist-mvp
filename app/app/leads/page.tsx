"use client"

import { useState } from "react"
import { Search, Filter, Download, Mail, Phone, Calendar, Tag, MoreVertical, X, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSearchParams } from "next/navigation"
import Loading from "./loading"

const mockLeads = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+1 555-0123",
    status: "new",
    source: "Website Widget",
    intent: "Book appointment",
    industry: "Home Services",
    createdAt: "2 hours ago",
    tags: ["hot", "appointment"],
  },
  {
    id: "2",
    name: "Mike Chen",
    email: "mike.chen@company.com",
    phone: "+1 555-0456",
    status: "contacted",
    source: "Website Widget",
    intent: "Product inquiry",
    industry: "Professional Services",
    createdAt: "5 hours ago",
    tags: ["follow-up"],
  },
  {
    id: "3",
    name: "Emily Davis",
    email: "emily.d@email.com",
    phone: "+1 555-0789",
    status: "qualified",
    source: "Website Widget",
    intent: "Pricing",
    industry: "Healthcare",
    createdAt: "1 day ago",
    tags: ["qualified", "demo-scheduled"],
  },
  {
    id: "4",
    name: "James Wilson",
    email: "james.w@business.com",
    phone: "+1 555-0321",
    status: "new",
    source: "Website Widget",
    intent: "Support",
    industry: "Real Estate",
    createdAt: "2 days ago",
    tags: [],
  },
]

const statusColors: Record<string, { bg: string; text: string }> = {
  new: { bg: "bg-blue-500/20", text: "text-blue-400" },
  contacted: { bg: "bg-yellow-500/20", text: "text-yellow-400" },
  qualified: { bg: "bg-green-500/20", text: "text-green-400" },
  closed: { bg: "bg-white/10", text: "text-white/50" },
}

export default function LeadsPage() {
  const searchParams = useSearchParams()
  const [selectedLead, setSelectedLead] = useState<(typeof mockLeads)[0] | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string | null>(null)

  const filteredLeads = mockLeads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = !statusFilter || lead.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const exportLeads = () => {
    const data = JSON.stringify(mockLeads, null, 2)
    const blob = new Blob([data], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "leads-export.json"
    a.click()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white font-heading">Leads</h1>
          <p className="text-white/60">Manage and track your captured leads</p>
        </div>

        <Button
          onClick={exportLeads}
          variant="outline"
          className="border-purple-500/30 text-white hover:bg-purple-500/10 bg-transparent"
        >
          <Download className="w-4 h-4 mr-2" />
          Export JSON
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search leads..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500/50"
          />
        </div>

        <div className="flex gap-2">
          {["new", "contacted", "qualified", "closed"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(statusFilter === status ? null : status)}
              className={`px-3 py-2 rounded-lg text-sm capitalize transition-colors ${
                statusFilter === status
                  ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                  : "bg-white/5 text-white/60 border border-white/10 hover:text-white"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Grid */}
      <div className="grid gap-4">
        {filteredLeads.map((lead) => (
          <div
            key={lead.id}
            onClick={() => setSelectedLead(lead)}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/[0.07] cursor-pointer transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-white font-semibold">
                  {lead.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>

                <div>
                  <h3 className="font-medium text-white">{lead.name}</h3>
                  <div className="flex items-center gap-4 mt-1 text-sm text-white/60">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5" />
                      {lead.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5" />
                      {lead.phone}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs capitalize ${statusColors[lead.status].bg} ${statusColors[lead.status].text}`}>
                      {lead.status}
                    </span>
                    <span className="px-2.5 py-1 bg-white/5 rounded-full text-xs text-white/60">{lead.intent}</span>
                    {lead.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 bg-purple-500/10 rounded-full text-xs text-purple-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm text-white/40">{lead.createdAt}</p>
                <p className="text-xs text-white/30 mt-1">{lead.source}</p>
              </div>
            </div>
          </div>
        ))}

        {filteredLeads.length === 0 && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
              <Search className="w-8 h-8 text-white/30" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">No leads found</h3>
            <p className="text-white/60">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Lead Detail Drawer */}
      {selectedLead && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={() => setSelectedLead(null)} />
          <div className="fixed inset-y-0 right-0 w-full max-w-md bg-[#0a0a14] border-l border-white/10 z-50 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white font-heading">Lead Details</h2>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Contact Info */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-white text-xl font-semibold">
                      {selectedLead.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-white">{selectedLead.name}</h3>
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs capitalize ${statusColors[selectedLead.status].bg} ${statusColors[selectedLead.status].text}`}>
                        {selectedLead.status}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 space-y-2">
                    <div className="flex items-center gap-3 text-sm">
                      <Mail className="w-4 h-4 text-white/40" />
                      <span className="text-white/70">{selectedLead.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="w-4 h-4 text-white/40" />
                      <span className="text-white/70">{selectedLead.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Captured Fields */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-white/70">Captured Data</h4>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Intent</span>
                      <span className="text-white">{selectedLead.intent}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Industry</span>
                      <span className="text-white">{selectedLead.industry}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Source</span>
                      <span className="text-white">{selectedLead.source}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Created</span>
                      <span className="text-white">{selectedLead.createdAt}</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-white/70">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedLead.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1.5 bg-purple-500/10 border border-purple-500/30 rounded-full text-sm text-purple-400">
                        {tag}
                      </span>
                    ))}
                    <button className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-white/60 hover:text-white hover:bg-white/10">
                      + Add tag
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2 pt-4 border-t border-white/10">
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700">
                    Create deal
                  </Button>
                  <Button variant="outline" className="w-full border-purple-500/30 text-white hover:bg-purple-500/10 bg-transparent">
                    Send email
                  </Button>
                  <Button variant="outline" className="w-full border-purple-500/30 text-white hover:bg-purple-500/10 bg-transparent">
                    Assign owner
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export function Loading() {
  return null
}
