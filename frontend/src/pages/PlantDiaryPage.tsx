import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import { usePlantStore } from '@/stores/usePlantStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'
import PlantDetailHeader from '@/components/diary/PlantDetailHeader'
import GrowDiaryList from '@/components/diary/DiaryList'

const PlantDiaryPage = () => {
  const { id, userId } = useParams<{ id: string; userId?: string }>()
  const navigate = useNavigate()
  const { user: currentUser } = useAuthStore()
  const { currentPlant, loading, fetchPlantById, fetchPublicPlantById } = usePlantStore()

  // Determine ownership from URL first (for early routing decision)
  // Then validate with actual data once loaded (for security)
  const isOwnPlantByUrl = !userId || userId === currentUser?._id
  const isOwnPlantByData = currentPlant?.userId === currentUser?._id
  
  // Use data-based check if available (more reliable), fallback to URL
  const isOwnPlant = currentPlant ? isOwnPlantByData : isOwnPlantByUrl

  useEffect(() => {
    if (id) {
      if (isOwnPlant) {
        fetchPlantById(id)
      } else {
        fetchPublicPlantById(id)
      }
    }
  }, [id, isOwnPlant, fetchPlantById, fetchPublicPlantById])

  const handleBack = () => {
    if (isOwnPlant) {
      navigate('/plants')
    } else {
      navigate(`/users/${userId}/plants`)
    }
  }

  if (loading && !currentPlant) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-green-600" />
          <p className="text-gray-600 dark:text-gray-400">Loading plant details...</p>
        </div>
      </div>
    )
  }

  if (!currentPlant) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <p className="text-xl text-gray-600 dark:text-gray-400">Plant not found</p>
          <Button onClick={handleBack}>Go Back</Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header with Plant Info */}
      <PlantDetailHeader plant={currentPlant} onBack={handleBack} />

      {/* Diary Content */}
      <div className='p-4'>
        <div>
          {/* Section Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">
                Growth Diary
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {isOwnPlant 
                  ? "Track your plant's journey and milestones"
                  : "View this plant's journey and milestones"
                }
              </p>
            </div>
          </div>

          <GrowDiaryList
            plantId={currentPlant._id!}
            diaryEntries={currentPlant.growDiary || []}
            isOwnPlant={isOwnPlant}
          />
        </div>
      </div>
    </div>
  )
}

export default PlantDiaryPage