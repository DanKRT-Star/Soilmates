import { useEffect, useState } from 'react'
import { Loader2, Leaf } from 'lucide-react'
import type { PerenualSearchParams } from '@/types/plantLibrary'
import { useInView } from 'react-intersection-observer'
import PlantLibraryCard from '@/components/plantLibrary/PlantLibraryCard'
import ErrorState from '@/components/plantLibrary/ErrorState'
import EmptyState from '@/components/plantLibrary/EmptyState'
import { usePlants } from '@/hooks/usePlants'
import { useDebounce } from '@/hooks/useDebounce'
import PlantLibraryHeader from '@/components/plantLibrary/PlantLibraryHeader'
const PlantLibraryPage = () => {
  const [searchInput, setSearchInput] = useState('')
  const [filters, setFilters] = useState<PerenualSearchParams>({})
  const debouncedSearch = useDebounce(searchInput, 500)
  
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
    refetch 
  } = usePlants({ q: debouncedSearch, ...filters })

  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: '100px', 
  })
  
  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  const allPlants = data?.pages.flatMap(page => page.data) || []
  const totalResults = data?.pages[0]?.total || 0

  const handleClearAll = () => {
    setSearchInput('')
    setFilters({})
  }

  const hasActiveFiltersOrSearch = Boolean(searchInput || Object.keys(filters).length > 0)

  return (
    <div className="space-y-6 pb-8">
      <PlantLibraryHeader
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        filters={filters}
        onFilterChange={setFilters}
        onClearAll={handleClearAll}
        isLoading={isLoading}
        totalResults={totalResults}
        debouncedSearch={debouncedSearch}
      />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i} 
              className="h-64 rounded-xl bg-muted animate-pulse"
              aria-label="Loading plant"
            />
          ))}
        </div>
      ) : isError ? (
        <ErrorState
          error={error}
          onRetry={refetch}
          imageSrc="/placeholder-error.svg" 
          imageAlt="Error loading plants"
        />
      ) : allPlants.length > 0 ? (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {allPlants.map((plant) => (
              <PlantLibraryCard key={plant.id} plant={plant} />
            ))}
          </div>

          {/* Infinite Scroll Trigger */}
          <div ref={ref} className="py-10 flex justify-center">
            {isFetchingNextPage ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-6 w-6 animate-spin"/>
                <span className="text-sm">Loading more plants...</span>
              </div>
            ) : hasNextPage ? (
              <div className="h-8" /> 
            ) : allPlants.length > 0 ? (
              <p className="text-muted-foreground text-sm italic flex items-center gap-2">
                <Leaf className="h-4 w-4" />
                You've reached the end of the forest 🌲
              </p>
            ) : null}
          </div>
        </>
      ) : (
        <EmptyState
          hasActiveFiltersOrSearch={hasActiveFiltersOrSearch}
          onClearFilters={handleClearAll}
          imageSrc="/placeholder-empty.jpg"
          imageAlt="No plants found"
        />
      )}
    </div>
  )
}

export default PlantLibraryPage