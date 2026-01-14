import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Loader2, BookOpen } from 'lucide-react'
import type { PerenualCareGuideResponse } from '@/types/plantLibrary'

interface PlantCareGuideTabProps {
  careGuide: PerenualCareGuideResponse | null
  loading: boolean
}

const PlantCareGuideTab = ({ careGuide, loading }: PlantCareGuideTabProps) => {
  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-green-600" />
      </div>
    )
  }

  if (!careGuide?.data || careGuide.data.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <BookOpen className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
          <p className="text-muted-foreground">No care guide available for this plant yet.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {careGuide.data.map((guide) => (
        <Card key={guide.id}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              {guide.common_name} Care Guide
            </CardTitle>
            {guide.scientific_name && (
              <p className="text-sm text-muted-foreground italic">
                {guide.scientific_name}
              </p>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {guide.section?.map((section, idx) => (
              <div key={section.id || idx}>
                <h4 className="font-semibold capitalize mb-2 text-lg">{section.type}</h4>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {section.description}
                </p>
                {idx < guide.section.length - 1 && <Separator className="my-4" />}
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default PlantCareGuideTab