"use client"
import React, { useState } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useRouter } from 'next/navigation'
import { Lock, User } from 'lucide-react'

function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      router.push('/admin/dashboard')
    } catch (err) {
      setError(err.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="py-16 sm:py-24 px-4 flex items-center justify-center">
      <div className="max-w-md w-full space-y-6 p-8 bg-[#FDFBF7] rounded-2xl border border-[#1F1B16]/10 shadow-[0_1px_2px_rgba(31,27,22,0.05)]">
        <div className="border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#7B7266] mb-1">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>Administration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl text-[#1F1B16]">Admin Login</h1>
          <p className="mt-1 text-sm text-[#5E554A]">
            Enter your credentials to access the admin panel
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-[#7B7266]" strokeWidth={1.5} />
              <Input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg"
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-[#7B7266]" strokeWidth={1.5} />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg"
                required
              />
            </div>
          </div>

          {error && (
            <div className="text-[#dc2626] text-xs font-medium bg-[#dc2626]/8 p-2.5 rounded-lg border border-[#dc2626]/20 text-center">
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-11 bg-[#641526] hover:bg-[#3E0D18] text-[#FFFFFF] font-medium rounded-lg transition-colors duration-150"
            disabled={loading}
          >
            {loading ? 'Signing in' : 'Sign in'}
          </Button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
