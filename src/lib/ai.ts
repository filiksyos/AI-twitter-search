import { createOpenAI } from '@ai-sdk/openai'
import { generateText } from 'ai'
import { TwitterSearchResult } from '@/types/twitter'

// Configure OpenRouter provider
const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
})

export async function generateImprovedQuery(
  originalQuery: string,
  currentQuery: string,
  results: TwitterSearchResult[],
  queryHistory: string[]
): Promise<string> {
  try {
    // Analyze the results to understand what's working and what's not
    const resultsAnalysis = analyzeSearchResults(results)
    
    const prompt = `You are an expert at creating effective Twitter search queries. 

Original user query: "${originalQuery}"
Current search query: "${currentQuery}"
Previous queries tried: ${queryHistory.join(', ')}

Analysis of current results:
- Number of results: ${results.length}
- Average engagement: ${resultsAnalysis.avgEngagement}
- Top topics mentioned: ${resultsAnalysis.topTopics.join(', ')}
- Common authors: ${resultsAnalysis.commonAuthors.join(', ')}

Based on this analysis, generate an improved Twitter search query that will find more relevant and higher-quality results. 

Rules:
1. Keep the core intent of the original query
2. Use Twitter search operators effectively (e.g., OR, AND, -, quotes, hashtags)
3. Consider adding relevant hashtags, keywords, or filters
4. Avoid queries that have already been tried
5. Focus on finding quality content with good engagement
6. Keep the query under 500 characters
7. If the current results are already very good (high engagement, relevant content), suggest only minor improvements

Return ONLY the improved search query, nothing else.`

    const response = await generateText({
      model: openrouter('openai/gpt-4o-mini'),
      prompt,
      maxTokens: 100,
      temperature: 0.7,
    })

    const improvedQuery = response.text.trim()
    
    // Basic validation
    if (improvedQuery.length > 500) {
      return currentQuery // Return current if generated query is too long
    }
    
    if (queryHistory.includes(improvedQuery)) {
      return currentQuery // Return current if we've already tried this
    }
    
    return improvedQuery
  } catch (error) {
    console.error('AI query improvement error:', error)
    return currentQuery // Fallback to current query
  }
}

export async function generateSearchQuery(userInput: string): Promise<string> {
  try {
    const prompt = `Convert this user search intent into a simple, effective Twitter search query.

User input: "${userInput}"

Create a search query that:
1. Uses simple keywords and phrases 
2. Includes relevant hashtags when appropriate
3. Keeps it natural and not over-filtered
4. Focuses on finding actual content, not excluding too much
5. Keeps the query under 100 characters

Examples:
- "AI news" → "AI news OR #AI OR artificial intelligence"
- "climate change research" → "climate change research OR #ClimateScience"
- "cursor AI tips" → "cursor AI tips OR cursor editor"
- "react tutorials" → "react tutorial OR #ReactJS"

Important: Don't over-filter with too many exclusions or restrictions. Keep it simple and natural.

Return ONLY the optimized search query, nothing else.`

    const response = await generateText({
      model: openrouter('openai/gpt-4o-mini'),
      prompt,
      maxTokens: 100,
      temperature: 0.3,
    })

    return response.text.trim()
  } catch (error) {
    console.error('AI query generation error:', error)
    // Fallback to basic query construction
    return `"${userInput}" -is:retweet lang:en`
  }
}

function analyzeSearchResults(results: TwitterSearchResult[]) {
  if (results.length === 0) {
    return {
      avgEngagement: 0,
      topTopics: [],
      commonAuthors: []
    }
  }

  // Calculate average engagement
  const totalEngagement = results.reduce((sum, tweet) => 
    sum + tweet.public_metrics.like_count + tweet.public_metrics.retweet_count, 0
  )
  const avgEngagement = Math.round(totalEngagement / results.length)

  // Extract top topics from context annotations
  const topicCounts = new Map<string, number>()
  results.forEach(tweet => {
    tweet.context_annotations?.forEach(annotation => {
      const topic = annotation.entity.name
      topicCounts.set(topic, (topicCounts.get(topic) || 0) + 1)
    })
  })
  
  const topTopics = Array.from(topicCounts.entries())
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .map(([topic]) => topic)

  // Find common authors
  const authorCounts = new Map<string, number>()
  results.forEach(tweet => {
    const author = tweet.author.username
    authorCounts.set(author, (authorCounts.get(author) || 0) + 1)
  })
  
  const commonAuthors = Array.from(authorCounts.entries())
    .filter(([,count]) => count > 1)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3)
    .map(([author]) => author)

  return {
    avgEngagement,
    topTopics,
    commonAuthors
  }
}