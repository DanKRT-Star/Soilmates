import { useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { User, Loader2 } from 'lucide-react'
import { useShareStore } from '@/stores/useShareStore'
import { formatDistanceToNow } from 'date-fns'
import { Link } from 'react-router'

interface SharesDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  postId: string
}

const SharesDialog = ({ open, onOpenChange, postId }: SharesDialogProps) => {
  const { postShares, sharesLoading, fetchPostShares } = useShareStore()
  
  const shares = postShares[postId]?.shares || []
  const loading = sharesLoading[postId]

  useEffect(() => {
    if (open && !postShares[postId]) {
      fetchPostShares(postId)
    }
  }, [open, postId, fetchPostShares, postShares])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Shares</DialogTitle>
          <DialogDescription>
            {shares.length} {shares.length === 1 ? 'person has' : 'people have'} shared this post
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : shares.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No shares yet
          </div>
        ) : (
          <ScrollArea className="max-h-[400px] pr-4">
            <div className="space-y-4">
              {shares.map((share) => (
                <div key={share._id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent transition-colors">
                  <Link to={`/profile/${share.userId._id}`}>
                    <Avatar>
                      <AvatarImage src={share.userId.avatarUrl} />
                      <AvatarFallback>
                        <User className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link 
                      to={`/profile/${share.userId._id}`}
                      className="hover:underline"
                    >
                      <p className="font-semibold text-sm">
                        {share.userId.fullname}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        @{share.userId.username}
                      </p>
                    </Link>
                    {share.content && (
                      <p className="text-sm mt-1 text-muted-foreground line-clamp-2">
                        {share.content}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDistanceToNow(new Date(share.createdAt), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}

        <div className="flex justify-end pt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default SharesDialog