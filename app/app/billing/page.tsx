"use client"

import { useState } from "react"
import { Check, CreditCard, Calendar, AlertCircle, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: 29,
    description: "Perfect for small businesses",
    features: ["1,000 conversations/mo", "Lead capture", "Email notifications", "Basic analytics"],
    popular: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 79,
    description: "For growing teams",
    features: [
      "10,000 conversations/mo",
      "Priority support",
      "CRM integrations",
      "Advanced analytics",
      "Custom branding",
    ],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 199,
    description: "For large organizations",
    features: [
      "Unlimited conversations",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee",
      "Multi-team access",
      "API access",
    ],
    popular: false,
  },
]

const invoices = [
  { id: "inv_001", date: "Jan 15, 2024", amount: 79, status: "paid" },
  { id: "inv_002", date: "Dec 15, 2023", amount: 79, status: "paid" },
  { id: "inv_003", date: "Nov 15, 2023", amount: 79, status: "paid" },
]

export default function BillingPage() {
  const [currentPlan] = useState("pro")
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const trialDaysLeft = 7

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white font-heading">Billing</h1>
        <p className="text-white/60">Manage your subscription and billing details</p>
      </div>

      {/* Trial Banner */}
      {trialDaysLeft > 0 && (
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="font-semibold text-white">{trialDaysLeft} days left in your free trial</p>
              <p className="text-white/60 text-sm">Upgrade now to continue using all features</p>
            </div>
          </div>
          <Button className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700">
            Upgrade now
          </Button>
        </div>
      )}

      {/* Current Plan */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/50 text-sm">Current plan</p>
            <p className="text-xl font-semibold text-white">
              {plans.find((p) => p.id === currentPlan)?.name || "Free Trial"}
            </p>
          </div>
          <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">Active</span>
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <CreditCard className="w-4 h-4" />
            <span>Visa ending in 4242</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-purple-500/30 text-white hover:bg-purple-500/10 bg-transparent"
          >
            Update payment method
          </Button>
        </div>
      </div>

      {/* Plans */}
      <div className="space-y-4">
        <h3 className="font-semibold text-white">Available Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white/5 border rounded-2xl p-6 transition-colors ${
                plan.id === currentPlan ? "border-purple-500" : "border-white/10 hover:border-white/20"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full text-xs font-medium text-white">
                  Most popular
                </span>
              )}

              <div className="text-center mb-4">
                <h4 className="text-lg font-semibold text-white">{plan.name}</h4>
                <p className="text-sm text-white/50">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-white">${plan.price}</span>
                  <span className="text-white/50">/mo</span>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-white/70">
                    <Check className="w-4 h-4 text-purple-400 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.id === currentPlan ? "outline" : "default"}
                className={`w-full ${
                  plan.id === currentPlan
                    ? "border-purple-500/30 text-white bg-transparent"
                    : "bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
                }`}
                disabled={plan.id === currentPlan}
                onClick={() => {
                  setSelectedPlan(plan.id)
                  setShowUpgradeModal(true)
                }}
              >
                {plan.id === currentPlan ? "Current plan" : "Upgrade"}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Usage */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-white">Usage this month</h3>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-white/70">Conversations</span>
              <span className="text-white">4,521 / 10,000</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-pink-600 rounded-full" style={{ width: "45%" }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-white/70">Leads captured</span>
              <span className="text-white">127</span>
            </div>
            <p className="text-xs text-white/40">Unlimited on all plans</p>
          </div>
        </div>
      </div>

      {/* Invoices */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="font-semibold text-white">Billing history</h3>
        </div>

        <div className="divide-y divide-white/10">
          {invoices.map((invoice) => (
            <div key={invoice.id} className="p-4 flex items-center justify-between hover:bg-white/[0.02]">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-white/40" />
                </div>
                <div>
                  <p className="text-white text-sm">{invoice.date}</p>
                  <p className="text-white/50 text-xs">{invoice.id}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-white">${invoice.amount}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs ${
                    invoice.status === "paid" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {invoice.status}
                </span>
                <button className="text-purple-400 hover:text-purple-300">
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cancel */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-white/40" />
          <div>
            <p className="text-white text-sm">Need to cancel?</p>
            <p className="text-white/50 text-xs">{"We'd love to hear your feedback first"}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="border-red-500/30 text-red-400 hover:bg-red-500/10 bg-transparent">
          Cancel subscription
        </Button>
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && selectedPlan && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={() => setShowUpgradeModal(false)} />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="bg-[#0a0a14] border border-white/10 rounded-2xl p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold text-white mb-2">
                Upgrade to {plans.find((p) => p.id === selectedPlan)?.name}
              </h3>
              <p className="text-white/60 text-sm mb-6">
                You will be charged ${plans.find((p) => p.id === selectedPlan)?.price}/month starting today.
              </p>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                  onClick={() => setShowUpgradeModal(false)}
                >
                  Cancel
                </Button>
                <Button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700">
                  Confirm upgrade
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
