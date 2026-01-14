import type { Post } from '@/types/post'
import type { SharedPost } from '@/types/share'
import PostCard from './PostCard'
import SharedPostCard from './SharedPostCard'

interface PostFeedItemProps {
  post: Post | SharedPost
}

const PostFeedItem = ({ post }: PostFeedItemProps) => {
  const isSharedPost = (post: Post | SharedPost): post is SharedPost => {
    return 'isShared' in post && post.isShared === true
  }

  if (isSharedPost(post)) {
    return <SharedPostCard post={post} />
  }

  return <PostCard post={post} />
}

export default PostFeedItem