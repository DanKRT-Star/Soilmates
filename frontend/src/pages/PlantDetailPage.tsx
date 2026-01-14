import { useEffect } from 'react'
import { useParams, Link } from 'react-router'
import { usePlantLibraryStore } from '@/stores/usePlantLibraryStore'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Loader2, Leaf } from 'lucide-react'

// Import refactored components
import PlantDetailHeader from '@/components/plantLibraryDetail/PlantLibraryHeader'
import PlantDetailTabs from '@/components/plantLibraryDetail/PlantDetailTab'

const PlantDetailPage = () => {
  const { id } = useParams()
  const { currentPlant, careGuide, loading, loadingGuide, getPlantDetail, getPlantCareGuide } = usePlantLibraryStore()

  useEffect(() => {
    if (id) {
      const plantId = Number(id)
      getPlantDetail(plantId)
      getPlantCareGuide(plantId)
    }
  }, [id, getPlantDetail, getPlantCareGuide])

  // Loading state
  if (loading && !currentPlant) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin mx-auto text-green-600" />
          <p className="text-muted-foreground">Loading plant details...</p>
        </div>
      </div>
    )
  }

  // Not found state
  if (!currentPlant) {
    return (
      <div className="text-center py-12">
        <Leaf className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
        <h2 className="text-2xl font-semibold mb-2">Plant not found</h2>
        <p className="text-muted-foreground mb-6">
          The plant you're looking for doesn't exist or has been removed.
        </p>
        <Button asChild>
          <Link to="/library">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Library
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Back Button */}
      <Button variant="ghost" asChild>
        <Link to="/library">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Library
        </Link>
      </Button>

      {/* Header Section - Image + Basic Info */}
      <PlantDetailHeader plant={currentPlant} />

      {/* Tabs Section - All detailed information */}
      <PlantDetailTabs 
        plant={currentPlant} 
        careGuide={careGuide}
        loadingGuide={loadingGuide}
      />
    </div>
  )
}

export default PlantDetailPage