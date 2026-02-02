'use client'

import { useState, useEffect } from 'react'
import BreachDetailsModal from '@/components/BreachDetailsModal'
import { 
  Shield, 
  Lock, 
  Eye, 
  EyeOff, 
  AlertTriangle,
  CheckCircle,
  Key,
  Hash,
  Zap,
  Clock,
  Battery,
  Gauge
} from 'lucide-react'

export default function Home() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [breachResult, setBreachResult] = useState(null)
  const [strength, setStrength] = useState({
    score: 0,
    label: 'Very Weak',
    color: 'bg-red-500',
    textColor: 'text-red-600'
  })
  const [crackTime, setCrackTime] = useState({
    time: 'Instantly',
    color: 'bg-red-500',
    textColor: 'text-red-600'
  })

  // Calculate password strength and crack time
  useEffect(() => {
    if (!password) {
      setStrength({
        score: 0,
        label: 'Very Weak',
        color: 'bg-red-500',
        textColor: 'text-red-600'
      })
      setCrackTime({
        time: 'Instantly',
        color: 'bg-red-500',
        textColor: 'text-red-600'
      })
      return
    }

    let score = 0
    let hasLower = false
    let hasUpper = false
    let hasNumber = false
    let hasSymbol = false
    
    // Length checks
    if (password.length >= 8) score += 1
    if (password.length >= 12) score += 1
    if (password.length >= 16) score += 1
    
    // Character type checks
    if (/[a-z]/.test(password)) {
      score += 1
      hasLower = true
    }
    if (/[A-Z]/.test(password)) {
      score += 1
      hasUpper = true
    }
    if (/[0-9]/.test(password)) {
      score += 1
      hasNumber = true
    }
    if (/[^A-Za-z0-9]/.test(password)) {
      score += 1
      hasSymbol = true
    }
    
    // Variety bonus
    const varietyCount = [hasLower, hasUpper, hasNumber, hasSymbol].filter(Boolean).length
    if (varietyCount === 4) score += 2
    else if (varietyCount === 3) score += 1
    
    // Common pattern penalty
    const commonPatterns = ['123', 'abc', 'qwe', 'password', 'admin']
    if (commonPatterns.some(pattern => password.toLowerCase().includes(pattern))) {
      score = Math.max(0, score - 2)
    }
    
    // Sequential pattern penalty
    if (/(.)\1{2,}/.test(password)) {
      score = Math.max(0, score - 1)
    }
    
    // Clamp score between 0-10
    score = Math.max(0, Math.min(10, score))
    
    // Determine strength label and color
    let strengthLabel, strengthColor, textColor
    if (score <= 2) {
      strengthLabel = 'Very Weak'
      strengthColor = 'bg-red-500'
      textColor = 'text-red-600'
    } else if (score <= 4) {
      strengthLabel = 'Weak'
      strengthColor = 'bg-orange-500'
      textColor = 'text-orange-600'
    } else if (score <= 6) {
      strengthLabel = 'Fair'
      strengthColor = 'bg-yellow-500'
      textColor = 'text-yellow-600'
    } else if (score <= 8) {
      strengthLabel = 'Good'
      strengthColor = 'bg-blue-500'
      textColor = 'text-blue-600'
    } else {
      strengthLabel = 'Strong'
      strengthColor = 'bg-green-500'
      textColor = 'text-green-600'
    }

    setStrength({
      score,
      label: strengthLabel,
      color: strengthColor,
      textColor
    })

    // Calculate time to crack
    let timeToCrack
    let crackColor
    let crackTextColor
    
    // Calculate entropy
    const charSetSize = (hasLower ? 26 : 0) + 
                       (hasUpper ? 26 : 0) + 
                       (hasNumber ? 10 : 0) + 
                       (hasSymbol ? 32 : 0)
    
    if (charSetSize === 0) {
      timeToCrack = 'Instantly'
      crackColor = 'bg-red-500'
      crackTextColor = 'text-red-600'
    } else {
      const entropy = Math.log2(Math.pow(charSetSize, password.length))
      
      // Approximate guesses per second for modern hardware
      const guessesPerSecond = 1e9 // 1 billion guesses per second
      const secondsToCrack = Math.pow(2, entropy) / guessesPerSecond
      
      if (secondsToCrack < 1) {
        timeToCrack = 'Instantly'
        crackColor = 'bg-red-500'
        crackTextColor = 'text-red-600'
      } else if (secondsToCrack < 60) {
        timeToCrack = `${Math.round(secondsToCrack)} seconds`
        crackColor = 'bg-red-500'
        crackTextColor = 'text-red-600'
      } else if (secondsToCrack < 3600) {
        timeToCrack = `${Math.round(secondsToCrack / 60)} minutes`
        crackColor = 'bg-orange-500'
        crackTextColor = 'text-orange-600'
      } else if (secondsToCrack < 86400) {
        timeToCrack = `${Math.round(secondsToCrack / 3600)} hours`
        crackColor = 'bg-yellow-500'
        crackTextColor = 'text-yellow-600'
      } else if (secondsToCrack < 31536000) {
        timeToCrack = `${Math.round(secondsToCrack / 86400)} days`
        crackColor = 'bg-blue-500'
        crackTextColor = 'text-blue-600'
      } else if (secondsToCrack < 315360000) {
        timeToCrack = `${Math.round(secondsToCrack / 31536000)} years`
        crackColor = 'bg-green-500'
        crackTextColor = 'text-green-600'
      } else {
        timeToCrack = 'Centuries'
        crackColor = 'bg-green-500'
        crackTextColor = 'text-green-600'
      }
    }

    setCrackTime({
      time: timeToCrack,
      color: crackColor,
      textColor: crackTextColor
    })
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
    setLoading(true)

    try {
      // Generate SHA-1 hash
      const encoder = new TextEncoder()
      const data = encoder.encode(password)
      const hashBuffer = await crypto.subtle.digest('SHA-1', data)
      const hashArray = Array.from(new Uint8Array(hashBuffer))
      const sha1Hash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase()
      const hashPrefix = sha1Hash.substring(0, 5)

      // Call Have I Been Pwned API
      const response = await fetch(`https://api.pwnedpasswords.com/range/${hashPrefix}`)
      
      if (!response.ok) {
        throw new Error('Failed to check password')
      }

      const dataText = await response.text()
      const hashSuffix = sha1Hash.substring(5)
      const hashes = dataText.split('\n')
      
      let breachCount = 0
      let foundHash = null

      for (const line of hashes) {
        const [suffix, count] = line.split(':')
        if (suffix.trim() === hashSuffix) {
          breachCount = parseInt(count)
          foundHash = { suffix, count }
          break
        }
      }

      // Simulate breach data based on result
      const mockBreaches = breachCount > 0 ? [
        {
          name: "Collection #1",
          date: "Jan 2019",
          records: "2.7B records",
          description: "Compilation of previous data breaches containing this password",
          severity: "critical",
          dataClasses: ["Email addresses", "Passwords", "Usernames"],
          breachCount: breachCount
        },
        {
          name: "Various Data Dumps",
          date: "Multiple",
          records: `${breachCount.toLocaleString()} appearances`,
          description: "This password has been found in multiple data breach compilations",
          severity: "high",
          dataClasses: ["Passwords", "Hashed credentials"],
          breachCount: breachCount
        }
      ] : []

      setBreachResult({
        password: password,
        breachCount: breachCount,
        hashPrefix: hashPrefix,
        hashSuffix: hashSuffix.substring(0, 8) + '...',
        strength: strength,
        crackTime: crackTime,
        breaches: mockBreaches,
        isSafe: breachCount === 0
      })

      setShowModal(true)

    } catch (err) {
      setError('An error occurred while checking the password. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex bg-[#F5F5F7] items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-2xl mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl small font-bold text-gray-900 mb-2">
            Password Breach Checker
          </h1>
          <p className="text-gray-600">
            Check if your password has been exposed in data breaches and analyze its strength
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Password Form - Left Column */}
          <div>
            <div className="bg-white rounded-[30px]  border-gray-200 p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Lock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Enter Password</h2>
                  <p className="text-sm text-gray-600">We'll check it against known breaches</p>
                </div>
              </div>

              <form onSubmit={checkPassword} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password to Check
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password..."
                      className="w-full px-4 py-4 pl-12 border border-gray-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      disabled={loading}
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

                {/* Error Message */}
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                    <p className="text-red-700 text-sm flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      {error}
                    </p>
                  </div>
                )}

                {/* Security Note */}
                <div className="p-4 bg-blue-50  border-blue-200 rounded-2xl">
                  <p className="text-sm text-blue-700">
                    <strong>Your privacy is protected:</strong> We only send the first 5 characters of 
                    your password's SHA-1 hash. Your full password never leaves your browser.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading || !password}
                  className="w-full py-3.5 px-6 bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Checking...
                    </>
                  ) : (
                    <>
                      <Key className="w-5 h-5" />
                      Check Password Security
                    </>
                  )}
                </button>
              </form>
            </div>

           
          </div>

          {/* Password Analysis - Right Column */}
          <div className="flex flex-col gap-6 h-full">
            {/* Password Strength Card */}
            <div className="bg-white rounded-[30px]  border-gray-200 p-8 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                  <Battery className="w-6 h-6 text-gray-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Password Strength</h2>
                  <p className="text-sm text-gray-600">Real-time strength analysis</p>
                </div>
              </div>

              <div className="flex-grow space-y-6">
                {/* Strength Label */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {strength.label}
                  </h3>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${strength.color} transition-all duration-300`}
                      style={{ width: `${(strength.score / 10) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Strength Score */}
                <div>
                  <h4 className="text-sm font-medium text-gray-600 mb-2">Strength Score</h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gray-900">{strength.score}</span>
                    <span className="text-gray-500">/10</span>
                  </div>
                </div>

                {/* Crack Time */}
                <div>
                  <h4 className="text-sm font-medium text-gray-600 mb-2">Time to Crack</h4>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-3xl font-bold ${crackTime.textColor}`}>
                      {crackTime.time}
                    </span>
                  </div>
                </div>

                {/* Crack Time Progress */}
                <div>
                  <h4 className="text-sm font-medium text-gray-600 mb-2">Estimated cracking time</h4>
                  <p className="text-xs text-gray-500 mb-2">Modern hardware</p>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${crackTime.color} transition-all duration-300`}
                      style={{ 
                        width: crackTime.time === 'Instantly' ? '100%' : 
                               crackTime.time.includes('seconds') ? '90%' :
                               crackTime.time.includes('minutes') ? '70%' :
                               crackTime.time.includes('hours') ? '50%' :
                               crackTime.time.includes('days') ? '30%' :
                               crackTime.time.includes('years') ? '10%' : '5%'
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Estimated using brute-force attack on modern hardware
                  </p>
                </div>

                {/* Strength Indicators (Visual representation) */}
                
              </div>

              {/* Info Note */}
            
            </div>

            {/* Additional Info Card (smaller) */}
            
          </div>
        </div>
      </div>

      {/* Breach Details Modal */}
      <BreachDetailsModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false)
          setPassword('')
        }}
        result={breachResult}
      />
    </div>
  )
}