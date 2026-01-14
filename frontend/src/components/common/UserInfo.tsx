import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Link } from 'react-router';

interface UserInfoProps {

  user: {
    _id?: string;
    username?: string;
    fullname?: string;
    avatarUrl?: string,
  } | null;
}

const UserInfo = ({ user }: UserInfoProps) => {
  return (
    <Link to={`/profile/${user?._id}`}  className='flex items-center gap-2'>
      <Avatar className="h-10 w-10 rounded-full border-2 border-primary">
        <AvatarImage src={user?.avatarUrl} alt={user?.fullname} />
        <AvatarFallback className="rounded-lg">CN</AvatarFallback>
      </Avatar>
      <div>
        <p className="font-medium">{user?.fullname || 'Unknown'}</p>
        <p className="text-sm text-muted-foreground">@{user?.username}</p>
      </div>
    </Link>
  )
}

export default UserInfo