"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Check, Copy, ChevronRight, Loader2, AlertCircle, CheckCircle } from "lucide-react"

// Stepper Component
function Stepper({ currentStep, steps }: { currentStep: number; steps: string[] }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-12">
      {steps.map((step, index) => (
        <div key={step} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                index < currentStep
                  ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white"
                  : index === currentStep
                    ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white ring-4 ring-purple-500/30"
                    : "bg-white/10 text-white/50"
              }`}
            >
              {index < currentStep ? <Check className="w-5 h-5" /> : index + 1}
            </div>
            <span
              className={`mt-2 text-xs font-medium ${index <= currentStep ? "text-white" : "text-white/50"}`}
            >
              {step}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`w-16 h-0.5 mx-2 mt-[-1rem] ${
                index < currentStep ? "bg-gradient-to-r from-purple-500 to-pink-600" : "bg-white/20"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  )
}

// Industry Card Component
function IndustryCard({
  icon,
  label,
  selected,
  onClick,
}: {
  icon: string
  label: string
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`group relative p-6 bg-gradient-to-br from-white/5 to-white/[0.02] border rounded-2xl transition-all hover:scale-105 active:scale-95 text-left overflow-hidden ${
        selected ? "border-purple-400 ring-2 ring-purple-500/30" : "border-purple-500/30 hover:border-purple-400"
      }`}
    >
      <div
        className={`absolute inset-0 transition-all ${selected ? "bg-gradient-to-br from-purple-600/20 to-pink-600/20" : "bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/10 group-hover:to-pink-600/10"}`}
      />
      <div className="relative flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <span className="font-medium text-white">{label}</span>
        {selected && <Check className="w-5 h-5 text-purple-400 ml-auto" />}
      </div>
    </button>
  )
}

export default function StartFreeTrial() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Step 1: Account
  const [accountData, setAccountData] = useState({
    fullName: "",
    email: "",
    password: "",
    country: "",
    timezone: "",
  })

  // Step 2: Business
  const [businessData, setBusinessData] = useState({
    industry: "",
    primaryGoal: "",
    description: "",
    captureFields: [] as string[],
    calendarProvider: "",
    businessHoursStart: "09:00",
    businessHoursEnd: "17:00",
    bufferTime: "15",
  })

  // Step 3: Billing
  const [selectedPlan, setSelectedPlan] = useState<"starter" | "pro">("starter")
  const [billingData, setBillingData] = useState({
    cardNumber: "",
    expiry: "",
    cvc: "",
    billingAddress: "",
  })

  // Step 4: Install
  const [installStatus, setInstallStatus] = useState<"pending" | "checking" | "success" | "error">("pending")
  const [copied, setCopied] = useState(false)

  const steps = ["Account", "Business", "Billing", "Install"]

  // Auto-detect timezone on mount
  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    setAccountData((prev) => ({ ...prev, timezone: tz }))
  }, [])

  const trialEndDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {}

    if (step === 0) {
      if (!accountData.fullName.trim()) newErrors.fullName = "Full name is required"
      if (!accountData.email.trim()) newErrors.email = "Email is required"
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(accountData.email))
        newErrors.email = "Please enter a valid email"
      if (!accountData.password) newErrors.password = "Password is required"
      else if (accountData.password.length < 8)
        newErrors.password = "Password must be at least 8 characters"
      if (!accountData.country.trim()) newErrors.country = "Country is required"
    }

    if (step === 1) {
      if (!businessData.industry) newErrors.industry = "Please select an industry"
      if (!businessData.primaryGoal) newErrors.primaryGoal = "Please select a primary goal"
    }

    if (step === 2) {
      if (!billingData.cardNumber.trim()) newErrors.cardNumber = "Card number is required"
      if (!billingData.expiry.trim()) newErrors.expiry = "Expiry date is required"
      if (!billingData.cvc.trim()) newErrors.cvc = "CVC is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleContinue = async () => {
    if (!validateStep(currentStep)) return

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800))

    setIsLoading(false)
    setCurrentStep((prev) => prev + 1)
  }

  const handleStartTrial = async () => {
    if (!validateStep(currentStep)) return

    setIsLoading(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsLoading(false)
    setCurrentStep(3) // Move to install step
  }

  const handleVerifyInstallation = async () => {
    setInstallStatus("checking")
    await new Promise((resolve) => setTimeout(resolve, 2000))
    // For demo, randomly succeed or fail
    setInstallStatus(Math.random() > 0.3 ? "success" : "error")
  }

  const copySnippet = () => {
    const snippet = `<script src="https://cdn.aigencee.com/widget.js" data-account="demo123"></script>`
    navigator.clipboard.writeText(snippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const industries = [
    { icon: "🔧", label: "Home Services" },
    { icon: "💼", label: "Professional Services" },
    { icon: "🍽️", label: "Restaurants & Cafes" },
    { icon: "🏥", label: "Clinics & Healthcare" },
    { icon: "🛒", label: "Retail & E-commerce" },
    { icon: "🏠", label: "Real Estate" },
    { icon: "📦", label: "Other" },
  ]

  const goals = [
    { value: "leads", label: "Capture leads" },
    { value: "appointments", label: "Book appointments" },
    { value: "faqs", label: "Answer FAQs + route to team" },
    { value: "all", label: "All of the above" },
  ]

  const captureOptions = [
    { value: "name", label: "Name" },
    { value: "phone", label: "Phone" },
    { value: "email", label: "Email" },
    { value: "reason", label: "Reason" },
    { value: "preferredTime", label: "Preferred time" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#05030D] via-[#12071F] to-[#1A0B2E]">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Image
              src="/aigencee-logo.svg"
              alt="AIGENCEE"
              width={140}
              height={32}
              className="brightness-0 invert h-4 w-28"
            />
          </Link>
          <Link href="/login" className="text-sm text-white/60 hover:text-white transition-colors">
            Already have an account? Log in
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <Stepper currentStep={currentStep} steps={steps} />

        {/* Step 1: Account */}
        {currentStep === 0 && (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-white font-heading">Create your account</h1>
              <p className="text-white/60">We'll send setup updates to this email.</p>
            </div>

            <div className="bg-white/5 border border-purple-500/30 rounded-2xl p-8 space-y-6 backdrop-blur-sm">
              {Object.keys(errors).length > 0 && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-red-400">Please check the highlighted fields.</p>
                </div>
              )}

              <div className="space-y-2">
                <Label className="text-white/90">Full name</Label>
                <Input
                  value={accountData.fullName}
                  onChange={(e) => setAccountData({ ...accountData, fullName: e.target.value })}
                  className={`bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 rounded-xl ${errors.fullName ? "border-red-500" : ""}`}
                  placeholder="John Doe"
                />
                {errors.fullName && <p className="text-xs text-red-400">{errors.fullName}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-white/90">Work email</Label>
                <Input
                  type="email"
                  value={accountData.email}
                  onChange={(e) => setAccountData({ ...accountData, email: e.target.value })}
                  className={`bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 rounded-xl ${errors.email ? "border-red-500" : ""}`}
                  placeholder="john@company.com"
                />
                {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-white/90">Password</Label>
                <Input
                  type="password"
                  value={accountData.password}
                  onChange={(e) => setAccountData({ ...accountData, password: e.target.value })}
                  className={`bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 rounded-xl ${errors.password ? "border-red-500" : ""}`}
                  placeholder="At least 8 characters"
                />
                {errors.password && <p className="text-xs text-red-400">{errors.password}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white/90">Country</Label>
                  <select
                    value={accountData.country}
                    onChange={(e) => setAccountData({ ...accountData, country: e.target.value })}
                    className={`w-full bg-white/5 border border-purple-500/30 text-white rounded-xl px-4 py-3 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 ${errors.country ? "border-red-500" : ""}`}
                  >
                    <option value="" className="bg-[#1a0b2e]">Select country</option>
                    <option value="US" className="bg-[#1a0b2e]">United States</option>
                    <option value="CA" className="bg-[#1a0b2e]">Canada</option>
                    <option value="UK" className="bg-[#1a0b2e]">United Kingdom</option>
                    <option value="AU" className="bg-[#1a0b2e]">Australia</option>
                    <option value="MX" className="bg-[#1a0b2e]">Mexico</option>
                    <option value="CO" className="bg-[#1a0b2e]">Colombia</option>
                    <option value="OTHER" className="bg-[#1a0b2e]">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/90">Timezone</Label>
                  <select
                    value={accountData.timezone}
                    onChange={(e) => setAccountData({ ...accountData, timezone: e.target.value })}
                    className="w-full bg-white/5 border border-purple-500/30 text-white rounded-xl px-4 py-3 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20"
                  >
                    <option value="America/New_York" className="bg-[#1a0b2e]">Eastern Time</option>
                    <option value="America/Chicago" className="bg-[#1a0b2e]">Central Time</option>
                    <option value="America/Denver" className="bg-[#1a0b2e]">Mountain Time</option>
                    <option value="America/Los_Angeles" className="bg-[#1a0b2e]">Pacific Time</option>
                    <option value="America/Bogota" className="bg-[#1a0b2e]">Colombia Time</option>
                    <option value="Europe/London" className="bg-[#1a0b2e]">London</option>
                  </select>
                </div>
              </div>

              <Button
                onClick={handleContinue}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-purple-900/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Continue
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Business */}
        {currentStep === 1 && (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-white font-heading">Set up your AI receptionist</h1>
              <p className="text-white/60">Everything you enter becomes structured data for automations.</p>
            </div>

            <div className="bg-white/5 border border-purple-500/30 rounded-2xl p-8 space-y-8 backdrop-blur-sm">
              {/* Industry Selection */}
              <div className="space-y-4">
                <Label className="text-white/90 text-lg font-medium">What industry are you in?</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {industries.map((ind) => (
                    <IndustryCard
                      key={ind.label}
                      icon={ind.icon}
                      label={ind.label}
                      selected={businessData.industry === ind.label}
                      onClick={() => setBusinessData({ ...businessData, industry: ind.label })}
                    />
                  ))}
                </div>
                {errors.industry && <p className="text-xs text-red-400">{errors.industry}</p>}
              </div>

              {/* Primary Goal */}
              <div className="space-y-4">
                <Label className="text-white/90 text-lg font-medium">Primary goal</Label>
                <div className="space-y-2">
                  {goals.map((goal) => (
                    <button
                      key={goal.value}
                      onClick={() => setBusinessData({ ...businessData, primaryGoal: goal.value })}
                      className={`w-full p-4 rounded-xl border text-left transition-all ${
                        businessData.primaryGoal === goal.value
                          ? "border-purple-400 bg-purple-500/10"
                          : "border-purple-500/30 bg-white/5 hover:border-purple-400/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            businessData.primaryGoal === goal.value
                              ? "border-purple-400 bg-purple-500"
                              : "border-white/30"
                          }`}
                        >
                          {businessData.primaryGoal === goal.value && (
                            <div className="w-2 h-2 rounded-full bg-white" />
                          )}
                        </div>
                        <span className="text-white">{goal.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
                {errors.primaryGoal && <p className="text-xs text-red-400">{errors.primaryGoal}</p>}
              </div>

              {/* Business Description */}
              <div className="space-y-2">
                <Label className="text-white/90">What do you do?</Label>
                <textarea
                  value={businessData.description}
                  onChange={(e) => setBusinessData({ ...businessData, description: e.target.value })}
                  className="w-full bg-white/5 border border-purple-500/30 text-white placeholder:text-white/40 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 rounded-xl p-4 min-h-[100px] resize-none"
                  placeholder="We help homeowners fix plumbing issues in under 24h..."
                />
              </div>

              {/* Lead Capture Fields */}
              <div className="space-y-4">
                <Label className="text-white/90 text-lg font-medium">What info should we capture?</Label>
                <div className="flex flex-wrap gap-3">
                  {captureOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        const newFields = businessData.captureFields.includes(opt.value)
                          ? businessData.captureFields.filter((f) => f !== opt.value)
                          : [...businessData.captureFields, opt.value]
                        setBusinessData({ ...businessData, captureFields: newFields })
                      }}
                      className={`px-4 py-2 rounded-full border transition-all ${
                        businessData.captureFields.includes(opt.value)
                          ? "border-purple-400 bg-purple-500/20 text-white"
                          : "border-purple-500/30 bg-white/5 text-white/70 hover:border-purple-400/50"
                      }`}
                    >
                      {businessData.captureFields.includes(opt.value) && <Check className="w-4 h-4 inline mr-1" />}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Booking Settings (conditional) */}
              {(businessData.primaryGoal === "appointments" || businessData.primaryGoal === "all") && (
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <Label className="text-white/90 text-lg font-medium">Booking settings</Label>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-white/70 text-sm">Calendar provider</Label>
                      <select
                        value={businessData.calendarProvider}
                        onChange={(e) => setBusinessData({ ...businessData, calendarProvider: e.target.value })}
                        className="w-full bg-white/5 border border-purple-500/30 text-white rounded-xl px-4 py-3"
                      >
                        <option value="" className="bg-[#1a0b2e]">Select provider</option>
                        <option value="google" className="bg-[#1a0b2e]">Google Calendar</option>
                        <option value="outlook" className="bg-[#1a0b2e]">Outlook</option>
                        <option value="calendly" className="bg-[#1a0b2e]">Calendly</option>
                        <option value="later" className="bg-[#1a0b2e]">Set up later</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white/70 text-sm">Buffer time</Label>
                      <select
                        value={businessData.bufferTime}
                        onChange={(e) => setBusinessData({ ...businessData, bufferTime: e.target.value })}
                        className="w-full bg-white/5 border border-purple-500/30 text-white rounded-xl px-4 py-3"
                      >
                        <option value="15" className="bg-[#1a0b2e]">15 minutes</option>
                        <option value="30" className="bg-[#1a0b2e]">30 minutes</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-white/70 text-sm">Business hours start</Label>
                      <Input
                        type="time"
                        value={businessData.businessHoursStart}
                        onChange={(e) => setBusinessData({ ...businessData, businessHoursStart: e.target.value })}
                        className="bg-white/5 border-purple-500/30 text-white rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-white/70 text-sm">Business hours end</Label>
                      <Input
                        type="time"
                        value={businessData.businessHoursEnd}
                        onChange={(e) => setBusinessData({ ...businessData, businessHoursEnd: e.target.value })}
                        className="bg-white/5 border-purple-500/30 text-white rounded-xl"
                      />
                    </div>
                  </div>
                </div>
              )}

              <Button
                onClick={handleContinue}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-purple-900/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    Continue
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Billing */}
        {currentStep === 2 && (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-white font-heading">Start your 7-day free trial</h1>
              <p className="text-white/60">Card required — you won't be charged today.</p>
            </div>

            <div className="bg-white/5 border border-purple-500/30 rounded-2xl p-8 space-y-6 backdrop-blur-sm">
              {/* Plan Selection */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setSelectedPlan("starter")}
                  className={`p-6 rounded-xl border text-left transition-all ${
                    selectedPlan === "starter"
                      ? "border-purple-400 bg-purple-500/10"
                      : "border-purple-500/30 bg-white/5 hover:border-purple-400/50"
                  }`}
                >
                  <div className="text-lg font-semibold text-white">Starter</div>
                  <div className="text-3xl font-bold text-white mt-2">
                    $99<span className="text-base font-normal text-white/60">/mo</span>
                  </div>
                  <div className="text-sm text-white/60 mt-2">Perfect for small businesses</div>
                </button>

                <button
                  onClick={() => setSelectedPlan("pro")}
                  className={`p-6 rounded-xl border text-left transition-all relative ${
                    selectedPlan === "pro"
                      ? "border-purple-400 bg-purple-500/10"
                      : "border-purple-500/30 bg-white/5 hover:border-purple-400/50"
                  }`}
                >
                  <div className="absolute -top-3 left-4 px-2 py-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full text-xs font-semibold text-white">
                    Most Popular
                  </div>
                  <div className="text-lg font-semibold text-white">Pro</div>
                  <div className="text-3xl font-bold text-white mt-2">
                    $199<span className="text-base font-normal text-white/60">/mo</span>
                  </div>
                  <div className="text-sm text-white/60 mt-2">For growing teams</div>
                </button>
              </div>

              <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl p-4">
                <p className="text-sm text-white/80">
                  <span className="font-semibold text-purple-400">Trial ends on {trialEndDate}</span> — Cancel
                  anytime before then and you won't be charged.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white/90">Card number</Label>
                  <Input
                    value={billingData.cardNumber}
                    onChange={(e) => setBillingData({ ...billingData, cardNumber: e.target.value })}
                    className={`bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 rounded-xl ${errors.cardNumber ? "border-red-500" : ""}`}
                    placeholder="1234 5678 9012 3456"
                  />
                  {errors.cardNumber && <p className="text-xs text-red-400">{errors.cardNumber}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-white/90">Expiry</Label>
                    <Input
                      value={billingData.expiry}
                      onChange={(e) => setBillingData({ ...billingData, expiry: e.target.value })}
                      className={`bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 rounded-xl ${errors.expiry ? "border-red-500" : ""}`}
                      placeholder="MM/YY"
                    />
                    {errors.expiry && <p className="text-xs text-red-400">{errors.expiry}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white/90">CVC</Label>
                    <Input
                      value={billingData.cvc}
                      onChange={(e) => setBillingData({ ...billingData, cvc: e.target.value })}
                      className={`bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 rounded-xl ${errors.cvc ? "border-red-500" : ""}`}
                      placeholder="123"
                    />
                    {errors.cvc && <p className="text-xs text-red-400">{errors.cvc}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/90">Billing address</Label>
                  <Input
                    value={billingData.billingAddress}
                    onChange={(e) => setBillingData({ ...billingData, billingAddress: e.target.value })}
                    className="bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 rounded-xl"
                    placeholder="123 Main St, City, State, ZIP"
                  />
                </div>
              </div>

              <Button
                onClick={handleStartTrial}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-purple-900/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Starting your trial...
                  </>
                ) : (
                  "Start Free Trial"
                )}
              </Button>

              <p className="text-xs text-white/50 text-center">
                By starting your trial, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        )}

        {/* Step 4: Install */}
        {currentStep === 3 && (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-white font-heading">Install the AI receptionist</h1>
              <p className="text-white/60">Add the widget to your website to start receiving messages.</p>
            </div>

            <div className="bg-white/5 border border-purple-500/30 rounded-2xl p-8 space-y-6 backdrop-blur-sm">
              {/* Installation Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
                {["Copy snippet", "WordPress", "Shopify", "Webflow", "Send to developer"].map((tab, i) => (
                  <button
                    key={tab}
                    className={`px-4 py-2 rounded-lg text-sm transition-all ${
                      i === 0
                        ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Snippet Card */}
              <div className="bg-[#0a0a1a] border border-white/10 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-white/50 font-mono">HTML</span>
                  <button
                    onClick={copySnippet}
                    className="flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
                <pre className="text-sm text-white/80 font-mono overflow-x-auto">
                  {`<script src="https://cdn.aigencee.com/widget.js" 
  data-account="demo123">
</script>`}
                </pre>
              </div>

              <p className="text-sm text-white/60">
                {"Paste this code before the closing </body> tag on your website."}
              </p>

              {/* Verify Installation */}
              <div className="space-y-4">
                <Button
                  onClick={handleVerifyInstallation}
                  disabled={installStatus === "checking"}
                  variant="outline"
                  className="w-full border-purple-500/30 text-white hover:bg-purple-500/10 py-6 rounded-xl bg-transparent"
                >
                  {installStatus === "checking" ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Checking your site...
                    </>
                  ) : (
                    "Verify installation"
                  )}
                </Button>

                {installStatus === "success" && (
                  <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <p className="text-sm text-green-400">Installed! Your AI receptionist is live.</p>
                  </div>
                )}

                {installStatus === "error" && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-red-400">
                      {"We couldn't detect the widget. Make sure it's placed before </body>."}
                    </p>
                  </div>
                )}
              </div>

              <Button
                onClick={() => router.push("/app/inbox")}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-purple-900/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Open Dashboard
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
