import { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { User, Trash2, Send } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import type { Comment } from '@/types/post'
import { useAuthStore } from '@/stores/useAuthStore'
import { usePostStore } from '@/stores/usePostStore'

interface CommentSectionProps {
  postId: string
  comments: Comment[]
  ownerId: string
}

const CommentSection = ({ postId, comments, ownerId }: CommentSectionProps) => {
  const { user: currentUser } = useAuthStore()
  const { addComment, deleteComment } = usePostStore()
  const [commentText, setCommentText] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentText.trim()) return

    setIsSubmitting(true)
    try {
      await addComment(postId, commentText)
      setCommentText('')
    } catch (error) {
      console.error('Error adding comment:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (commentId: string) => {
    if (window.confirm('Delete this comment?')) {
      try {
        await deleteComment(postId, commentId)
      } catch (error) {
        console.error('Error deleting comment:', error)
      }
    }
  }

  const canDeleteComment = (comment: Comment) => {
    return (
      currentUser?._id === comment.userId._id ||
      currentUser?._id === ownerId
    )
  }

  return (
    <div className="w-full space-y-4 border-t pt-4">
      {/* Add Comment */}
      <form onSubmit={handleSubmit} className="flex gap-2 relative">
        <Avatar className="h-8 w-8">
          <AvatarImage src={currentUser?.avatarUrl} />
          <AvatarFallback>
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <Textarea
            className='rounded-2xl'
            placeholder="Write a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            rows={2}
            disabled={isSubmitting}
          />
          <Button type="submit" size="sm" disabled={isSubmitting || !commentText.trim()} className='absolute right-1 bottom-1 rounded-full'>
            <Send/>
          </Button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className="flex gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={comment.userId.avatarUrl} />
                <AvatarFallback>
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="bg-muted rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-sm">
                      {comment.userId.fullname}
                    </p>
                    {canDeleteComment(comment) && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => handleDelete(comment._id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                  <p className="text-sm">{comment.content}</p>
                </div>
                <p className="text-xs text-muted-foreground mt-1 ml-3">
                  {formatDistanceToNow(new Date(comment.createdAt), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default CommentSection