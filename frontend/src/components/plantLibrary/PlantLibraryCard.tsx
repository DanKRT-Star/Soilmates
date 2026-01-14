import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Leaf, AlertCircle } from 'lucide-react'
import type { PerenualPlant } from '@/types/plantLibrary'
import { Link } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { perenualService } from '@/services/plantLibraryService'

interface PlantLibraryCardProps {
  plant: PerenualPlant
}

const PlantLibraryCard = ({ plant }: PlantLibraryCardProps) => {
  const queryClient = useQueryClient()
  const [imageError, setImageError] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)

  const prefetchDetail = () => {
    queryClient.prefetchQuery({
      queryKey: ['plant-detail', plant.id],
      queryFn: () => perenualService.getPlantDetail(plant.id),
      staleTime: 1000 * 60 * 10,
    })
  }

  const hasImage = plant.default_image?.original_url && !imageError

  return (
    <Link 
      to={`/library/${plant.id}`} 
      onMouseEnter={prefetchDetail}
      className="block focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-xl"
    >
      <Card className="relative overflow-hidden p-0 group hover:shadow-lg transition-all duration-300 h-full">
        <div className="relative w-full">
          <div className="relative aspect-square bg-muted">
            {hasImage ? (
              <>
                {imageLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-muted">
                    <Leaf className="w-12 h-12 text-muted-foreground/40 animate-pulse" />
                  </div>
                )}
                <img
                  src={plant.default_image?.original_url}
                  alt={plant.common_name || 'Plant image'}
                  className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-105 ${
                    imageLoading ? 'opacity-0' : 'opacity-100'
                  }`}
                  loading="lazy"
                  onLoad={() => setImageLoading(false)}
                  onError={() => {
                    setImageError(true)
                    setImageLoading(false)
                  }}
                />
              </>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted">
                <Leaf className="w-12 h-12 text-muted-foreground/40 mb-2" />
                {imageError && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <AlertCircle className="w-3 h-3" />
                    <span>Image unavailable</span>
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
            <h3 className="text-white font-semibold text-base leading-tight line-clamp-2 drop-shadow-lg">
              {plant.common_name || 'Unknown Plant'}
            </h3>
            {plant.scientific_name?.[0] && (
              <p className="text-white/90 text-sm italic line-clamp-1 drop-shadow">
                {plant.scientific_name[0]}
              </p>
            )}

            <div className="hidden lg:flex flex-wrap gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {plant.family && (
                <Badge variant="secondary" className="bg-white/90 text-gray-800 text-xs">
                  {plant.family}
                </Badge>
              )}
              {plant.genus && (
                <Badge variant="outline" className="bg-white/80 border-white text-gray-800 text-xs">
                  {plant.genus}
                </Badge>
              )}
            </div>
          </div>
          
          {/* Special Badges */}
          {(plant.hybrid || plant.cultivar) && (
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Badge className="bg-amber-500/90 text-white text-xs shadow-lg">
                {plant.hybrid ? 'Hybrid' : 'Cultivar'}
              </Badge>
            </div>
          )}
        </div>
      </Card>
    </Link>
  )
}

export default PlantLibraryCard