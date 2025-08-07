'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LoadingSpinner, LoadingDots } from '@/components/ui/loading'
import { SearchResults } from '@/components/search-results'
import { QueryProgress } from '@/components/query-progress'
import { Search, Sparkles, RefreshCw } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { TwitterSearchResult } from '@/types/twitter'

interface SearchState {
  isSearching: boolean
  currentQuery: string
  originalQuery: string
  results: TwitterSearchResult[]
  searchIteration: number
  maxIterations: number
  queryHistory: string[]
}

export function SearchInterface() {
  const [query, setQuery] = useState('')
  const [demoMode, setDemoMode] = useState(true) // Demo mode disabled by default
  const [searchState, setSearchState] = useState<SearchState>({
    isSearching: false,
    currentQuery: '',
    originalQuery: '',
    results: [],
    searchIteration: 0,
    maxIterations: 3,
    queryHistory: []
  })

  const handleSearch = async () => {
    if (!query.trim()) {
      toast.error('Please enter a search query')
      return
    }

    setSearchState({
      isSearching: true,
      currentQuery: query,
      originalQuery: query,
      results: [],
      searchIteration: 0,
      maxIterations: 3,
      queryHistory: []
    })

    try {
      // Start the iterative search process
      await performIterativeSearch(query)
    } catch (error) {
      console.error('Search error:', error)
      toast.error('Search failed. Please try again.')
      setSearchState(prev => ({ ...prev, isSearching: false }))
    }
  }

  const performIterativeSearch = async (initialQuery: string) => {
    let currentQuery = initialQuery
    let allResults: TwitterSearchResult[] = []
    let iteration = 0
    const maxIterations = 3
    const queryHistory = [initialQuery]
    let rateLimitHit = false

    for (iteration = 0; iteration < maxIterations; iteration++) {
      setSearchState(prev => ({
        ...prev,
        searchIteration: iteration + 1,
        currentQuery,
        queryHistory: [...queryHistory]
      }))

      try {
        // Search Twitter with current query (use demo mode if enabled)
        const searchResults = await searchTwitter(currentQuery, demoMode)
        allResults = [...allResults, ...searchResults]

        // Update results in real-time
        setSearchState(prev => ({
          ...prev,
          results: allResults
        }))

        // If we have good results and it's not the first iteration, we might stop early
        if (searchResults.length > 5 && iteration > 0) {
          break
        }

        // Generate improved query for next iteration (if not the last iteration)
        if (iteration < maxIterations - 1) {
          const improvedQuery = await generateImprovedQuery(
            initialQuery,
            currentQuery,
            searchResults,
            queryHistory
          )
          
          if (improvedQuery && improvedQuery !== currentQuery) {
            currentQuery = improvedQuery
            queryHistory.push(improvedQuery)
          } else {
            // If AI can't improve the query, break early
            break
          }
        }
      } catch (error: any) {
        // Handle rate limit errors gracefully
        if (error.message?.includes('rate limit')) {
          console.log(`⚠️ Rate limit hit on iteration ${iteration + 1}, stopping search`)
          rateLimitHit = true
          break
        } else {
          // Re-throw other errors
          throw error
        }
      }
    }

    setSearchState(prev => ({
      ...prev,
      isSearching: false
    }))

    if (rateLimitHit) {
      toast.success(`Search completed! Found ${allResults.length} results. (Rate limit reached, stopped early)`)
    } else {
      toast.success(`Search completed! Found ${allResults.length} results across ${iteration + 1} iterations.`)
    }
  }

  const searchTwitter = async (searchQuery: string, demoMode: boolean = false): Promise<TwitterSearchResult[]> => {
    const response = await fetch('/api/search/twitter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: searchQuery, demoMode }),
    })

    if (!response.ok) {
      throw new Error('Twitter search failed')
    }

    const data = await response.json()
    return data.results || []
  }

  const generateImprovedQuery = async (
    originalQuery: string,
    currentQuery: string,
    results: TwitterSearchResult[],
    queryHistory: string[]
  ): Promise<string | null> => {
    const response = await fetch('/api/search/improve-query', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        originalQuery,
        currentQuery,
        results: results.slice(0, 5), // Send only top 5 results for context
        queryHistory,
      }),
    })

    if (!response.ok) {
      throw new Error('Query improvement failed')
    }

    const data = await response.json()
    return data.improvedQuery
  }

  const resetSearch = () => {
    setSearchState({
      isSearching: false,
      currentQuery: '',
      originalQuery: '',
      results: [],
      searchIteration: 0,
      maxIterations: 3,
      queryHistory: []
    })
    setQuery('')
  }

  return (
    <div className="space-y-6">
      {/* Search Input */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            AI-Powered Twitter Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="What would you like to search for on Twitter?"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !searchState.isSearching && handleSearch()}
                  disabled={searchState.isSearching}
                  className="text-lg py-3"
                />
              </div>
            <div className="flex gap-2">
              <Button
                onClick={handleSearch}
                disabled={searchState.isSearching || !query.trim()}
                size="lg"
                className="flex items-center gap-2"
              >
                {searchState.isSearching ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                Search
              </Button>
              {searchState.results.length > 0 && (
                <Button
                  onClick={resetSearch}
                  variant="outline"
                  size="lg"
                  className="flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Reset
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Progress */}
      {searchState.isSearching && (
        <QueryProgress
          currentIteration={searchState.searchIteration}
          maxIterations={searchState.maxIterations}
          currentQuery={searchState.currentQuery}
          queryHistory={searchState.queryHistory}
        />
      )}

      {/* Loading State */}
      {searchState.isSearching && (
        <Card>
          <CardContent className="py-8">
            <div className="text-center space-y-4">
              <LoadingDots />
              <p className="text-muted-foreground">
                {searchState.searchIteration === 1 && 'Analyzing your query and searching Twitter...'}
                {searchState.searchIteration === 2 && 'Refining search based on initial results...'}
                {searchState.searchIteration === 3 && 'Final optimization for best results...'}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search Results */}
      {searchState.results.length > 0 && (
        <SearchResults
          results={searchState.results}
          originalQuery={searchState.originalQuery}
          isSearching={searchState.isSearching}
        />
      )}
    </div>
  )
}
