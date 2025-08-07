import { NextRequest, NextResponse } from 'next/server'
import { generateImprovedQuery } from '@/lib/ai'
import { TwitterSearchResult } from '@/types/twitter'

export async function POST(request: NextRequest) {
  try {
    const { 
      originalQuery, 
      currentQuery, 
      results, 
      queryHistory 
    } = await request.json()

    // Validate required fields
    if (!originalQuery || !currentQuery || !Array.isArray(queryHistory)) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if AI API is configured
    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: 'AI API configuration is missing' },
        { status: 500 }
      )
    }

    // Limit results to prevent token overflow
    const limitedResults: TwitterSearchResult[] = (results || []).slice(0, 5)

    console.log(`Improving query from: "${currentQuery}"`)

    const improvedQuery = await generateImprovedQuery(
      originalQuery,
      currentQuery,
      limitedResults,
      queryHistory
    )

    console.log(`Improved query to: "${improvedQuery}"`)

    return NextResponse.json({
      improvedQuery,
      originalQuery,
      currentQuery,
      queryHistory
    })

  } catch (error) {
    console.error('Query improvement API error:', error)
    
    if (error instanceof Error) {
      if (error.message.includes('rate limit') || error.message.includes('quota')) {
        return NextResponse.json(
          { error: 'AI API rate limit exceeded. Please try again later.' },
          { status: 429 }
        )
      }
      
      if (error.message.includes('authentication') || error.message.includes('API key')) {
        return NextResponse.json(
          { error: 'AI API authentication failed' },
          { status: 401 }
        )
      }
    }

    return NextResponse.json(
      { error: 'Failed to improve query. Please try again.' },
      { status: 500 }
    )
  }
}