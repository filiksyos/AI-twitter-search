import { NextRequest, NextResponse } from 'next/server'
import { searchTweets, buildSearchQuery } from '@/lib/twitter'
import { generateSearchQuery } from '@/lib/ai'

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json()

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Query is required and must be a string' },
        { status: 400 }
      )
    }

    // Check if required environment variables are set
    if (!process.env.TWITTER_BEARER_TOKEN) {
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