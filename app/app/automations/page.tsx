"use client"

import { useState } from "react"
import { Copy, Check, ChevronDown, ChevronRight, Zap, Slack, Mail, Database } from "lucide-react"
import { Button } from "@/components/ui/button"

const webhookEndpoints = [
  {
    id: "trial_started",
    name: "trial_started",
    description: "Triggered when a new trial is started",
    payload: {
      event: "trial_started",
      timestamp: "2024-01-15T10:30:00Z",
      data: {
        user_id: "usr_abc123",
        email: "john@example.com",
        plan: "starter",
        trial_ends_at: "2024-01-22T10:30:00Z",
      },
    },
  },
  {
    id: "new_lead",
    name: "new_lead",
    description: "Triggered when a new lead is captured",
    payload: {
      event: "new_lead",
      timestamp: "2024-01-15T14:22:00Z",
      data: {
        lead_id: "lead_xyz789",
        name: "Sarah Johnson",
        email: "sarah@example.com",
        phone: "+1 555-0123",
        intent: "book_appointment",
        source: "website_widget",
        captured_fields: {
          preferred_time: "afternoon",
          service_type: "consultation",
        },
      },
    },
  },
  {
    id: "handoff_requested",
    name: "handoff_requested",
    description: "Triggered when a conversation is handed off to a human",
    payload: {
      event: "handoff_requested",
      timestamp: "2024-01-15T16:45:00Z",
      data: {
        conversation_id: "conv_def456",
        lead_id: "lead_xyz789",
        reason: "complex_inquiry",
        bot_confidence: 0.42,
        last_message: "I need to speak with someone about a custom solution",
      },
    },
  },
]

const integrations = [
  { id: "slack", name: "Slack notifications", icon: Slack, enabled: true },
  { id: "email", name: "Email notifications", icon: Mail, enabled: false },
  { id: "hubspot", name: "HubSpot CRM", icon: Database, enabled: false },
  { id: "pipedrive", name: "Pipedrive CRM", icon: Database, enabled: false },
  { id: "odoo", name: "Odoo CRM", icon: Database, enabled: false },
]

export default function AutomationsPage() {
  const [expandedEndpoint, setExpandedEndpoint] = useState<string | null>("new_lead")
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [enabledIntegrations, setEnabledIntegrations] = useState<string[]>(["slack"])

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const toggleIntegration = (id: string) => {
    setEnabledIntegrations((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white font-heading">Automations</h1>
        <p className="text-white/60">Connect your AI receptionist with external tools and workflows</p>
      </div>

      {/* n8n Notice */}
      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl p-6 flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center shrink-0">
          <Zap className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <h3 className="font-semibold text-white mb-1">Designed to work perfectly with n8n</h3>
          <p className="text-white/60 text-sm">
            Use our webhook endpoints to trigger automations in n8n, Zapier, Make, or any other automation platform.
            All payloads are structured JSON ready for processing.
          </p>
        </div>
      </div>

      {/* Webhook Endpoints */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="font-semibold text-white">Webhook Endpoints</h3>
          <p className="text-sm text-white/60 mt-1">Subscribe to these events to trigger your automations</p>
        </div>

        <div className="divide-y divide-white/10">
          {webhookEndpoints.map((endpoint) => (
            <div key={endpoint.id} className="p-6">
              <button
                onClick={() => setExpandedEndpoint(expandedEndpoint === endpoint.id ? null : endpoint.id)}
                className="w-full flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  {expandedEndpoint === endpoint.id ? (
                    <ChevronDown className="w-5 h-5 text-white/40" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-white/40" />
                  )}
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <code className="text-purple-400 font-mono">{endpoint.name}</code>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          copyToClipboard(endpoint.name, endpoint.id)
                        }}
                        className="p-1 text-white/40 hover:text-white"
                      >
                        {copiedId === endpoint.id ? (
                          <Check className="w-3.5 h-3.5 text-green-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                    <p className="text-sm text-white/50">{endpoint.description}</p>
                  </div>
                </div>
              </button>

              {expandedEndpoint === endpoint.id && (
                <div className="mt-4 ml-8">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-white/50 font-mono">Example payload</span>
                    <button
                      onClick={() => copyToClipboard(JSON.stringify(endpoint.payload, null, 2), `${endpoint.id}-payload`)}
                      className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300"
                    >
                      {copiedId === `${endpoint.id}-payload` ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="bg-[#0a0a14] border border-white/10 rounded-xl p-4 text-sm text-white/80 font-mono overflow-x-auto">
                    {JSON.stringify(endpoint.payload, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Integrations */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="font-semibold text-white">Quick Integrations</h3>
          <p className="text-sm text-white/60 mt-1">Enable built-in integrations with one click</p>
        </div>

        <div className="divide-y divide-white/10">
          {integrations.map((integration) => (
            <div key={integration.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <integration.icon className="w-5 h-5 text-white/60" />
                </div>
                <span className="text-white">{integration.name}</span>
              </div>

              <button
                onClick={() => toggleIntegration(integration.id)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  enabledIntegrations.includes(integration.id) ? "bg-purple-500" : "bg-white/20"
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    enabledIntegrations.includes(integration.id) ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white/[0.02]">
          <p className="text-xs text-white/40">
            CRM integrations require additional setup. Click the toggle to configure.
          </p>
        </div>
      </div>

      {/* Webhook URL */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-white">Your Webhook URL</h3>
        <p className="text-sm text-white/60">Use this URL to receive events from external services</p>

        <div className="flex gap-2">
          <code className="flex-1 bg-[#0a0a14] border border-white/10 rounded-xl px-4 py-3 text-sm text-purple-400 font-mono overflow-x-auto">
            https://api.aigencee.com/webhooks/demo123
          </code>
          <Button
            onClick={() => copyToClipboard("https://api.aigencee.com/webhooks/demo123", "webhook-url")}
            variant="outline"
            className="border-purple-500/30 text-white hover:bg-purple-500/10 shrink-0 bg-transparent"
          >
            {copiedId === "webhook-url" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  )
}
