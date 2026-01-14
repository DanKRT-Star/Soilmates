import PlantPropertyBadges from './PlantPropertyBadges'
import type { PerenualPlantDetail } from '@/types/plantLibrary'
import PlantQuickStats from './PlantQuickStats ';

interface PlantDetailInfoProps {
  plant: PerenualPlantDetail
}

const PlantDetailInfo = ({ plant }: PlantDetailInfoProps) => {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold mb-2">{plant.common_name}</h1>
        {plant.scientific_name?.[0] && (
          <p className="text-xl text-muted-foreground italic">
            {plant.scientific_name[0]}
          </p>
        )}
        {plant.other_name && plant.other_name.length > 0 && (
          <p className="text-sm text-muted-foreground mt-1">
            Also known as: {plant.other_name.join(', ')}
          </p>
        )}
      </div>

      <PlantQuickStats plant={plant} />
      <PlantPropertyBadges plant={plant} />
    </div>
  )
}

export default PlantDetailInfo