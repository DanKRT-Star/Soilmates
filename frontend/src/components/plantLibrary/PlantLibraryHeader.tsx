import { Button } from '@/components/ui/button'
import { RotateCcw } from 'lucide-react'
import SearchBar from '@/components/common/SearchBar'
import PlantFilters from './PlantFilter'
import type { PerenualSearchParams } from '@/types/plantLibrary'

interface PlantLibraryHeaderProps {
  searchInput: string
  onSearchChange: (value: string) => void
  filters: PerenualSearchParams
  onFilterChange: (filters: PerenualSearchParams) => void
  onClearAll: () => void
  isLoading?: boolean
  totalResults?: number
  debouncedSearch?: string
}

const PlantLibraryHeader = ({
  searchInput,
  onSearchChange,
  filters,
  onFilterChange,
  onClearAll,
  isLoading = false,
  totalResults,
  debouncedSearch
}: PlantLibraryHeaderProps) => {
  const hasActiveFiltersOrSearch = searchInput || Object.keys(filters).length > 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Plant Encyclopedia</h1>
        <p className="text-muted-foreground">
          Discover and learn about thousands of plant species
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <SearchBar
          placeholder="Search for plants..."
          value={searchInput}
          onChange={onSearchChange}
          disabled={isLoading}
        />
        
        <div className="flex gap-2">
          <PlantFilters 
            filters={filters} 
            onFilterChange={onFilterChange}
            disabled={isLoading}
          />
          {hasActiveFiltersOrSearch && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClearAll} 
              title="Clear all filters and search"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {!isLoading && totalResults !== undefined && totalResults > 0 && (
        <p className="text-sm text-muted-foreground">
          Found {totalResults.toLocaleString()} {totalResults === 1 ? 'plant' : 'plants'}
          {debouncedSearch && ` matching "${debouncedSearch}"`}
        </p>
      )}
    </div>
  )
}

export default PlantLibraryHeader