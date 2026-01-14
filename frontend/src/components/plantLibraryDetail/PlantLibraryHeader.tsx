import { Leaf } from 'lucide-react'
import PlantDetailInfo from './PlantDetailInfo'
import type { PerenualPlantDetail } from '@/types/plantLibrary'

interface PlantDetailHeaderProps {
  plant: PerenualPlantDetail
}

const PlantDetailHeader = ({ plant }: PlantDetailHeaderProps) => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Image */}
      <div className="space-y-4">
        {plant.default_image?.regular_url ? (
          <img
            src={plant.default_image.regular_url}
            alt={plant.common_name}
            className="w-full rounded-lg shadow-lg object-cover aspect-square"
          />
        ) : (
          <div className="w-full aspect-square rounded-lg bg-muted flex items-center justify-center">
            <Leaf className="w-24 h-24 text-muted-foreground/40" />
          </div>
        )}
      </div>

      {/* Basic Info - Using PlantDetailInfo component */}
      <PlantDetailInfo plant={plant} />
    </div>
  )
}

export default PlantDetailHeader