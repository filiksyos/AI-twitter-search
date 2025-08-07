import { TwitterApi } from 'twitter-api-v2'
import { TwitterSearchResponse, TwitterSearchResult } from '@/types/twitter'

// Create Twitter API client with proper OAuth 2.0 Application-Only auth
console.log('🔑 Setting up Twitter API client...')

// For search API, we need OAuth 2.0 Application-Only authentication
// This requires getting a bearer token using app credentials
async function getAppOnlyToken(): Promise<string> {
  if (!process.env.TWITTER_API_KEY || !process.env.TWITTER_API_SECRET) {
    throw new Error('Twitter API credentials missing')
  }

  const client = new TwitterApi({
    appKey: process.env.TWITTER_API_KEY,
    appSecret: process.env.TWITTER_API_SECRET,
  })

  // Get app-only bearer token
  const appOnlyClient = await client.appLogin()
  return appOnlyClient.bearerToken!
}

// Initialize client - we'll create it dynamically in the search function
let appOnlyClient: TwitterApi | null = null
let requestCount = 0

function logRequest(type: string) {
  requestCount++
  console.log(`🔢 Twitter API Request #${requestCount}: ${type}`)
}

export async function searchTweets(query: string, maxResults: number = 20): Promise<TwitterSearchResult[]> {
  try {
    // Initialize app-only client if not already done
    if (!appOnlyClient) {
      console.log('🔑 Initializing Twitter App-Only client...')
      logRequest('appLogin()')
      const client = new TwitterApi({
        appKey: process.env.TWITTER_API_KEY!,
        appSecret: process.env.TWITTER_API_SECRET!,
      })
      appOnlyClient = await client.appLogin()
      console.log('✅ Twitter App-Only client initialized')
    }

    console.log('🔍 Searching Twitter with query:', query)
    logRequest('v2.search()')
    const response = await appOnlyClient.v2.search(query, {
      max_results: Math.min(maxResults, 100), // Twitter API limit
      'tweet.fields': [
        'created_at',
        'public_metrics',
        'context_annotations',
        'referenced_tweets',
        'attachments',
        'author_id',
        'conversation_id',
        'in_reply_to_user_id',
        'lang',
        'possibly_sensitive',
        'reply_settings',
        'source'
      ],
      'user.fields': [
        'username',
        'name',
        'profile_image_url',
        'verified',
        'public_metrics',
        'description',
        'location',
        'created_at'
      ],
      'media.fields': [
        'type',
        'url',
        'preview_image_url',
        'width',
        'height',
        'alt_text'
      ],
      expansions: [
        'author_id',
        'attachments.media_keys',
        'referenced_tweets.id',
        'in_reply_to_user_id'
      ]
    })

    // Debug the response structure
    console.log('🔍 Twitter API Response Structure:', {
      hasData: !!response.data,
      dataType: typeof response.data,
      dataLength: response.data?.length,
      metaExists: !!response.meta,
      includesExists: !!response.includes,
      sampleTweet: response.data?.[0] ? Object.keys(response.data[0]) : 'no tweets'
    })

    if (!response.data) {
      console.log('📭 No data in response')
      return []
    }

    // Ensure response.data is an array
    if (!Array.isArray(response.data)) {
      console.error('🚨 response.data is not an array:', typeof response.data)
      console.error('🚨 Full response.data:', JSON.stringify(response.data, null, 2))
      return []
    }

    if (response.data.length === 0) {
      console.log('📭 No tweets found in response')
      return []
    }

    // Create lookup maps for includes
    const usersMap = new Map()
    const mediaMap = new Map()

    if (response.includes?.users) {
      response.includes.users.forEach(user => {
        usersMap.set(user.id, user)
      })
    }

    if (response.includes?.media) {
      response.includes.media.forEach(media => {
        mediaMap.set(media.media_key, media)
      })
    }

    console.log(`✅ Processing ${response.data.length} tweets...`)

    try {
      // Transform the response to match our type
      const results: TwitterSearchResult[] = response.data.map(tweet => {
        const author = usersMap.get(tweet.author_id!)
        
        // Get media attachments
        let media = undefined
        if (tweet.attachments?.media_keys) {
          media = tweet.attachments.media_keys
            .map(key => mediaMap.get(key))
            .filter(Boolean)
        }

        return {
          id: tweet.id,
          text: tweet.text,
          author: {
            id: author?.id || tweet.author_id!,
            username: author?.username || 'unknown',
            name: author?.name || 'Unknown User',
            profile_image_url: author?.profile_image_url,
            verified: author?.verified || false,
            public_metrics: author?.public_metrics
          },
          created_at: tweet.created_at!,
          public_metrics: tweet.public_metrics!,
          referenced_tweets: tweet.referenced_tweets,
          attachments: tweet.attachments,
          media,
          context_annotations: tweet.context_annotations
        }
      })

      console.log(`✅ Successfully processed ${results.length} tweets`)
      return results
    } catch (mapError) {
      console.error('🚨 Error mapping tweet data:', mapError)
      console.error('🚨 Sample tweet structure:', JSON.stringify(response.data[0], null, 2))
      throw mapError
    }
  } catch (error: any) {
    console.error('🔴 Twitter API Error Details:', {
      error: error.message,
      code: error.code,
      data: error.data,
      headers: error.headers,
      rateLimit: error.rateLimit
    })
    
    if (error.data) {
      console.error('🔴 Twitter API Response Data:', JSON.stringify(error.data, null, 2))
    }
    
    // Handle rate limiting specifically
    if (error.code === 429) {
      const resetTime = error.headers?.[`x-rate-limit-reset`] || error.rateLimit?.reset
      if (resetTime) {
        const resetDate = new Date(resetTime * 1000)
        const now = new Date()
        const waitMinutes = Math.ceil((resetDate.getTime() - now.getTime()) / 60000)
        
        throw new Error(`Twitter API rate limit exceeded. Please wait ${waitMinutes} minutes until ${resetDate.toLocaleTimeString()} and try again.`)
      } else {
        throw new Error('Twitter API rate limit exceeded. Please try again later.')
      }
    }
    
    throw new Error('Failed to search Twitter')
  }
}

export function buildSearchQuery(userInput: string): string {
  // Basic query cleaning - keep it simple
  let query = userInput.trim()
  
  // Remove quotes if they wrap the entire query
  if (query.startsWith('"') && query.endsWith('"')) {
    query = query.slice(1, -1)
  }
  
  // Don't add restrictive filters - let the user find content
  return query
}