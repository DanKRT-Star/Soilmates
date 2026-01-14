import { Card, CardContent } from '@/components/ui/card'
import { Droplets, Sun, Calendar, Heart } from 'lucide-react'
import type { PerenualPlantDetail } from '@/types/plantLibrary'

interface PlantQuickStatsProps {
  plant: PerenualPlantDetail
}

const PlantQuickStats = ({ plant }: PlantQuickStatsProps) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Watering */}
      <Card>
        <CardContent className="p-4 flex items-center gap-3">
          <Droplets className="w-5 h-5 text-blue-500" />
          <div>
            <p className="text-xs text-muted-foreground">Watering</p>
            <p className="font-semibold capitalize">{plant.watering || 'Unknown'}</p>
          </div>
        </CardContent>
      </Card>

      {/* Sunlight */}
      <Card>
        <CardContent className="p-4 flex items-center gap-3">
          <Sun className="w-5 h-5 text-yellow-500" />
          <div>
            <p className="text-xs text-muted-foreground">Sunlight</p>
            <p className="font-semibold capitalize">
              {plant.sunlight?.[0]?.replace(/_/g, ' ') || 'Unknown'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Cycle */}
      <Card>
        <CardContent className="p-4 flex items-center gap-3">
          <Calendar className="w-5 h-5 text-green-500" />
          <div>
            <p className="text-xs text-muted-foreground">Life Cycle</p>
            <p className="font-semibold capitalize">{plant.cycle || 'Unknown'}</p>
          </div>
        </CardContent>
      </Card>

      {/* Care Level */}
      <Card>
        <CardContent className="p-4 flex items-center gap-3">
          <Heart className="w-5 h-5 text-red-500" />
          <div>
            <p className="text-xs text-muted-foreground">Care Level</p>
            <p className="font-semibold capitalize">{plant.care_level || 'Unknown'}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default PlantQuickStats