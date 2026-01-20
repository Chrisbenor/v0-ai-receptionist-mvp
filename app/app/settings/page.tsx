"use client"

import { useState } from "react"
import { Check, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SettingsPage() {
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // Business Profile
  const [businessName, setBusinessName] = useState("Acme Corp")
  const [industry, setIndustry] = useState("Home Services")
  const [timezone, setTimezone] = useState("America/New_York")

  // AI Behavior
  const [leadCapture, setLeadCapture] = useState(true)
  const [bookingEnabled, setBookingEnabled] = useState(true)
  const [handoffThreshold, setHandoffThreshold] = useState<"conservative" | "balanced" | "aggressive">("balanced")

  const handleSave = async () => {
    setSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white font-heading">Settings</h1>
        <p className="text-white/60">Configure your AI receptionist behavior</p>
      </div>

      {/* Save Toast */}
      {saved && (
        <div className="fixed bottom-6 right-6 bg-green-500/20 border border-green-500/30 rounded-xl px-4 py-3 flex items-center gap-2 animate-in slide-in-from-bottom-4">
          <Check className="w-4 h-4 text-green-400" />
          <span className="text-green-400 text-sm">Settings saved successfully</span>
        </div>
      )}

      {/* Business Profile */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
        <h3 className="font-semibold text-white">Business Profile</h3>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-white/70">Business name</Label>
            <Input
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="bg-white/5 border-purple-500/30 text-white rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-white/70">Industry</Label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full bg-white/5 border border-purple-500/30 text-white rounded-xl px-4 py-2.5"
            >
              <option value="Home Services" className="bg-[#1a0b2e]">Home Services</option>
              <option value="Professional Services" className="bg-[#1a0b2e]">Professional Services</option>
              <option value="Healthcare" className="bg-[#1a0b2e]">Healthcare</option>
              <option value="Real Estate" className="bg-[#1a0b2e]">Real Estate</option>
              <option value="Retail" className="bg-[#1a0b2e]">Retail</option>
              <option value="Other" className="bg-[#1a0b2e]">Other</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label className="text-white/70">Timezone</Label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full bg-white/5 border border-purple-500/30 text-white rounded-xl px-4 py-2.5"
            >
              <option value="America/New_York" className="bg-[#1a0b2e]">Eastern Time</option>
              <option value="America/Chicago" className="bg-[#1a0b2e]">Central Time</option>
              <option value="America/Denver" className="bg-[#1a0b2e]">Mountain Time</option>
              <option value="America/Los_Angeles" className="bg-[#1a0b2e]">Pacific Time</option>
              <option value="Europe/London" className="bg-[#1a0b2e]">London</option>
            </select>
          </div>
        </div>
      </div>

      {/* AI Behavior */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
        <h3 className="font-semibold text-white">AI Receptionist Behavior</h3>

        <div className="space-y-4">
          {/* Lead Capture Toggle */}
          <div className="flex items-center justify-between p-4 bg-white/[0.02] rounded-xl">
            <div>
              <p className="text-white font-medium">Lead capture</p>
              <p className="text-sm text-white/50">Collect visitor contact information</p>
            </div>
            <button
              onClick={() => setLeadCapture(!leadCapture)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                leadCapture ? "bg-purple-500" : "bg-white/20"
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  leadCapture ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Booking Toggle */}
          <div className="flex items-center justify-between p-4 bg-white/[0.02] rounded-xl">
            <div>
              <p className="text-white font-medium">Appointment booking</p>
              <p className="text-sm text-white/50">Allow AI to schedule appointments</p>
            </div>
            <button
              onClick={() => setBookingEnabled(!bookingEnabled)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                bookingEnabled ? "bg-purple-500" : "bg-white/20"
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  bookingEnabled ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Handoff Threshold */}
          <div className="space-y-3">
            <div>
              <p className="text-white font-medium">Handoff threshold</p>
              <p className="text-sm text-white/50">When should the AI transfer to a human?</p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: "conservative", label: "Conservative", desc: "Handoff quickly" },
                { value: "balanced", label: "Balanced", desc: "Recommended" },
                { value: "aggressive", label: "Aggressive", desc: "AI handles more" },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setHandoffThreshold(option.value as typeof handoffThreshold)}
                  className={`p-3 rounded-xl border text-left transition-colors ${
                    handoffThreshold === option.value
                      ? "border-purple-400 bg-purple-500/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <p className={`text-sm font-medium ${handoffThreshold === option.value ? "text-purple-400" : "text-white"}`}>
                    {option.label}
                  </p>
                  <p className="text-xs text-white/50">{option.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Knowledge Base */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-white">Knowledge Base</h3>
        <p className="text-white/60 text-sm">Train your AI with custom information about your business.</p>
        <div className="bg-white/[0.02] border border-dashed border-white/20 rounded-xl p-8 text-center">
          <p className="text-white/50">Knowledge base editor coming soon</p>
          <p className="text-xs text-white/30 mt-1">Upload documents, add FAQs, and customize responses</p>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={saving}
          className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 px-8"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            "Save changes"
          )}
        </Button>
      </div>
    </div>
  )
}
