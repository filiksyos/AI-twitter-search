'use client'

import { TwitterSearchResult } from '@/types/twitter'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Heart, MessageCircle, Repeat2, Share, ExternalLink, CheckCircle } from 'lucide-react'
import { formatRelativeTime, formatNumber } from '@/lib/utils'

interface TweetCardProps {
  tweet: TwitterSearchResult
}

export function TweetCard({ tweet }: TweetCardProps) {
  const tweetUrl = `https://twitter.com/${tweet.author.username}/status/${tweet.id}`
  
  return (
    <Card className="hover:shadow-lg transition-all duration-200 animate-fade-in">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Author Info */}
          <div className="flex items-start gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage 
                src={tweet.author.profile_image_url} 
                alt={tweet.author.name}
              />
              <AvatarFallback>
                {tweet.author.name?.charAt(0)?.toUpperCase() || '?'}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-foreground truncate">
                  {tweet.author.name}
                </h3>
                {tweet.author.verified && (
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                )}
                <span className="text-muted-foreground">@{tweet.author.username}</span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground text-sm">
                  {formatRelativeTime(new Date(tweet.created_at))}
                </span>
              </div>
              
              {tweet.author.public_metrics && (
                <p className="text-sm text-muted-foreground">
                  {formatNumber(tweet.author.public_metrics.followers_count)} followers
                </p>
              )}
            </div>

            <a
              href={tweetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-blue-600 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Tweet Content */}
          <div className="space-y-3">
            <p className="text-foreground leading-relaxed whitespace-pre-wrap">
              {tweet.text}
            </p>

            {/* Media */}
            {tweet.media && tweet.media.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {tweet.media.slice(0, 4).map((media) => (
                  <div key={media.media_key} className="relative">
                    {media.type === 'photo' && media.url && (
                      <img
                        src={media.url}
                        alt="Tweet media"
                        className="rounded-lg w-full h-32 object-cover"
                      />
                    )}
                    {media.type === 'video' && media.preview_image_url && (
                      <div className="relative">
                        <img
                          src={media.preview_image_url}
                          alt="Video thumbnail"
                          className="rounded-lg w-full h-32 object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="bg-black/50 rounded-full p-2">
                            <div className="w-0 h-0 border-l-8 border-l-white border-y-4 border-y-transparent ml-1" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Context Annotations */}
            {tweet.context_annotations && tweet.context_annotations.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tweet.context_annotations.slice(0, 3).map((annotation, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {annotation.entity.name}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Engagement Metrics */}
          <div className="flex items-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">{formatNumber(tweet.public_metrics.reply_count)}</span>
            </div>
            
            <div className="flex items-center gap-2 hover:text-green-600 transition-colors">
              <Repeat2 className="w-4 h-4" />
              <span className="text-sm">{formatNumber(tweet.public_metrics.retweet_count)}</span>
            </div>
            
            <div className="flex items-center gap-2 hover:text-red-600 transition-colors">
              <Heart className="w-4 h-4" />
              <span className="text-sm">{formatNumber(tweet.public_metrics.like_count)}</span>
            </div>
            
            <div className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <Share className="w-4 h-4" />
              <span className="text-sm">{formatNumber(tweet.public_metrics.quote_count)}</span>
            </div>
          </div>

          {/* Referenced Tweet Info */}
          {tweet.referenced_tweets && tweet.referenced_tweets.length > 0 && (
            <div className="pt-2 border-t">
              <p className="text-sm text-muted-foreground">
                {tweet.referenced_tweets[0].type === 'retweeted' && '🔄 Retweeted'}
                {tweet.referenced_tweets[0].type === 'quoted' && '💬 Quoted'}
                {tweet.referenced_tweets[0].type === 'replied_to' && '↩️ Reply to'}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}