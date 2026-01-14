import { Badge } from '@/components/ui/badge'
import { Home, Apple, Leaf, Heart, Skull, AlertTriangle, Thermometer } from 'lucide-react'
import type { PerenualPlantDetail } from '@/types/plantLibrary'

interface PlantPropertyBadgesProps {
  plant: PerenualPlantDetail
}

const PlantPropertyBadges = ({ plant }: PlantPropertyBadgesProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {plant.indoor && (
        <Badge variant="secondary" className="flex items-center gap-1">
          <Home className="w-3 h-3" />
          Indoor
        </Badge>
      )}
      
      {plant.edible_fruit && (
        <Badge variant="secondary" className="flex items-center gap-1 bg-green-100 text-green-800">
          <Apple className="w-3 h-3" />
          Edible Fruit
        </Badge>
      )}
      
      {plant.edible_leaf && (
        <Badge variant="secondary" className="flex items-center gap-1 bg-green-100 text-green-800">
          <Leaf className="w-3 h-3" />
          Edible Leaf
        </Badge>
      )}
      
      {plant.medicinal && (
        <Badge variant="secondary" className="flex items-center gap-1 bg-blue-100 text-blue-800">
          <Heart className="w-3 h-3" />
          Medicinal
        </Badge>
      )}
      
      {plant.poisonous_to_humans === 1 && (
        <Badge variant="destructive" className="flex items-center gap-1">
          <Skull className="w-3 h-3" />
          Toxic to Humans
        </Badge>
      )}
      
      {plant.poisonous_to_pets === 1 && (
        <Badge variant="destructive" className="flex items-center gap-1">
          <AlertTriangle className="w-3 h-3" />
          Toxic to Pets
        </Badge>
      )}
      
      {plant.drought_tolerant && (
        <Badge variant="secondary" className="flex items-center gap-1">
          <Thermometer className="w-3 h-3" />
          Drought Tolerant
        </Badge>
      )}
    </div>
  )
}

export default PlantPropertyBadges