import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { User, MoreHorizontal, Trash2, Share2, AlertCircle } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { Link } from 'react-router'
import type { SharedPost } from '@/types/share'
import { useAuthStore } from '@/stores/useAuthStore'
import { useShareStore } from '@/stores/useShareStore'
import { getUserId } from '@/utils/userUtils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface SharedPostCardProps {
  post: SharedPost
}

const SharedPostCard = ({ post }: SharedPostCardProps) => {
  const { user: currentUser } = useAuthStore()
  const shareStore = useShareStore()
  const isOwnShare = currentUser?._id === post.userId._id

  const handleDeleteShare = async () => {
    if (window.confirm('Are you sure you want to delete this share?')) {
      try {
        await shareStore.deleteShare(post._id, post.sharedPost?._id)
      } catch (error) {
        console.error('Error deleting share:', error)
      }
    }
  }

  const renderDeletedContent = (type: string) => (
    <Card className="mt-4 bg-muted/50 border-dashed">
      <CardContent className="py-8">
        <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
          <AlertCircle className="h-8 w-8" />
          <p className="text-sm font-medium">This {type} is no longer available</p>
          <p className="text-xs">It may have been deleted or set to private</p>
        </div>
      </CardContent>
    </Card>
  )

  const renderSharedContent = () => {
    if (post.sharedType === 'post') {
      if (!post.sharedPost) {
        return renderDeletedContent('post')
      }

      const originalPost = post.sharedPost
      return (
        <Card className="mt-4 bg-muted/50">
          <CardHeader className="pb-3">
            <Link 
              to={`/profile/${originalPost.userId._id}`}
              className="flex items-center gap-3"
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src={originalPost.userId.avatarUrl} />
                <AvatarFallback>
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-sm">{originalPost.userId.fullname}</p>
                <p className="text-xs text-muted-foreground">
                  @{originalPost.userId.username}
                </p>
              </div>
            </Link>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-sm whitespace-pre-wrap">{originalPost.content}</p>
            {originalPost.imageUrl && (
              <img
                src={originalPost.imageUrl}
                alt="Shared post"
                className="w-full rounded-lg mt-3 object-contain"
              />
            )}
          </CardContent>
        </Card>
      )
    }

    if (post.sharedType === 'plant') {
      if (!post.sharedPlant) {
        return renderDeletedContent('plant')
      }

      const plant = post.sharedPlant
      const plantUserId = typeof plant.userId === 'string' 
        ? plant.userId 
        : plant.userId?._id || plant.userId
      const isOwnPlant = currentUser?._id === plantUserId
      const plantLink = isOwnPlant 
        ? `/plants/${plant._id}` 
        : `/users/${plantUserId}/plants/${plant._id}`

      return (
        <Card className="mt-4 bg-muted/50">
          <CardHeader className="pb-3">
            <Link 
              to={plantLink}
              className="flex items-center gap-3"
            >
              <div>
                <p className="font-semibold text-sm">{plant.name}</p>
                <p className="text-xs text-muted-foreground">Plant</p>
              </div>
            </Link>
          </CardHeader>
          <CardContent className="pt-0">
            {plant.description && (
              <p className="text-sm text-muted-foreground mb-3">{plant.description}</p>
            )}
            {plant.imageUrl && (
              <img
                src={plant.imageUrl}
                alt={plant.name}
                className="w-full rounded-lg object-cover"
              />
            )}
          </CardContent>
        </Card>
      )
    }

    if (post.sharedType === 'diary') {
      if (!post.sharedDiary) {
        return renderDeletedContent('diary entry')
      }

      const sharedDiary = post.sharedDiary

      if (!sharedDiary.plant || !sharedDiary.entry) {
        return renderDeletedContent('diary entry')
      }

      const plantUserId = getUserId(sharedDiary.plant.userId)

      const isOwnPlant = currentUser?._id === plantUserId
      const diaryLink = isOwnPlant 
        ? `/plants/${sharedDiary.plantId}` 
        : `/users/${plantUserId}/plants/${sharedDiary.plantId}`

      return (
        <Card className="mt-4 bg-muted/50">
          <CardHeader className="pb-3">
            <Link 
              to={diaryLink}
              className="flex items-center gap-3"
            >
              <div>
                <p className="font-semibold text-sm">
                  {sharedDiary.plant.name}
                </p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    Diary Entry
                  </Badge>
                  {sharedDiary.entry.date && (
                    <span className="text-xs text-muted-foreground">
                      {new Date(sharedDiary.entry.date).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </CardHeader>
          <CardContent className="pt-0">
            {sharedDiary.entry.note && (
              <p className="text-sm text-muted-foreground mb-3 whitespace-pre-wrap">
                {sharedDiary.entry.note}
              </p>
            )}
            {sharedDiary.entry.photoUrl && (
              <img
                src={sharedDiary.entry.photoUrl}
                alt="Diary entry"
                className="w-full rounded-lg object-cover"
              />
            )}
          </CardContent>
        </Card>
      )
    }

    return renderDeletedContent('content')
  }

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <div className="flex items-start justify-between">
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
                @{post.userId.username} • {' '}
                {formatDistanceToNow(new Date(post.createdAt), {
                  addSuffix: true,
                })}
              </p>
            </div>
          </Link>

          {isOwnShare && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleDeleteShare}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Share
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        <div className="flex items-center gap-2 text-muted-foreground text-sm mt-2">
          <Share2 className="h-4 w-4" />
          <span>
            shared a {post.sharedType}
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Share comment/content */}
        {post.content && (
          <p className="whitespace-pre-wrap">{post.content}</p>
        )}

        {/* Shared content */}
        {renderSharedContent()}
      </CardContent>
    </Card>
  )
}

export default SharedPostCard