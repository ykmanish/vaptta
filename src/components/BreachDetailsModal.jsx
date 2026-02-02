'use client'

import { 
  X, 
  AlertTriangle, 
  BadgeCheck, 
  Shield, 
  Lock, 
  Hash,
  Calendar,
  Users,
  Database,
  Copy,
  ExternalLink,
  Battery,
  Clock,
  Zap
} from 'lucide-react'
import { useState } from 'react'

export default function BreachDetailsModal({ isOpen, onClose, result }) {
  const [copied, setCopied] = useState(false)

  if (!isOpen || !result) return null

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="fixed inset-0 newq bg-black/50 backdrop-blur z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[30px] p-8 max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${result.isSafe ? 'bg-green-50  border-green-200' : 'bg-red-50  border-red-200'}`}>
              {result.isSafe ? (
                <BadgeCheck className="w-8 h-8 text-green-600" />
              ) : (
                <AlertTriangle className="w-8 h-8 text-red-600" />
              )}
            </div>
            <div>
              <h2 className="text-2xl small font-bold text-gray-900">
                {result.isSafe ? 'Password is Safe' : 'Password Exposed'}
              </h2>
              <p className="text-sm text-gray-600">
                {result.isSafe 
                  ? 'No breaches found for this password' 
                  : `Found in ${result.breachCount} breach(es)`
                }
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Password Analysis */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Password Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Breach Count */}
            <div className="bg-gray-50 rounded-3xl p-6  border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-medium text-gray-600">Breach Count</h4>
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div className="mb-2">
                <p className={`text-3xl font-bold  ${result.isSafe ? 'text-green-600' : 'text-red-600'}`}>
                  {result.breachCount}
                </p>
              </div>
              <p className="text-xs text-gray-500">
                Times this password appeared in breaches
              </p>
            </div>

            {/* Password Strength */}
            <div className="bg-gray-50 rounded-3xl p-6  border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-medium text-gray-600">Password Strength</h4>
                <Battery className="w-5 h-5 text-blue-500" />
              </div>
              <div className="mb-2">
                <p className={`text-3xl font-bold ${result.strength?.textColor || 'text-gray-600'}`}>
                  {result.strength?.score || 0}/10
                </p>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div 
                  className={`h-full ${result.strength?.color || 'bg-gray-400'} transition-all duration-300`}
                  style={{ width: `${((result.strength?.score || 0) / 10) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500">
                {result.strength?.label || 'Not rated'}
              </p>
            </div>

            {/* Time to Crack */}
            <div className="bg-gray-50 rounded-3xl p-6  border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-medium text-gray-600">Time to Crack</h4>
                <Clock className="w-5 h-5 text-purple-500" />
              </div>
              <div className="mb-2">
                <p className={`text-3xl font-bold ${result.crackTime?.textColor || 'text-gray-600'}`}>
                  {result.crackTime?.time || 'Instantly'}
                </p>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div 
                  className={`h-full ${result.crackTime?.color || 'bg-gray-400'} transition-all duration-300`}
                  style={{ 
                    width: result.crackTime?.time === 'Instantly' ? '100%' : 
                           result.crackTime?.time.includes('seconds') ? '90%' :
                           result.crackTime?.time.includes('minutes') ? '70%' :
                           result.crackTime?.time.includes('hours') ? '50%' :
                           result.crackTime?.time.includes('days') ? '30%' :
                           result.crackTime?.time.includes('years') ? '10%' : '5%'
                  }}
                ></div>
              </div>
              <p className="text-xs text-gray-500">
                Estimated brute-force time
              </p>
            </div>
          </div>
        </div>

        {/* Breaches Found */}
        {!result.isSafe && result.breaches && result.breaches.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Breaches Found</h3>
            <div className="space-y-4">
              {result.breaches.map((breach, index) => (
                <div 
                  key={index}
                  className="group bg-red-50 hover:bg-red-100  border-red-200 hover:border-red-300 rounded-3xl p-6 transition-all"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                        {breach.name}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        {breach.description}
                      </p>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${breach.severity === 'critical' ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-orange-100 text-orange-700 border border-orange-200'}`}>
                      {breach.severity}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {breach.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {breach.records}
                    </span>
                  </div>

                  {breach.dataClasses && breach.dataClasses.length > 0 && (
                    <div className="mt-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Data Exposed:</p>
                      <div className="flex flex-wrap gap-2">
                        {breach.dataClasses.map((dataClass, idx) => (
                          <span 
                            key={idx}
                            className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-gray-200 text-gray-700 rounded-lg text-xs font-medium"
                          >
                            {dataClass}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        <div className={`rounded-3xl p-6 ${result.isSafe ? 'bg-green-50  border-green-200' : 'bg-red-50  border-red-200'}`}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {result.isSafe ? 'Recommendations' : 'Immediate Actions Required'}
          </h3>
          
          {result.isSafe ? (
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <BadgeCheck className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-green-800">Password is Secure</p>
                  <p className="text-sm text-green-700 mt-1">
                    This password hasn't been found in any known data breaches
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Maintain Security</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Continue using strong, unique passwords for each service
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Regular Checks</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Periodically check your passwords for new breaches
                  </p>
                </div>
              </li>
            </ul>
          ) : (
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-red-800">Change Password Immediately</p>
                  <p className="text-sm text-red-700 mt-1">
                    This password has been exposed in {result.breachCount} data breach(es)
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Stop Using This Password</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Do not use this password on any website or service
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Use Password Manager</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Generate and store unique passwords for each service
                  </p>
                </div>
              </li>
            </ul>
          )}
        </div>

        {/* Technical Details */}
        <div className="mt-6 p-4 bg-gray-50  border-gray-200 rounded-2xl">
          <div className="flex items-center gap-2 mb-2">
            <Database className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Technical Information</span>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">
              SHA-1 Hash: {result.hashPrefix + result.hashSuffix}
            </p>
            <button
              onClick={() => copyToClipboard(result.hashPrefix + result.hashSuffix)}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
            >
              <Copy className="w-3 h-3" />
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-6 border-gray-200 flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-6 py-2.5 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
          >
            Close
          </button>
          <a
            href="https://haveibeenpwned.com/Passwords"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
          >
            Learn More
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  )
}