import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, Scissors, Sprout } from 'lucide-react'
import type { PerenualPlantDetail } from '@/types/plantLibrary'

interface PlantCareDetailsTabProps {
  plant: PerenualPlantDetail
}

const PlantCareDetailsTab = ({ plant }: PlantCareDetailsTabProps) => {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {/* Growth Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sprout className="w-5 h-5" />
            Growth Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Growth Rate:</span>
            <span className="font-medium capitalize">{plant.growth_rate || 'Unknown'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Maintenance:</span>
            <span className="font-medium capitalize">{plant.maintenance || 'Unknown'}</span>
          </div>
          {plant.flowering_season && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Flowering Season:</span>
              <span className="font-medium capitalize">{plant.flowering_season}</span>
            </div>
          )}
          {plant.harvest_season && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Harvest Season:</span>
              <span className="font-medium capitalize">{plant.harvest_season}</span>
            </div>
          )}
          {plant.fruiting_season && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fruiting Season:</span>
              <span className="font-medium capitalize">{plant.fruiting_season}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Hardiness Zone */}
      <Card>
        <CardHeader>
          <CardTitle>Hardiness Zone</CardTitle>
        </CardHeader>
        <CardContent>
          {plant.hardiness ? (
            <div className="space-y-2">
              <p className="text-2xl font-bold text-green-600">
                {plant.hardiness.min} - {plant.hardiness.max}
              </p>
              <p className="text-sm text-muted-foreground">USDA Hardiness Zones</p>
            </div>
          ) : (
            <p className="text-muted-foreground">No hardiness information available</p>
          )}
        </CardContent>
      </Card>

      {/* Watering Details */}
      {plant.watering_general_benchmark && (
        <Card>
          <CardHeader>
            <CardTitle>Watering Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Frequency:</span>
              <span className="font-medium capitalize">{plant.watering}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">General Benchmark:</span>
              <span className="font-medium">
                Every {plant.watering_general_benchmark.value} {plant.watering_general_benchmark.unit}
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pruning Information */}
      {(plant.pruning_month || plant.pruning_count) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scissors className="w-5 h-5" />
              Pruning Guidelines
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {plant.pruning_month && plant.pruning_month.length > 0 && (
              <div>
                <span className="text-sm text-muted-foreground block mb-2">Best Months:</span>
                <div className="flex flex-wrap gap-2">
                  {plant.pruning_month.map((month, idx) => (
                    <Badge key={idx} variant="secondary">
                      {month}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            {plant.pruning_count && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Frequency:</span>
                <span className="font-medium capitalize">
                  {plant.pruning_count.amount} time(s) {plant.pruning_count.interval}
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Soil Requirements */}
      {plant.soil && plant.soil.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Soil Requirements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {plant.soil.map((type, idx) => (
                <Badge key={idx} variant="outline">
                  {type}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Plant Anatomy / Colors */}
      {plant.plant_anatomy && plant.plant_anatomy.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Plant Anatomy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {plant.plant_anatomy.map((anatomy, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span className="text-muted-foreground capitalize">{anatomy.part}:</span>
                <div className="flex flex-wrap gap-1 justify-end">
                  {anatomy.color.map((color, colorIdx) => (
                    <Badge key={colorIdx} variant="secondary" className="text-xs">
                      {color}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Pest Susceptibility */}
      {plant.pest_susceptibility && plant.pest_susceptibility.length > 0 && (
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Pest Susceptibility
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {plant.pest_susceptibility.map((pest, idx) => (
                <Badge key={idx} variant="destructive">
                  {pest}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default PlantCareDetailsTab