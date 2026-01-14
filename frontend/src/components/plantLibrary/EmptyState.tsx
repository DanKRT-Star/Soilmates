// components/plant-library/EmptyState.tsx
import { Button } from '@/components/ui/button'
import { Leaf, RotateCcw } from 'lucide-react'

interface EmptyStateProps {
  hasActiveFiltersOrSearch?: boolean
  onClearFilters?: () => void
  title?: string
  description?: string
  imageSrc?: string
  imageAlt?: string
}

const EmptyState = ({
  hasActiveFiltersOrSearch = false,
  onClearFilters,
  description,
  imageSrc,
  imageAlt = "No plants illustration"
}: EmptyStateProps) => {
  const getMessage = () => {
    if (description) return description
    return hasActiveFiltersOrSearch 
      ? 'Try adjusting your filters or search term'
      : 'Start by searching for a plant or applying filters'
  }

  return (
    <div className="text-center">
      {imageSrc ? (
        <div className="mx-auto w-full max-w-sm">
          <img 
            src={imageSrc} 
            alt={imageAlt}
            className="w-full h-auto object-contain"
          />
        </div>
      ) : (
        <Leaf className="mx-auto h-12 w-12 text-muted-foreground/20 mb-4" />
      )}
      <p className="text-muted-foreground mb-4">
        {getMessage()}
      </p>
      
      {hasActiveFiltersOrSearch && onClearFilters && (
        <Button onClick={onClearFilters} variant="outline">
          <RotateCcw className="mr-0.5 size-4" />
          Clear filters
        </Button>
      )}
    </div>
  )
}

export default EmptyState