import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Share2 } from 'lucide-react'
import ShareDialog from '@/components/posts/ShareDialog'
import { useShareStore } from '@/stores/useShareStore'

interface PlantShareButtonProps {
  plantId: string
  variant?: 'default' | 'ghost' | 'outline'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

const PlantShareButton = ({ 
  plantId, 
  variant = 'outline', 
  size = 'sm' 
}: PlantShareButtonProps) => {
  const [showShareDialog, setShowShareDialog] = useState(false)
  const shareStore = useShareStore()

  const handleShare = async (content: string) => {
    try {
      await shareStore.sharePlant(plantId, content)
      setShowShareDialog(false)
    } catch (error) {
      console.error('Error sharing plant:', error)
    }
  }

  return (
    <>
      <Button
        variant={variant}
        size={size}
        onClick={() => setShowShareDialog(true)}
      >
        <Share2 className="w-4 h-4 mr-2" />
        Share
      </Button>

      <ShareDialog
        open={showShareDialog}
        onOpenChange={setShowShareDialog}
        onShare={handleShare}
        loading={shareStore.loading}
      />
    </>
  )
}

export default PlantShareButton