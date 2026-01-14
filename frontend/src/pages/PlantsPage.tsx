import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { usePlantStore } from '@/stores/usePlantStore'
import { useUserStore } from '@/stores/useUserStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { Button } from '@/components/ui/button'
import { Plus, ArrowLeft, User } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import PlantsList from '@/components/plants/PlantsList'
import AddPlantDialog from '@/components/plants/AddPlantDialog'
import type { Plant } from '@/types/plant'

const PlantsPage = () => {
  const { userId } = useParams<{ userId?: string }>()
  const { user: currentUser } = useAuthStore()
  const { plants, loading, fetchMyPlants, fetchUserPlants } = usePlantStore()
  const { currentUser: viewedUser, getUserById } = useUserStore()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [, setSelectedPlant] = useState<Plant | null>(null)

  // Determine if viewing own plants or someone else's
  const isOwnPlants = !userId || userId === currentUser?._id

  useEffect(() => {
    if (isOwnPlants) {
      fetchMyPlants()
    } else {
      fetchUserPlants(userId!)
      getUserById(userId!)
    }
  }, [userId, isOwnPlants, fetchMyPlants, fetchUserPlants, getUserById])

  if (loading && plants.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading plants...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        {isOwnPlants ? (
          // Own plants header
          <>
            <h1 className="text-2xl font-bold">My Plants</h1>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="mr-0.5 h-4 w-4" />
              Add Plant
            </Button>
          </>
        ) : (
          // Other user's plants header
          <div className="flex items-center gap-4 w-full">
            <Button variant="ghost" size="icon" asChild>
              <Link to={`/profile/${userId}`}>
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            
            {viewedUser && (
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={viewedUser.avatarUrl} />
                  <AvatarFallback>
                    <User className="h-6 w-6" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl font-bold">{viewedUser.fullname}'s plants</h1>
                  <p className="text-sm text-muted-foreground">@{viewedUser.username}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Plants List */}
      {plants.length === 0 ? (
        <div className="text-center py-12">
          <div className="mb-4">
            <img 
              className="mx-auto w-64 opacity-50" 
              src="/PlantPlaceholder.png" 
              alt="No plants" 
            />
          </div>
          <p className="text-muted-foreground">
            {isOwnPlants 
              ? "Start your garden by adding your first plant! 🌱"
              : `${viewedUser?.fullname || 'This user'} hasn't added any plants yet 🌱`
            }
          </p>
        </div>
      ) : (
        <PlantsList 
          plants={plants} 
          onSelectPlant={setSelectedPlant}
          isOwnPlants={isOwnPlants}
          userId={userId}
        />
      )}

      {isOwnPlants && (
        <AddPlantDialog
          open={isAddDialogOpen}
          onOpenChange={setIsAddDialogOpen}
        />
      )}
    </div>
  )
}

export default PlantsPage