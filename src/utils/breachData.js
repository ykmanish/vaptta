// Mock breach data for demonstration
export const mockBreaches = [
  {
    id: 1,
    name: "Collection #1",
    date: "January 2019",
    records: "2.7 billion records",
    description: "A massive compilation of previous data breaches from various sources.",
    severity: "critical",
    dataClasses: [
      "Email addresses",
      "Passwords",
      "Usernames",
      "IP addresses",
      "Names"
    ],
    verified: true,
    source: "Various"
  },
  {
    id: 2,
    name: "Yahoo Data Breaches",
    date: "2013-2014",
    records: "3 billion accounts",
    description: "All Yahoo user accounts were compromised in what remains the largest data breach in history.",
    severity: "critical",
    dataClasses: [
      "Email addresses",
      "Passwords",
      "Security questions",
      "Names",
      "Phone numbers"
    ],
    verified: true,
    source: "Yahoo"
  },
  {
    id: 3,
    name: "LinkedIn 2012 Breach",
    date: "2012",
    records: "165 million accounts",
    description: "Email addresses and hashed passwords were leaked from LinkedIn's database.",
    severity: "high",
    dataClasses: [
      "Email addresses",
      "Passwords",
      "Professional information"
    ],
    verified: true,
    source: "LinkedIn"
  },
  {
    id: 4,
    name: "Adobe Breach",
    date: "October 2013",
    records: "153 million records",
    description: "Adobe suffered a breach exposing customer information and encrypted passwords.",
    severity: "high",
    dataClasses: [
      "Email addresses",
      "Password hints",
      "Encrypted passwords",
      "Names"
    ],
    verified: true,
    source: "Adobe"
  },
  {
    id: 5,
    name: "Facebook Data Leak",
    date: "April 2019",
    records: "533 million users",
    description: "Phone numbers and personal data from Facebook users were exposed online.",
    severity: "medium",
    dataClasses: [
      "Phone numbers",
      "Names",
      "Locations",
      "Relationship status",
      "Work history"
    ],
    verified: true,
    source: "Facebook"
  },
  {
    id: 6,
    name: "Twitter Data Scrape",
    date: "January 2022",
    records: "200 million users",
    description: "Email addresses associated with Twitter accounts were leaked online.",
    severity: "medium",
    dataClasses: [
      "Email addresses",
      "Public profile data"
    ],
    verified: true,
    source: "Twitter"
  }
]

export const getBreachByPassword = (password) => {
  // Simple mock function to check if password appears in breaches
  const weakPasswords = ['password', '123456', 'qwerty', 'admin', 'letmein', 'welcome']
  
  if (weakPasswords.includes(password.toLowerCase())) {
    return mockBreaches.slice(0, 2) // Return first 2 breaches for weak passwords
  }
  
  return []
}