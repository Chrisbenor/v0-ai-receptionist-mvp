"use client"

import { useState } from "react"
import { Plus, MoreVertical, Mail, Shield, Trash2, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const mockTeamMembers = [
  {
    id: "1",
    name: "John Owner",
    email: "john@company.com",
    role: "owner",
    avatar: null,
    status: "active",
    lastActive: "Now",
  },
  {
    id: "2",
    name: "Sarah Admin",
    email: "sarah@company.com",
    role: "admin",
    avatar: null,
    status: "active",
    lastActive: "2 hours ago",
  },
  {
    id: "3",
    name: "Mike Member",
    email: "mike@company.com",
    role: "member",
    avatar: null,
    status: "active",
    lastActive: "1 day ago",
  },
  {
    id: "4",
    name: "Pending User",
    email: "pending@company.com",
    role: "member",
    avatar: null,
    status: "pending",
    lastActive: "—",
  },
]

const roleDescriptions: Record<string, string> = {
  owner: "Full access, billing management",
  admin: "Full access except billing",
  member: "View and respond to conversations",
}

export default function TeamPage() {
  const [members, setMembers] = useState(mockTeamMembers)
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState("member")
  const [inviting, setInviting] = useState(false)
  const [showActions, setShowActions] = useState<string | null>(null)

  const handleInvite = async () => {
    if (!inviteEmail.trim()) return

    setInviting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setMembers([
      ...members,
      {
        id: String(Date.now()),
        name: inviteEmail.split("@")[0],
        email: inviteEmail,
        role: inviteRole,
        avatar: null,
        status: "pending",
        lastActive: "—",
      },
    ])

    setInviting(false)
    setShowInviteModal(false)
    setInviteEmail("")
    setInviteRole("member")
  }

  const handleRemove = (id: string) => {
    setMembers(members.filter((m) => m.id !== id))
    setShowActions(null)
  }

  const handleChangeRole = (id: string, newRole: string) => {
    setMembers(members.map((m) => (m.id === id ? { ...m, role: newRole } : m)))
    setShowActions(null)
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white font-heading">Team</h1>
          <p className="text-white/60">Manage who has access to your account</p>
        </div>

        <Button
          onClick={() => setShowInviteModal(true)}
          className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Invite member
        </Button>
      </div>

      {/* Team Members */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-white/10">
          <p className="text-sm text-white/60">{members.length} team members</p>
        </div>

        <div className="divide-y divide-white/10">
          {members.map((member) => (
            <div key={member.id} className="p-4 flex items-center justify-between hover:bg-white/[0.02]">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-white text-sm font-semibold">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">{member.name}</span>
                    {member.status === "pending" && (
                      <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 rounded-full text-xs">
                        Pending
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-white/50">{member.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-white/40" />
                    <span className="text-sm text-white/70 capitalize">{member.role}</span>
                  </div>
                  <p className="text-xs text-white/40">{member.lastActive}</p>
                </div>

                <div className="relative">
                  <button
                    onClick={() => setShowActions(showActions === member.id ? null : member.id)}
                    className="p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-lg"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {showActions === member.id && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={() => setShowActions(null)} />
                      <div className="absolute right-0 top-full mt-1 w-48 bg-[#1a0b2e] border border-white/10 rounded-xl shadow-xl z-40 py-1">
                        {member.role !== "owner" && (
                          <>
                            <button
                              onClick={() => handleChangeRole(member.id, "admin")}
                              className={`w-full px-4 py-2 text-left text-sm hover:bg-white/5 ${
                                member.role === "admin" ? "text-purple-400" : "text-white/70"
                              }`}
                            >
                              Make admin
                            </button>
                            <button
                              onClick={() => handleChangeRole(member.id, "member")}
                              className={`w-full px-4 py-2 text-left text-sm hover:bg-white/5 ${
                                member.role === "member" ? "text-purple-400" : "text-white/70"
                              }`}
                            >
                              Make member
                            </button>
                            <div className="border-t border-white/10 my-1" />
                            <button
                              onClick={() => handleRemove(member.id)}
                              className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2"
                            >
                              <Trash2 className="w-4 h-4" />
                              Remove
                            </button>
                          </>
                        )}
                        {member.role === "owner" && (
                          <p className="px-4 py-2 text-sm text-white/40">Owner cannot be modified</p>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Roles Explanation */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-white">Role permissions</h3>
        <div className="space-y-3">
          {Object.entries(roleDescriptions).map(([role, description]) => (
            <div key={role} className="flex items-center gap-3">
              <div className="w-20">
                <span className="text-sm text-white capitalize">{role}</span>
              </div>
              <span className="text-sm text-white/50">{description}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={() => setShowInviteModal(false)} />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="bg-[#0a0a14] border border-white/10 rounded-2xl p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Invite team member</h3>
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white/70">Email address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <Input
                      type="email"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      placeholder="colleague@company.com"
                      className="pl-10 bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/70">Role</Label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="w-full bg-white/5 border border-purple-500/30 text-white rounded-xl px-4 py-2.5"
                  >
                    <option value="member" className="bg-[#1a0b2e]">Member</option>
                    <option value="admin" className="bg-[#1a0b2e]">Admin</option>
                  </select>
                  <p className="text-xs text-white/40">{roleDescriptions[inviteRole]}</p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                  onClick={() => setShowInviteModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleInvite}
                  disabled={!inviteEmail.trim() || inviting}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
                >
                  {inviting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send invite"
                  )}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
