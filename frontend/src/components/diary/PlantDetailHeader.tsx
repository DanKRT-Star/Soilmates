import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Calendar, Lock } from 'lucide-react'
import type { Plant } from '@/types/plant'
import { format } from 'date-fns'
import { Avatar } from '../ui/avatar'

interface PlantDetailHeaderProps {
  plant: Plant
  onBack: () => void
}

const PlantDetailHeader = ({ plant, onBack }: PlantDetailHeaderProps) => {
  return (
    <div>
      <div className="container mx-auto px-4 py-6">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="mb-4 hover:bg-white/50 dark:hover:bg-gray-800/50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Plants
        </Button>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Plant Image */}
          <Avatar className="size-28 shrink-0 border border-primary">
              <img
                src={plant.imageUrl}
                alt={plant.name}
                className="w-full h-full object-cover"
              />
          </Avatar>

          {/* Plant Info */}
          <div className="flex-1 space-y-3">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {plant.name}
              </h1>
              {plant.privatized && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  Private
                </Badge>
              )}
            </div>

            {plant.description && (
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {plant.description}
              </p>
            )}

            <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>
                  {plant.growDiary?.length || 0} diary {plant.growDiary?.length === 1 ? 'entry' : 'entries'}
                </span>
              </div>

              {plant.createdAt && (
                <div className="flex items-center gap-2">
                  <span>Added on {format(new Date(plant.createdAt), 'MMM d, yyyy')}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlantDetailHeader