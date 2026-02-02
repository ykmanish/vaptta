import { NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(request) {
  try {
    const { password } = await request.json()

    if (!password) {
      return NextResponse.json(
        { error: 'Password is required' },
        { status: 400 }
      )
    }

    // Generate SHA-1 hash of the password
    const sha1Hash = crypto.createHash('sha1').update(password).digest('hex').toUpperCase()
    const hashPrefix = sha1Hash.substring(0, 5)
    const hashSuffix = sha1Hash.substring(5)

    // Call Have I Been Pwned API
    const response = await fetch(`https://api.pwnedpasswords.com/range/${hashPrefix}`)
    
    if (!response.ok) {
      throw new Error('Failed to fetch from HIBP API')
    }

    const data = await response.text()
    
    // Parse the response to find matches
    const hashes = data.split('\n')
    let breachCount = 0
    
    for (const line of hashes) {
      const [suffix, count] = line.split(':')
      if (suffix.trim() === hashSuffix) {
        breachCount = parseInt(count)
        break
      }
    }

    return NextResponse.json({
      breachCount,
      hashPrefix,
      hashSuffix: hashSuffix.substring(0, 3) + '...', // Only show partial suffix
      message: breachCount > 0 
        ? `This password has been found in ${breachCount} data breach(es)`
        : 'This password has not been found in any known data breaches'
    })

  } catch (error) {
    console.error('Error checking password:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to check password',
        details: error.message 
      },
      { status: 500 }
    )
  }
}