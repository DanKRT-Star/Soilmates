import { useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Loader2 } from 'lucide-react'
import { usePostStore } from '@/stores/usePostStore'
import UserInfo from '../common/UserInfo'
import { Link } from 'react-router'

interface LikesDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  postId: string
}

const LikesDialog = ({ open, onOpenChange, postId }: LikesDialogProps) => {
  const { postLikes, likesLoading, fetchPostLikes } = usePostStore()
  const likesData = postLikes[postId]
  const users = likesData?.users || []
  const loading = likesLoading[postId] || false

  useEffect(() => {
    if (open && postId) {
      fetchPostLikes(postId)
    }
  }, [open, postId, fetchPostLikes])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Likes</DialogTitle>
        </DialogHeader>

        <div className="max-h-[400px] overflow-y-auto">
          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No likes yet
            </div>
          ) : (
            <div>
              {users.map((user) => (
                <Link
                  className='block border-2 border-transparent hover:border-primary px-2 py-1 rounded-sm'
                  key={user._id}
                  to={`profile/${user._id}`}
                >
                  <UserInfo  user={user}/>
                </Link>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default LikesDialog