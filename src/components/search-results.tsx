'use client'

import { TwitterSearchResult } from '@/types/twitter'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TweetCard } from '@/components/tweet-card'
import { Search, TrendingUp, Users, MessageCircle } from 'lucide-react'
import { formatNumber } from '@/lib/utils'

interface SearchResultsProps {
  results: TwitterSearchResult[]
  originalQuery: string
  isSearching: boolean
}

export function SearchResults({ results, originalQuery, isSearching }: SearchResultsProps) {
  if (results.length === 0) {
    return null
  }

  // Calculate statistics
  const totalLikes = results.reduce((sum, tweet) => sum + tweet.public_metrics.like_count, 0)
  const totalRetweets = results.reduce((sum, tweet) => sum + tweet.public_metrics.retweet_count, 0)
  const totalReplies = results.reduce((sum, tweet) => sum + tweet.public_metrics.reply_count, 0)
  const uniqueAuthors = new Set(results.map(tweet => tweet.author.id)).size

  return (
    <div className="space-y-6">
      {/* Results Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5 text-green-600" />
            Search Results for "{originalQuery}"
            {isSearching && <Badge variant="outline">Searching...</Badge>}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center gap-1">
                <MessageCircle className="w-4 h-4 text-blue-600" />
                <span className="text-2xl font-bold">{results.length}</span>
              </div>
              <p className="text-sm text-muted-foreground">Tweets Found</p>
            </div>
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center gap-1">
                <Users className="w-4 h-4 text-purple-600" />
                <span className="text-2xl font-bold">{uniqueAuthors}</span>
              </div>
              <p className="text-sm text-muted-foreground">Unique Authors</p>
            </div>
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center gap-1">
                <TrendingUp className="w-4 h-4 text-red-600" />
                <span className="text-2xl font-bold">{formatNumber(totalLikes)}</span>
              </div>
              <p className="text-sm text-muted-foreground">Total Likes</p>
            </div>
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center gap-1">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-2xl font-bold">{formatNumber(totalRetweets)}</span>
              </div>
              <p className="text-sm text-muted-foreground">Total Retweets</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tweet Results */}
      <div className="space-y-4">
        {results.map((tweet) => (
          <TweetCard key={tweet.id} tweet={tweet} />
        ))}
      </div>

      {isSearching && (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              🔍 Still searching for more relevant results...
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}