import { NextRequest, NextResponse } from 'next/server'
import { searchTweets, buildSearchQuery } from '@/lib/twitter'
import { generateSearchQuery } from '@/lib/ai'
import { mockTweets } from '@/lib/mock-data'

export async function POST(request: NextRequest) {
  try {
    const { query, demoMode = false } = await request.json()

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Query is required and must be a string' },
        { status: 400 }
      )
    }

    // Demo mode with mock data
    if (demoMode) {
      console.log('🎭 Demo mode: Using mock data for query:', query)
      
      // Simulate some processing time
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Filter mock tweets based on query keywords
      const queryWords = query.toLowerCase().split(' ')
      const filteredMockTweets = mockTweets.filter(tweet => 
        queryWords.some(word => 
          tweet.text.toLowerCase().includes(word) ||
          tweet.author.name.toLowerCase().includes(word) ||
          tweet.author.username.toLowerCase().includes(word)
        )
      )

      return NextResponse.json({
        results: filteredMockTweets.length > 0 ? filteredMockTweets : mockTweets,
        query: query,
        originalQuery: query,
        resultCount: filteredMockTweets.length > 0 ? filteredMockTweets.length : mockTweets.length,
        demoMode: true
      })
    }

    // Real Twitter API mode
    // Check if required environment variables are set
    if (!process.env.TWITTER_API_KEY || !process.env.TWITTER_API_SECRET) {
      return NextResponse.json(
        { error: 'Twitter API configuration is missing' },
        { status: 500 }
      )
    }

    // For the first search, we can optionally use AI to optimize the query
    // For subsequent searches, the query is already optimized by the improve-query endpoint
    let searchQuery = query
    
    // If this looks like a natural language query (not already a Twitter search query),
    // use AI to convert it to an optimized Twitter search query
    if (!query.includes('OR') && !query.includes('AND') && !query.includes('-is:retweet')) {
      try {
        searchQuery = await generateSearchQuery(query)
      } catch (error) {
        console.warn('Failed to generate AI query, using basic query:', error)
        searchQuery = buildSearchQuery(query)
      }
    } else {
      searchQuery = buildSearchQuery(query)
    }

    console.log(`Searching Twitter with query: "${searchQuery}"`)

    const results = await searchTweets(searchQuery, 20)

    return NextResponse.json({
      results,
      query: searchQuery,
      originalQuery: query,
      resultCount: results.length
    })

  } catch (error) {
    console.error('Twitter search API error:', error)
    
    if (error instanceof Error) {
      if (error.message.includes('rate limit')) {
        return NextResponse.json(
          { error: error.message },
          { status: 429 }
        )
      }
      
      if (error.message.includes('authentication')) {
        return NextResponse.json(
          { error: 'Twitter API authentication failed' },
          { status: 401 }
        )
      }
    }

    return NextResponse.json(
      { error: 'Failed to search Twitter. Please try again.' },
      { status: 500 }
    )
  }
}