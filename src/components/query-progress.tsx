'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Clock, Sparkles } from 'lucide-react'

interface QueryProgressProps {
  currentIteration: number
  maxIterations: number
  currentQuery: string
  queryHistory: string[]
}

export function QueryProgress({ 
  currentIteration, 
  maxIterations, 
  currentQuery, 
  queryHistory 
}: QueryProgressProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-600" />
          AI Search Progress
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Iteration {currentIteration} of {maxIterations}</span>
              <span>{Math.round((currentIteration / maxIterations) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(currentIteration / maxIterations) * 100}%` }}
              />
            </div>
          </div>

          {/* Current Query */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Current Search Query:</h4>
            <Badge variant="outline" className="text-sm px-3 py-1">
              {currentQuery}
            </Badge>
          </div>

          {/* Query History */}
          {queryHistory.length > 1 && (
            <div className="space-y-2">
              <h4 className="font-medium text-sm">Query Evolution:</h4>
              <div className="space-y-2">
                {queryHistory.map((query, index) => (
                  <div key={index} className="flex items-center gap-2">
                    {index < currentIteration - 1 ? (
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    ) : index === currentIteration - 1 ? (
                      <Clock className="w-4 h-4 text-blue-600 flex-shrink-0 animate-pulse" />
                    ) : (
                      <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0" />
                    )}
                    <span className={`text-sm ${
                      index === currentIteration - 1 
                        ? 'text-blue-600 font-medium' 
                        : 'text-muted-foreground'
                    }`}>
                      {query}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}