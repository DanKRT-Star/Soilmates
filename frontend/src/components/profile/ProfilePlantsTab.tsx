import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronsRight, Plus } from 'lucide-react'
import { usePlantStore } from '@/stores/usePlantStore'
import { useAuthStore } from '@/stores/useAuthStore'
import AddPlantDialog from '@/components/plants/AddPlantDialog'
import { Link } from 'react-router'

interface ProfilePlantsTabProps {
  userId?: string
}

const ProfilePlantsTab = ({ userId }: ProfilePlantsTabProps) => {
  const { plants, loading, fetchMyPlants, fetchUserPlants } = usePlantStore()
  const { user: currentUser } = useAuthStore()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const isOwnProfile = !userId || userId === currentUser?._id

  useEffect(() => {
    if (isOwnProfile) {
      fetchMyPlants()
    } else if (userId) {
      fetchUserPlants(userId)
    }
  }, [userId, isOwnProfile, fetchMyPlants, fetchUserPlants])

  if (loading && plants.length === 0) {
    return (
      <Card>
        <CardContent className="py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2" />
            <p className="text-muted-foreground">Loading plants...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Determine the link destination
  const plantsLink = isOwnProfile ? '/plants' : `/users/${userId}/plants`

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Collection ({plants.length})</CardTitle>
            <Link 
              to={plantsLink} 
              className="p-2 bg-primary text-white rounded-2xl hover:bg-primary/90 transition-colors"
            >
              <ChevronsRight className="h-4 w-4" />
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {plants.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">
                {isOwnProfile ? 'No plants yet' : 'No plants to display'}
              </p>
              {isOwnProfile && (
                <Button onClick={() => setIsAddDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Plant
                </Button>
              )}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {plants.map((plant) => (
                <Link 
                  key={plant._id} 
                  to={ isOwnProfile ? `/plants/${plant._id}` : `/users/${userId}/plants/${plant._id}`}
                  className="block transition-transform hover:scale-105"
                >
                  <Card className="overflow-hidden p-0 cursor-pointer">
                    {plant.imageUrl ? (
                      <div className="aspect-square w-full overflow-hidden bg-muted">
                        <img
                          src={plant.imageUrl}
                          alt={plant.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="aspect-square w-full overflow-hidden bg-muted flex items-center justify-center">
                        <p className="text-sm font-medium text-muted-foreground">
                          {plant.name}
                        </p>
                      </div>
                    )}
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Only show add dialog for own profile */}
      {isOwnProfile && (
        <AddPlantDialog
          open={isAddDialogOpen}
          onOpenChange={setIsAddDialogOpen}
        />
      )}
    </>
  )
}

export default ProfilePlantsTab