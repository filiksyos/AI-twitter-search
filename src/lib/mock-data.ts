import { TwitterSearchResult } from '@/types/twitter'

export const mockTweets: TwitterSearchResult[] = [
  {
    id: '1',
    text: 'Just discovered some amazing new features in Cursor AI! The code completion is incredibly smart and saves me hours of development time. #CursorAI #DevTools',
    author: {
      id: 'user1',
      username: 'sarah_dev',
      name: 'Sarah Chen',
      profile_image_url: 'https://images.unsplash.com/photo-1494790108755-2616b612b4fd?w=100&h=100&fit=crop&crop=face',
      verified: true,
      public_metrics: {
        followers_count: 15420,
        following_count: 892,
        tweet_count: 3421
      }
    },
    created_at: '2025-01-15T10:30:00.000Z',
    public_metrics: {
      retweet_count: 89,
      like_count: 342,
      reply_count: 23,
      quote_count: 12
    },
    context_annotations: [
      {
        domain: { id: '1', name: 'Technology', description: 'Technology domain' },
        entity: { id: '1', name: 'Artificial Intelligence', description: 'AI and machine learning' }
      }
    ]
  },
  {
    id: '2',
    text: 'Pro tip for Cursor AI users: Use Ctrl+K to open the command palette and try "explain this code" - it\'s like having a senior developer reviewing your work! 🚀',
    author: {
      id: 'user2',
      username: 'tech_wizard',
      name: 'Alex Rodriguez',
      profile_image_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      verified: false,
      public_metrics: {
        followers_count: 8910,
        following_count: 445,
        tweet_count: 1205
      }
    },
    created_at: '2025-01-15T09:45:00.000Z',
    public_metrics: {
      retweet_count: 156,
      like_count: 678,
      reply_count: 45,
      quote_count: 28
    },
    context_annotations: [
      {
        domain: { id: '2', name: 'Software', description: 'Software development' },
        entity: { id: '2', name: 'Code Editor', description: 'Code editing tools' }
      }
    ]
  },
  {
    id: '3',
    text: 'The new Cursor AI autocomplete is next level. It actually understands context and suggests entire functions. This is what the future of coding looks like! 🤖✨',
    author: {
      id: 'user3',
      username: 'code_ninja',
      name: 'Maria Silva',
      profile_image_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      verified: true,
      public_metrics: {
        followers_count: 22340,
        following_count: 678,
        tweet_count: 5432
      }
    },
    created_at: '2025-01-15T08:20:00.000Z',
    public_metrics: {
      retweet_count: 234,
      like_count: 892,
      reply_count: 67,
      quote_count: 41
    },
    context_annotations: [
      {
        domain: { id: '1', name: 'Technology', description: 'Technology domain' },
        entity: { id: '3', name: 'Programming', description: 'Software programming' }
      }
    ]
  },
  {
    id: '4',
    text: 'Cursor AI just helped me debug a complex React component in seconds. The AI suggestions were spot on and saved me from hours of troubleshooting. Highly recommend! 👏',
    author: {
      id: 'user4',
      username: 'frontend_guru',
      name: 'David Kim',
      profile_image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      verified: false,
      public_metrics: {
        followers_count: 12750,
        following_count: 321,
        tweet_count: 2890
      }
    },
    created_at: '2025-01-15T07:55:00.000Z',
    public_metrics: {
      retweet_count: 98,
      like_count: 445,
      reply_count: 32,
      quote_count: 18
    },
    context_annotations: [
      {
        domain: { id: '4', name: 'Web Development', description: 'Web development domain' },
        entity: { id: '4', name: 'React', description: 'React framework' }
      }
    ]
  },
  {
    id: '5',
    text: 'Latest Cursor AI update includes improved Python support! The code suggestions are incredibly accurate for data science workflows. Perfect for my ML projects 📊🐍',
    author: {
      id: 'user5',
      username: 'data_scientist',
      name: 'Dr. Emily Watson',
      profile_image_url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face',
      verified: true,
      public_metrics: {
        followers_count: 18920,
        following_count: 567,
        tweet_count: 4123
      }
    },
    created_at: '2025-01-15T06:30:00.000Z',
    public_metrics: {
      retweet_count: 187,
      like_count: 623,
      reply_count: 41,
      quote_count: 25
    },
    context_annotations: [
      {
        domain: { id: '5', name: 'Data Science', description: 'Data science domain' },
        entity: { id: '5', name: 'Machine Learning', description: 'ML and AI' }
      }
    ]
  }
]