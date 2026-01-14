import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Share2 } from 'lucide-react'
import ShareDialog from '@/components/posts/ShareDialog'
import { useShareStore } from '@/stores/useShareStore'

interface DiaryShareButtonProps {
  plantId: string
  diaryId: string
  variant?: 'default' | 'ghost' | 'outline'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

const DiaryShareButton = ({ 
  plantId, 
  diaryId,
  variant = 'outline', 
  size = 'sm' 
}: DiaryShareButtonProps) => {
  const [showShareDialog, setShowShareDialog] = useState(false)
  const shareStore = useShareStore()

  const handleShare = async (content: string) => {
    try {
      await shareStore.shareDiary(plantId, diaryId, content)
      setShowShareDialog(false)
    } catch (error) {
      console.error('Error sharing diary:', error)
    }
  }

  return (
    <>
      <Button
        variant={variant}
        size={size}
        onClick={() => setShowShareDialog(true)}
        className='size-8 rounded-full shadow-xl'
      >
        <Share2 className="size-4" />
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

export default DiaryShareButton