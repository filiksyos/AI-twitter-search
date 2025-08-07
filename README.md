# AI Twitter Search 🔍✨

An intelligent Twitter search application powered by AI that automatically refines search queries to find the most relevant and engaging content.

## 🚀 Features

- **AI-Powered Query Generation**: Converts natural language into optimized Twitter search queries
- **Iterative Search Refinement**: Automatically improves search queries based on result analysis
- **Real-time Results**: Live display of search progress and results
- **Beautiful UI**: Modern interface built with Radix UI and Tailwind CSS
- **Engagement Metrics**: Comprehensive analytics for each search result
- **Responsive Design**: Works seamlessly on desktop and mobile

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **AI Integration**: OpenRouter API (GPT-4o-mini)
- **Twitter Integration**: Twitter API v2
- **Deployment**: Vercel-ready

## 📋 Prerequisites

Before running the application, you'll need:

1. **Twitter API v2 Access**
   - Bearer Token (for search functionality)
   - Get it from [Twitter Developer Portal](https://developer.twitter.com/)

2. **OpenRouter API Key**
   - Sign up at [OpenRouter](https://openrouter.ai/)
   - Get your API key for AI-powered query generation

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-twitter-search
   ```

2. **Install dependencies**
   ```bash
   pnpm install --save
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Fill in your API keys in `.env.local`:
   ```env
   # OpenRouter API
   OPENROUTER_API_KEY=your_openrouter_api_key_here

   # Twitter API v2
   TWITTER_BEARER_TOKEN=your_twitter_bearer_token_here
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 How It Works

### 1. Search Query Generation
When you enter a natural language query like "AI research papers", the application:
- Uses AI to convert it into an optimized Twitter search query
- Applies Twitter search operators for better results
- Adds filters to exclude retweets and focus on quality content

### 2. Iterative Search Process
The AI system performs up to 3 search iterations:
- **Iteration 1**: Initial search with AI-optimized query
- **Iteration 2**: Analyzes results and refines the query
- **Iteration 3**: Final optimization based on cumulative insights

### 3. Result Analysis
For each iteration, the AI analyzes:
- Engagement metrics (likes, retweets, replies)
- Content relevance and quality
- Common topics and hashtags
- Author credibility and reach

## 🔍 Search Examples

**Input**: "machine learning tutorials"
**AI Query**: `(machine learning OR ML OR "deep learning") (tutorial OR guide OR course) -is:retweet lang:en min_faves:5`

**Input**: "climate change research"
**AI Query**: `("climate change" OR "global warming") (research OR study OR report OR paper) -is:retweet lang:en`

**Input**: "startup funding news"
**AI Query**: `(startup OR "start-up") (funding OR investment OR "seed round" OR "Series A") -is:retweet lang:en min_faves:10`

## 📊 Features Breakdown

### 🎨 User Interface
- Clean, modern design with dark/light mode support
- Real-time search progress indicators
- Responsive layout for all device sizes
- Smooth animations and transitions

### 🤖 AI Intelligence
- Natural language to Twitter query conversion
- Result-based query refinement
- Engagement pattern analysis
- Smart filtering and optimization

### 📱 Search Results
- Comprehensive tweet display with media support
- Author information and verification badges
- Engagement metrics and timestamps
- Direct links to original tweets
- Context annotations and topics

### 📈 Analytics
- Search result statistics
- Engagement summaries
- Query evolution tracking
- Performance metrics

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Connect your GitHub repository to Vercel
   - Add environment variables in Vercel dashboard
   - Deploy automatically

3. **Set Environment Variables**
   In your Vercel dashboard, add:
   - `OPENROUTER_API_KEY`
   - `TWITTER_BEARER_TOKEN`

## 🔒 API Keys Setup

### Twitter API v2 Setup

1. Go to [Twitter Developer Portal](https://developer.twitter.com/)
2. Create a new app or use existing one
3. Navigate to "Keys and tokens"
4. Copy the "Bearer Token"
5. Add it to your `.env.local` file

### OpenRouter API Setup

1. Sign up at [OpenRouter](https://openrouter.ai/)
2. Go to "API Keys" in your dashboard
3. Create a new API key
4. Add it to your `.env.local` file

## 🎨 Customization

### Modifying Search Behavior

Edit `src/lib/ai.ts` to customize:
- AI prompt templates
- Search refinement logic
- Result analysis criteria

### Styling Changes

Edit `tailwind.config.ts` and component files to customize:
- Color schemes
- Typography
- Layout and spacing
- Animation timing

### Adding Features

The modular architecture makes it easy to add:
- User authentication
- Search history
- Result export
- Advanced filters
- Scheduling features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the [GitHub Issues](link-to-issues) page
2. Review the environment variable setup
3. Verify your API keys are correct
4. Check API rate limits

## 🌟 Acknowledgments

- Inspired by [Contentport](https://github.com/joschan21/contentport)
- Built with [Radix UI](https://www.radix-ui.com/)
- Powered by [OpenRouter AI](https://openrouter.ai/)
- Twitter integration via [Twitter API v2](https://developer.twitter.com/en/docs/twitter-api)

---

**Built with ❤️ using Next.js, TypeScript, and AI**