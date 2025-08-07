import { NextRequest, NextResponse } from 'next/server'
import { TwitterApi } from 'twitter-api-v2'

export async function GET(request: NextRequest) {
  try {
    console.log('🧪 Testing Twitter API credentials...')
    console.log('🔑 Bearer token exists:', !!process.env.TWITTER_BEARER_TOKEN)
    console.log('🔑 API Key exists:', !!process.env.TWITTER_API_KEY)
    console.log('🔑 API Secret exists:', !!process.env.TWITTER_API_SECRET)

    // Test 1: Bearer Token approach
    if (process.env.TWITTER_BEARER_TOKEN) {
      try {
        console.log('🧪 Testing Bearer Token...')
        const bearerClient = new TwitterApi(process.env.TWITTER_BEARER_TOKEN)
        
        // Simple test - get user by username
        const result = await bearerClient.v2.userByUsername('twitter')
        console.log('✅ Bearer Token works!', result.data?.name)
        
        return NextResponse.json({
          success: true,
          method: 'bearer_token',
          user: result.data
        })
      } catch (error: any) {
        console.error('❌ Bearer Token failed:', error.message)
        console.error('Bearer Token Error Details:', {
          code: error.code,
          data: error.data
        })
      }
    }

    // Test 2: App-Only OAuth 2.0 approach (correct method)
    if (process.env.TWITTER_API_KEY && process.env.TWITTER_API_SECRET) {
      try {
        console.log('🧪 Testing App-Only OAuth 2.0...')
        const client = new TwitterApi({
          appKey: process.env.TWITTER_API_KEY,
          appSecret: process.env.TWITTER_API_SECRET,
        })
        
        // Get app-only token first
        const appOnlyClient = await client.appLogin()
        console.log('✅ App-Only token obtained!')
        
        // Test search with app-only client
        const searchResult = await appOnlyClient.v2.search('hello', { max_results: 10 })
        console.log('✅ App-Only OAuth 2.0 works for search!')
        
        return NextResponse.json({
          success: true,
          method: 'app_only_oauth2',
          resultsCount: searchResult.data?.length || 0
        })
      } catch (error: any) {
        console.error('❌ App-Only OAuth 2.0 failed:', error.message)
        console.error('App-Only Error Details:', {
          code: error.code,
          data: error.data
        })
      }
    }

    return NextResponse.json({
      success: false,
      error: 'All authentication methods failed'
    }, { status: 500 })

  } catch (error: any) {
    console.error('🔴 Test endpoint error:', error)
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 })
  }
}