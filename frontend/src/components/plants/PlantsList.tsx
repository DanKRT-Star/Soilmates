import { useState } from 'react'
import { usePlantStore } from '@/stores/usePlantStore'
import type { Plant } from '@/types/plant'
import PlantCard from './PlantCard'
import EditPlantDialog from './EditPlantDialog'
import DeletePlantDialog from './DeletePlantDialog'

interface PlantsListProps {
  plants: Plant[]
  onSelectPlant?: (plant: Plant) => void
  isOwnPlants?: boolean
  userId?: string // Add userId to pass to PlantCard for proper routing
}

const PlantsList = ({ plants, isOwnPlants = true, userId }: PlantsListProps) => {
  const { loading } = usePlantStore()
  const [editPlant, setEditPlant] = useState<Plant | null>(null)
  const [deletePlant, setDeletePlant] = useState<Plant | null>(null)

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          {isOwnPlants ? 'Your Plant Collection' : 'Plant Collection'}
        </h2>
      </div>

      {plants.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            {isOwnPlants 
              ? 'Start your garden by adding your first plant! 🌱'
              : 'No plants to display yet 🌱'
            }
          </p>
          <img 
            className="mx-auto w-64 opacity-50" 
            src="/PlantPlaceholder.png" 
            alt="placeholder" 
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants.map((plant) => (
            <PlantCard
              key={plant._id}
              plant={plant}
              onEdit={isOwnPlants ? setEditPlant : () => {}}
              onDelete={isOwnPlants ? setDeletePlant : () => {}}
              loading={loading}
              isViewOnly={!isOwnPlants}
              userId={userId}
            />
          ))}
        </div>
      )}

      {/* Only show dialogs for own plants */}
      {isOwnPlants && (
        <>
          <EditPlantDialog
            plant={editPlant}
            open={!!editPlant}
            onOpenChange={(open) => !open && setEditPlant(null)}
          />
          <DeletePlantDialog
            plant={deletePlant}
            open={!!deletePlant}
            onOpenChange={(open) => !open && setDeletePlant(null)}
          />
        </>
      )}
    </>
  )
}

export default PlantsList