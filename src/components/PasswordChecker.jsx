'use client'

import { useState, useEffect } from 'react'
import { Eye, EyeOff, Lock, Search, AlertTriangle } from 'lucide-react'
import LoadingSpinner from './LoadingSpinner'

export default function PasswordChecker({ onCheckComplete, loading, setLoading }) {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [strength, setStrength] = useState(0)
  const [error, setError] = useState('')
  const [isChecking, setIsChecking] = useState(false)

  // Password strength checker
  useEffect(() => {
    if (!password) {
      setStrength(0)
      return
    }

    let score = 0
    
    // Length check
    if (password.length >= 8) score += 1
    if (password.length >= 12) score += 1
    
    // Complexity checks
    if (/[a-z]/.test(password)) score += 1
    if (/[A-Z]/.test(password)) score += 1
    if (/[0-9]/.test(password)) score += 1
    if (/[^A-Za-z0-9]/.test(password)) score += 1
    
    setStrength(score)
  }, [password])

  const checkPassword = async (e) => {
    e.preventDefault()
    
    if (!password.trim()) {
      setError('Please enter a password to check')
      return
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters')
      return
    }

    setError('')
    setIsChecking(true)
    setLoading(true)
    
    try {
      const startTime = Date.now()
      
      // Generate SHA-1 hash
      const encoder = new TextEncoder()
      const data = encoder.encode(password)
      const hashBuffer = await crypto.subtle.digest('SHA-1', data)
      const hashArray = Array.from(new Uint8Array(hashBuffer))
      const sha1Hash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase()
      const hashPrefix = sha1Hash.substring(0, 5)

      // Mock API call - in production, call your API endpoint
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Mock response based on password (for demo)
      const mockBreachCount = password.toLowerCase().includes('password') || 
                             password === '123456' || 
                             password === 'qwerty' ? Math.floor(Math.random() * 100) + 10 : 0
      
      const mockBreaches = mockBreachCount > 0 ? [
        {
          name: "Collection #1",
          date: "Jan 2019",
          records: "2.7B records",
          description: "Compilation of previous data breaches",
          severity: "critical",
          dataClasses: ["Email addresses", "Passwords", "Usernames"]
        },
        {
          name: "Yahoo Breach",
          date: "2013-2014",
          records: "3B records",
          description: "All user accounts compromised",
          severity: "critical",
          dataClasses: ["Email addresses", "Passwords", "Security questions"]
        }
      ].slice(0, Math.min(2, mockBreachCount)) : []

      const endTime = Date.now()
      
      onCheckComplete({
        breachCount: mockBreachCount,
        hashPrefix: hashPrefix,
        timeTaken: endTime - startTime,
        strength: strength,
        breaches: mockBreaches
      })
    } catch (err) {
      setError('An error occurred while checking the password')
      console.error(err)
    } finally {
      setIsChecking(false)
      setLoading(false)
    }
  }

  const getStrengthColor = () => {
    if (strength <= 2) return 'bg-red-500'
    if (strength <= 3) return 'bg-orange-500'
    if (strength <= 4) return 'bg-yellow-500'
    if (strength <= 5) return 'bg-green-500'
    return 'bg-emerald-500'
  }

  const getStrengthText = () => {
    if (strength <= 2) return 'Very Weak'
    if (strength <= 3) return 'Weak'
    if (strength <= 4) return 'Moderate'
    if (strength <= 5) return 'Strong'
    return 'Very Strong'
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
          <Lock className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Check Your Password</h2>
          <p className="text-gray-600">Enter a password to check for breaches</p>
        </div>
      </div>

      <form onSubmit={checkPassword} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password to check..."
              className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              disabled={isChecking}
            />
            <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Password Strength Meter */}
        {password && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Password Strength</span>
              <span className={`font-medium ${getStrengthColor().replace('bg-', 'text-')}`}>
                {getStrengthText()}
              </span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getStrengthColor()} transition-all duration-300`}
                style={{ width: `${(strength / 6) * 100}%` }}
              ></div>
            </div>
            <div className="text-xs text-gray-500">
              {strength < 3 && (
                <span className="flex items-center gap-1 text-orange-500">
                  <AlertTriangle className="w-3 h-3" />
                  Consider making your password stronger
                </span>
              )}
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-red-700 text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              {error}
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isChecking || !password}
          className="w-full py-3.5 px-6 bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
        >
          {isChecking ? (
            <>
              <LoadingSpinner size="small" />
              Checking...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Check Password Security
            </>
          )}
        </button>
      </form>

      {/* Security Note */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <p className="text-sm text-blue-700">
          <strong>Your privacy is protected:</strong> We only send the first 5 characters of 
          your password's SHA-1 hash to the API. Your full password never leaves your browser.
        </p>
      </div>
    </div>
  )
}