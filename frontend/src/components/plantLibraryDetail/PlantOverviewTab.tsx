import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Mountain, Sprout, Apple, Scissors } from 'lucide-react'
import type { PerenualPlantDetail } from '@/types/plantLibrary'

interface PlantOverviewTabProps {
  plant: PerenualPlantDetail
}

const PlantOverviewTab = ({ plant }: PlantOverviewTabProps) => {
  return (
    <div className="space-y-4">
      {/* Description */}
      {plant.description && (
        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">{plant.description}</p>
          </CardContent>
        </Card>
      )}

      {/* Details Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Dimensions */}
        {plant.dimensions && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mountain className="w-5 h-5" />
                Dimensions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {plant.dimensions.type && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium capitalize">{plant.dimensions.type}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Height:</span>
                <span className="font-medium">
                  {plant.dimensions.min_value} - {plant.dimensions.max_value} {plant.dimensions.unit}
                </span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Origin */}
        {plant.origin && plant.origin.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sprout className="w-5 h-5" />
                Origin
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{plant.origin.join(', ')}</p>
            </CardContent>
          </Card>
        )}

        {/* Plant Features */}
        <Card>
          <CardHeader>
            <CardTitle>Plant Features</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="grid grid-cols-2 gap-2 text-sm">
              {plant.flowers !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Flowers:</span>
                  <span className="font-medium">{plant.flowers ? 'Yes' : 'No'}</span>
                </div>
              )}
              {plant.cones !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cones:</span>
                  <span className="font-medium">{plant.cones ? 'Yes' : 'No'}</span>
                </div>
              )}
              {plant.fruits !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fruits:</span>
                  <span className="font-medium">{plant.fruits ? 'Yes' : 'No'}</span>
                </div>
              )}
              {plant.leaf !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Leaves:</span>
                  <span className="font-medium">{plant.leaf ? 'Yes' : 'No'}</span>
                </div>
              )}
              {plant.seeds !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Seeds:</span>
                  <span className="font-medium">{plant.seeds ? 'Yes' : 'No'}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Edibility & Uses */}
        {(plant.edible_fruit || plant.edible_leaf || plant.medicinal || plant.cuisine) && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Apple className="w-5 h-5" />
                Edibility & Uses
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid grid-cols-2 gap-2 text-sm">
                {plant.edible_fruit !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Edible Fruit:</span>
                    <span className="font-medium">{plant.edible_fruit ? 'Yes' : 'No'}</span>
                  </div>
                )}
                {plant.edible_leaf !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Edible Leaf:</span>
                    <span className="font-medium">{plant.edible_leaf ? 'Yes' : 'No'}</span>
                  </div>
                )}
                {plant.medicinal !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Medicinal:</span>
                    <span className="font-medium">{plant.medicinal ? 'Yes' : 'No'}</span>
                  </div>
                )}
                {plant.cuisine !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cuisine:</span>
                    <span className="font-medium">{plant.cuisine ? 'Yes' : 'No'}</span>
                  </div>
                )}
              </div>
              {plant.harvest_method && (
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-muted-foreground">Harvest Method:</span>
                  <span className="font-medium capitalize">{plant.harvest_method}</span>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Attracts */}
        {plant.attracts && plant.attracts.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Attracts Wildlife</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {plant.attracts.map((item, idx) => (
                  <Badge key={idx} variant="outline">
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Propagation */}
        {plant.propagation && plant.propagation.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scissors className="w-5 h-5" />
                Propagation Methods
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {plant.propagation.map((method, idx) => (
                  <Badge key={idx} variant="outline" className="capitalize">
                    {method}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Environmental Traits */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Environmental Traits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              {plant.drought_tolerant !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Drought Tolerant:</span>
                  <span className="font-medium">{plant.drought_tolerant ? 'Yes' : 'No'}</span>
                </div>
              )}
              {plant.salt_tolerant !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Salt Tolerant:</span>
                  <span className="font-medium">{plant.salt_tolerant ? 'Yes' : 'No'}</span>
                </div>
              )}
              {plant.thorny !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Thorny:</span>
                  <span className="font-medium">{plant.thorny ? 'Yes' : 'No'}</span>
                </div>
              )}
              {plant.invasive !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Invasive:</span>
                  <span className="font-medium">{plant.invasive ? 'Yes' : 'No'}</span>
                </div>
              )}
              {plant.tropical !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tropical:</span>
                  <span className="font-medium">{plant.tropical ? 'Yes' : 'No'}</span>
                </div>
              )}
              {plant.rare !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rare:</span>
                  <span className="font-medium">{plant.rare ? 'Yes' : 'No'}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default PlantOverviewTab