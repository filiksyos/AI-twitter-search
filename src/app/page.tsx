import { SearchInterface } from '@/components/search-interface'
import { Header } from '@/components/header'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              AI Twitter Search
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Intelligent Twitter search powered by AI. Get better results with automated query refinement.
            </p>
          </div>
          <SearchInterface />
        </div>
      </div>
    </main>
  )
}