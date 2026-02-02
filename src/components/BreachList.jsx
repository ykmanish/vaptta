'use client'

import { useEffect, useState } from 'react'
import { ExternalLink, Calendar, Users, Database, Eye } from 'lucide-react'

export default function BreachList({ onViewDetails }) {
  const [breaches, setBreaches] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock recent breaches
    const mockBreaches = [
      {
        id: 1,
        name: "Collection #1",
        date: "Jan 2019",
        records: "2.7B records",
        description: "Compilation of previous data breaches",
        severity: "critical",
        dataClasses: ["Email addresses", "Passwords", "Usernames"]
      },
      {
        id: 2,
        name: "Yahoo",
        date: "2013-2014",
        records: "3B records",
        description: "All user accounts compromised",
        severity: "critical",
        dataClasses: ["Email addresses", "Passwords", "Security questions"]
      },
      {
        id: 3,
        name: "LinkedIn",
        date: "2012",
        records: "165M records",
        description: "Email and password hashes leaked",
        severity: "high",
        dataClasses: ["Email addresses", "Passwords"]
      },
      {
        id: 4,
        name: "Adobe",
        date: "2013",
        records: "153M records",
        description: "Email and password hashes exposed",
        severity: "high",
        dataClasses: ["Email addresses", "Password hints", "Encrypted passwords"]
      },
      {
        id: 5,
        name: "Facebook",
        date: "2019",
        records: "533M records",
        description: "Phone numbers and personal data",
        severity: "medium",
        dataClasses: ["Phone numbers", "Names", "Locations"]
      },
      {
        id: 6,
        name: "Twitter",
        date: "2022",
        records: "200M records",
        description: "Email addresses leaked",
        severity: "medium",
        dataClasses: ["Email addresses"]
      }
    ]

    setTimeout(() => {
      setBreaches(mockBreaches)
      setLoading(false)
    }, 500)
  }, [])

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="h-20 bg-gray-200 rounded-xl"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {breaches.map((breach) => (
        <div 
          key={breach.id}
          className="group bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-gray-300 rounded-xl p-4 transition-all"
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {breach.name}
              </h4>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {breach.description}
              </p>
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSeverityColor(breach.severity)}`}>
              {breach.severity}
            </span>
          </div>
          
          <div className="flex items-center justify-between mt-3 text-sm text-gray-500">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {breach.date}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {breach.records}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => onViewDetails(breach)}
                className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors font-medium"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
      
      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
          <Database className="w-4 h-4" />
          <span>Data sourced from Have I Been Pwned</span>
        </div>
      </div>
    </div>
  )
}