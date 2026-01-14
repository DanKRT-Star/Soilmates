import { useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart, MessageCircle, MoreHorizontal, User, Trash2, Share2 } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import type { Post } from '@/types/post'
import { useAuthStore } from '@/stores/useAuthStore'
import { usePostStore } from '@/stores/usePostStore'
import { useShareStore } from '@/stores/useShareStore'
import CommentSection from './CommentSection'
import LikesDialog from './LikesDialog'
import ShareDialog from './ShareDialog'
import SharesDialog from './SharesDialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Link } from 'react-router'

interface PostCardProps {
  post: Post
}

const PostCard = ({ post }: PostCardProps) => {
  const { user: currentUser } = useAuthStore()
  const postStore = usePostStore()
  const shareStore = useShareStore()
  const [showComments, setShowComments] = useState(false)
  const [showLikesDialog, setShowLikesDialog] = useState(false)
  const [showShareDialog, setShowShareDialog] = useState(false)
  const [showSharesDialog, setShowSharesDialog] = useState(false)
  const [isLiked, setIsLiked] = useState(
    post.likes.includes(currentUser?._id || '')
  )
  const [likesCount, setLikesCount] = useState(post.likes.length)

  const isOwnPost = currentUser?._id === post.userId._id

  const handleLike = async () => {
    try {
      setIsLiked(!isLiked)
      setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)
      
      await postStore.toggleLike(post._id, currentUser?._id || '')
    } catch (error) {
      setIsLiked(!isLiked)
      setLikesCount(isLiked ? likesCount + 1 : likesCount - 1)
      console.error('Error toggling like:', error)
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postStore.deletePost(post._id)
      } catch (error) {
        console.error('Error deleting post:', error)
      }
    }
  }

  const handleShare = async (content: string) => {
    try {
      await shareStore.sharePost(post._id, content)
      setShowShareDialog(false)
    } catch (error) {
      console.error('Error sharing post:', error)
    }
  }

  const shareCount = (post as Post).shareCount || 0

  return (
    <>
      <Card className='shadow-xl'>
        <CardHeader>
          <div
            className="flex items-start justify-between">
            <Link 
              to={`/profile/${post.userId._id}`}
              className="flex items-center gap-3"
            >
              <Avatar>
                <AvatarImage src={post.userId.avatarUrl} />
                <AvatarFallback>
                  <User className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{post.userId.fullname}</p>
                <p className="text-sm text-muted-foreground">
                  @{post.userId.username} •{' '}
                  {formatDistanceToNow(new Date(post.createdAt), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            </Link>

            <div className="flex items-center gap-2">
              {post.privatized && (
                <Badge variant="secondary" className="text-xs">
                  Private
                </Badge>
              )}
              {isOwnPost && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={handleDelete}>
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 px-0">
          {/* Content */}
          <p className="whitespace-pre-wrap px-6">{post.content}</p>

          {/* Image */}
          {post.imageUrl && (
            <div className="w-full">
              <img
                src={post.imageUrl}
                alt="Post"
                className="w-full object-contain mx-auto"
              />
            </div>
          )}
        </CardContent>

        <CardFooter className="flex-col items-start gap-2">
          {/* Actions */}
          <div className="flex items-center gap-2 w-full">
            {/* like section */}
            <div className='flex items-center border rounded-full overflow-hidden'>
              {/* like toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLike}
                className={`rounded-none ${isLiked ? 'text-destructive' : '' }`}
              >
                <Heart
                  className={`mr-0.5 size-4 ${isLiked ? 'fill-current' : ''}`}
                />
                {likesCount}
              </Button>

              {/* Likes Dialog Trigger */}
              {likesCount > 0 && (
                <div className="h-4 w-px bg-border" />
              )}

              {likesCount > 0 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-none"
                  onClick={() => setShowLikesDialog(true)}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* comment toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowComments(!showComments)}
            >
              <MessageCircle className="mr-0.5 size-4" />
              {post.comments.length}
            </Button>

            {/* share section */}
            <div className='flex items-center border rounded-full overflow-hidden'>
              {/* share button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowShareDialog(true)}
                className="rounded-none"
              >
                <Share2 className="mr-0.5 size-4" />
                {shareCount}
              </Button>

              {/* Shares Dialog Trigger */}
              {shareCount > 0 && (
                <div className="h-4 w-px bg-border" />
              )}

              {shareCount > 0 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-none"
                  onClick={() => setShowSharesDialog(true)}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Comments Section */}
          {showComments && (
            <CommentSection
              postId={post._id}
              comments={post.comments}
              ownerId={post.userId._id}
            />
          )}
        </CardFooter>
      </Card>

      {/* Likes Dialog */}
      <LikesDialog
        open={showLikesDialog}
        onOpenChange={setShowLikesDialog}
        postId={post._id}
      />

      {/* Share Dialog */}
      <ShareDialog
        open={showShareDialog}
        onOpenChange={setShowShareDialog}
        onShare={handleShare}
        loading={shareStore.loading}
      />

      {/* Shares Dialog */}
      <SharesDialog
        open={showSharesDialog}
        onOpenChange={setShowSharesDialog}
        postId={post._id}
      />
    </>
  )
}

export default PostCard