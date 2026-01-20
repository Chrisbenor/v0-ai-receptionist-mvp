"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Loader2, AlertCircle, CheckCircle, X } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [forgotEmail, setForgotEmail] = useState("")
  const [forgotSent, setForgotSent] = useState(false)
  const [forgotLoading, setForgotLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulate login
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // For demo, accept any login with valid format
    if (!email || !password) {
      setError("Please enter your email and password.")
      setIsLoading(false)
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.")
      setIsLoading(false)
      return
    }

    // For demo purposes, simulate wrong password occasionally
    if (password === "wrong") {
      setError("Incorrect email or password.")
      setIsLoading(false)
      return
    }

    setIsLoading(false)
    router.push("/app/inbox")
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setForgotLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    setForgotLoading(false)
    setForgotSent(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#05030D] via-[#12071F] to-[#1A0B2E] flex flex-col">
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
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-white font-heading">Welcome back</h1>
            <p className="text-white/60">Log in to your AIGENCEE account</p>
          </div>

          <div className="bg-white/5 border border-purple-500/30 rounded-2xl p-8 space-y-6 backdrop-blur-sm">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-white/90">Email</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 rounded-xl"
                  placeholder="you@company.com"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-white/90">Password</Label>
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 rounded-xl"
                  placeholder="Enter your password"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-purple-900/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  "Log in"
                )}
              </Button>
            </form>

            <div className="text-center">
              <p className="text-white/60 text-sm">
                {"Don't have an account? "}
                <Link href="/start-free-trial" className="text-purple-400 hover:text-purple-300 transition-colors">
                  Create account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Forgot Password Modal */}
      <Dialog open={showForgotPassword} onOpenChange={setShowForgotPassword}>
        <DialogContent className="bg-gradient-to-br from-[#1a0b2e] to-[#0f0520] border-2 border-purple-500/30 text-white max-w-md shadow-[0_0_50px_rgba(168,85,247,0.4)] backdrop-blur-xl rounded-2xl">
          <button
            onClick={() => setShowForgotPassword(false)}
            className="absolute top-4 right-4 text-white/60 hover:text-white transition-all p-2 hover:bg-white/10 rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white font-heading">
              {forgotSent ? "Check your email" : "Reset your password"}
            </DialogTitle>
          </DialogHeader>

          {forgotSent ? (
            <div className="space-y-4">
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                <p className="text-sm text-green-400">
                  {"We've sent a password reset link to"} <strong>{forgotEmail}</strong>
                </p>
              </div>
              <p className="text-sm text-white/60">
                {"Didn't receive the email? Check your spam folder or try again."}
              </p>
              <Button
                onClick={() => {
                  setForgotSent(false)
                  setForgotEmail("")
                }}
                variant="outline"
                className="w-full border-purple-500/30 text-white hover:bg-purple-500/10 rounded-xl bg-transparent"
              >
                Try another email
              </Button>
            </div>
          ) : (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <p className="text-sm text-white/60">
                {"Enter your email address and we'll send you a link to reset your password."}
              </p>
              <div className="space-y-2">
                <Label className="text-white/90">Email</Label>
                <Input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                  className="bg-white/5 border-purple-500/30 text-white placeholder:text-white/40 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 rounded-xl"
                  placeholder="you@company.com"
                />
              </div>
              <Button
                type="submit"
                disabled={forgotLoading}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-purple-900/30"
              >
                {forgotLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send reset link"
                )}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
