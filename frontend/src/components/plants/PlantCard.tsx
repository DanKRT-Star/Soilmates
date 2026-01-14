import { Link } from 'react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Pencil, Trash2, Eye, Calendar } from 'lucide-react'
import type { Plant } from '@/types/plant'
import PlantShareButton from './PlantShareButton'

interface PlantCardProps {
  plant: Plant
  onEdit: (plant: Plant) => void
  onDelete: (plant: Plant) => void
  loading?: boolean
  isViewOnly?: boolean
  userId?: string
}

const PlantCard = ({ plant, onEdit, onDelete, loading, isViewOnly = false, userId }: PlantCardProps) => {
  // Generate appropriate link based on ownership
  const plantLink = isViewOnly 
    ? `/users/${userId}/plants/${plant._id}`
    : `/plants/${plant._id}`

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow bg-gradient-glass pt-0">
      {plant.imageUrl && (
        <div className="h-48 overflow-hidden border-b-2">
          <img
            src={plant.imageUrl}
            alt={plant.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{plant.name}</span>
          {plant.privatized && (
            <Badge variant="secondary">Private</Badge>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        {plant.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
            {plant.description}
          </p>
        )}
        
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
          <Calendar className="w-4 h-4" />
          <span>{plant.growDiary?.length || 0} diary {plant.growDiary?.length === 1 ? 'entry' : 'entries'}</span>
        </div>
        
        {isViewOnly ? (
          // View-only mode: Only show view button
          <Button
            variant="outline"
            size="sm"
            className="w-full bg-transparent dark:hover:bg-accent"
            asChild
          >
            <Link to={plantLink}>
              <Eye className="w-4 h-4 mr-1" />
              View Plant
            </Link>
          </Button>
        ) : (
          // Owner mode: Show all action buttons
          <>
            <div className="flex gap-2 mb-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 bg-transparent dark:hover:bg-accent"
                asChild
              >
                <Link to={plantLink}>
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Link>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className='bg-transparent dark:hover:bg-accent'
                onClick={() => onEdit(plant)}
              >
                <Pencil className="w-4 h-4" />
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className='bg-transparent dark:hover:bg-accent'
                onClick={() => onDelete(plant)}
                disabled={loading}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            {/* Share Button - Only show if not private and owner */}
            {!plant.privatized && (
              <PlantShareButton plantId={plant._id} variant="outline" size="sm" />
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}

export default PlantCard