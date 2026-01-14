import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Loader2 } from 'lucide-react'
import PlantOverviewTab from './PlantOverviewTab'
import PlantCareDetailsTab from './PlantCareDetailsTab'
import PlantCareGuideTab from './PlantCareGuideTab'
import type { PerenualPlantDetail, PerenualCareGuideResponse } from '@/types/plantLibrary'

interface PlantDetailTabsProps {
  plant: PerenualPlantDetail
  careGuide: PerenualCareGuideResponse | null
  loadingGuide: boolean
}

const PlantDetailTabs = ({ plant, careGuide, loadingGuide }: PlantDetailTabsProps) => {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="care">Care Details</TabsTrigger>
        <TabsTrigger value="guide">
          Care Guide
          {loadingGuide && <Loader2 className="ml-2 h-3 w-3 animate-spin" />}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="space-y-4">
        <PlantOverviewTab plant={plant} />
      </TabsContent>

      <TabsContent value="care" className="space-y-4">
        <PlantCareDetailsTab plant={plant} />
      </TabsContent>

      <TabsContent value="guide" className="space-y-4">
        <PlantCareGuideTab careGuide={careGuide} loading={loadingGuide} />
      </TabsContent>
    </Tabs>
  )
}

export default PlantDetailTabs