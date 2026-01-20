"use client"

import { useState } from "react"
import { Copy, Check, CheckCircle, AlertCircle, Loader2, Globe, Palette, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InstallPage() {
  const [copied, setCopied] = useState(false)
  const [installStatus, setInstallStatus] = useState<"installed" | "not-installed">("not-installed")
  const [verifying, setVerifying] = useState(false)
  const [activeTab, setActiveTab] = useState("snippet")
  const [domains, setDomains] = useState("example.com")
  const [widgetPosition, setWidgetPosition] = useState("bottom-right")
  const [widgetColor, setWidgetColor] = useState("#8b5cf6")

  const snippet = `<script src="https://cdn.aigencee.com/widget.js" 
  data-account="demo123"
  data-position="${widgetPosition}"
  data-color="${widgetColor}">
</script>`

  const copySnippet = () => {
    navigator.clipboard.writeText(snippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const verifyInstallation = async () => {
    setVerifying(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setVerifying(false)
    setInstallStatus(Math.random() > 0.3 ? "installed" : "not-installed")
  }

  const tabs = [
    { id: "snippet", label: "Copy snippet" },
    { id: "wordpress", label: "WordPress" },
    { id: "shopify", label: "Shopify" },
    { id: "webflow", label: "Webflow" },
    { id: "developer", label: "Send to developer" },
  ]

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white font-heading">Install Widget</h1>
        <p className="text-white/60">Add the AI receptionist to your website</p>
      </div>

      {/* Installation Status */}
      <div
        className={`p-4 rounded-xl border flex items-center gap-3 ${
          installStatus === "installed"
            ? "bg-green-500/10 border-green-500/30"
            : "bg-yellow-500/10 border-yellow-500/30"
        }`}
      >
        {installStatus === "installed" ? (
          <>
            <CheckCircle className="w-5 h-5 text-green-400" />
            <div>
              <p className="font-medium text-green-400">Widget installed</p>
              <p className="text-sm text-green-400/70">Your AI receptionist is live and ready to receive messages.</p>
            </div>
          </>
        ) : (
          <>
            <AlertCircle className="w-5 h-5 text-yellow-400" />
            <div>
              <p className="font-medium text-yellow-400">Widget not detected</p>
              <p className="text-sm text-yellow-400/70">Follow the instructions below to install the widget.</p>
            </div>
          </>
        )}
      </div>

      {/* Installation Tabs */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="flex border-b border-white/10 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? "text-purple-400 border-b-2 border-purple-400 bg-purple-500/5"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === "snippet" && (
            <div className="space-y-4">
              <p className="text-white/70">{"Copy this code and paste it before the closing </body> tag on your website."}</p>

              <div className="bg-[#0a0a14] border border-white/10 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-white/50 font-mono">HTML</span>
                  <button
                    onClick={copySnippet}
                    className="flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
                <pre className="text-sm text-white/80 font-mono overflow-x-auto whitespace-pre-wrap">{snippet}</pre>
              </div>
            </div>
          )}

          {activeTab === "wordpress" && (
            <div className="space-y-4">
              <ol className="space-y-3 text-white/70">
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">1</span>
                  <span>Go to Appearance → Theme Editor in your WordPress dashboard</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">2</span>
                  <span>{"Select your theme's footer.php file"}</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">3</span>
                  <span>{"Paste the widget code before the closing </body> tag"}</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">4</span>
                  <span>Save changes and verify the installation</span>
                </li>
              </ol>
            </div>
          )}

          {activeTab === "shopify" && (
            <div className="space-y-4">
              <ol className="space-y-3 text-white/70">
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">1</span>
                  <span>Go to Online Store → Themes in your Shopify admin</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">2</span>
                  <span>Click Actions → Edit code on your active theme</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">3</span>
                  <span>{"Find theme.liquid and paste the code before </body>"}</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">4</span>
                  <span>Save and verify</span>
                </li>
              </ol>
            </div>
          )}

          {activeTab === "webflow" && (
            <div className="space-y-4">
              <ol className="space-y-3 text-white/70">
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">1</span>
                  <span>Open your Webflow project settings</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">2</span>
                  <span>{"Go to Custom Code → Footer Code"}</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">3</span>
                  <span>Paste the widget code and save</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm">4</span>
                  <span>Publish your site and verify</span>
                </li>
              </ol>
            </div>
          )}

          {activeTab === "developer" && (
            <div className="space-y-4">
              <p className="text-white/70">Send installation instructions to your developer.</p>
              <div className="space-y-2">
                <Label className="text-white/70">Developer email</Label>
                <div className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="developer@company.com"
                    className="bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 rounded-xl"
                  />
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700">
                    Send
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Verify Installation */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-white">Verify Installation</h3>
        <p className="text-white/60 text-sm">{"After adding the code to your website, click below to verify it's working."}</p>
        <Button
          onClick={verifyInstallation}
          disabled={verifying}
          variant="outline"
          className="border-purple-500/30 text-white hover:bg-purple-500/10 bg-transparent"
        >
          {verifying ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Checking your site...
            </>
          ) : (
            "Verify installation"
          )}
        </Button>
      </div>

      {/* Widget Settings */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
        <h3 className="font-semibold text-white">Widget Settings</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Domain Allowlist */}
          <div className="space-y-2">
            <Label className="text-white/70 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Domain allowlist
            </Label>
            <Input
              value={domains}
              onChange={(e) => setDomains(e.target.value)}
              placeholder="example.com, app.example.com"
              className="bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 rounded-xl"
            />
            <p className="text-xs text-white/40">Comma-separated list of domains where the widget can load</p>
          </div>

          {/* Position */}
          <div className="space-y-2">
            <Label className="text-white/70 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Widget position
            </Label>
            <select
              value={widgetPosition}
              onChange={(e) => setWidgetPosition(e.target.value)}
              className="w-full bg-white/5 border border-purple-500/30 text-white rounded-xl px-4 py-2.5"
            >
              <option value="bottom-right" className="bg-[#1a0b2e]">Bottom right</option>
              <option value="bottom-left" className="bg-[#1a0b2e]">Bottom left</option>
            </select>
          </div>

          {/* Color */}
          <div className="space-y-2">
            <Label className="text-white/70 flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Widget color
            </Label>
            <div className="flex gap-2">
              <input
                type="color"
                value={widgetColor}
                onChange={(e) => setWidgetColor(e.target.value)}
                className="w-12 h-10 rounded-lg cursor-pointer bg-transparent border border-white/10"
              />
              <Input
                value={widgetColor}
                onChange={(e) => setWidgetColor(e.target.value)}
                className="bg-white/5 border-purple-500/30 text-white rounded-xl font-mono"
              />
            </div>
          </div>
        </div>

        <Button className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700">
          Save settings
        </Button>
      </div>
    </div>
  )
}
