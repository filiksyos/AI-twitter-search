export interface TwitterUser {
  id: string
  username: string
  name: string
  profile_image_url?: string
  verified?: boolean
  public_metrics?: {
    followers_count: number
    following_count: number
    tweet_count: number
  }
}

export interface TwitterMedia {
  media_key: string
  type: 'photo' | 'video' | 'animated_gif'
  url?: string
  preview_image_url?: string
  width?: number
  height?: number
}

export interface TwitterSearchResult {
  id: string
  text: string
  author: TwitterUser
  created_at: string
  public_metrics: {
    retweet_count: number
    like_count: number
    reply_count: number
    quote_count: number
  }
  referenced_tweets?: Array<{
    type: 'retweeted' | 'quoted' | 'replied_to'
    id: string
  }>
  attachments?: {
    media_keys?: string[]
  }
  media?: TwitterMedia[]
  context_annotations?: Array<{
    domain: {
      id: string
      name: string
      description: string
    }
    entity: {
      id: string
      name: string
      description?: string
    }
  }>
}

export interface TwitterSearchResponse {
  data: TwitterSearchResult[]
  meta: {
    newest_id: string
    oldest_id: string
    result_count: number
    next_token?: string
  }
  includes?: {
    users?: TwitterUser[]
    media?: TwitterMedia[]
  }
}