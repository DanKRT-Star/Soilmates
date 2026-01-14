import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { UserInfo } from '@/types/follow'
import UserInfoComponent from '../common/UserInfo'

interface RequestsListProps {
  requests: {
    _id: string;
    from: UserInfo;
  }[];
  onAccept: (requestId: string) => void;
  onDecline: (requestId: string) => void;
}

const RequestsList = ({ requests, onAccept, onDecline }: RequestsListProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Follow Requests</CardTitle>
      </CardHeader>
      <CardContent>
        {requests.length === 0 ? (
          <p>No pending requests.</p>
        ) : (
          <div className="space-y-4">
            {requests.map((request) => (
              <div key={request._id} className="flex flex-col items-start justify-between gap-4 p-4 border rounded md:flex-row">
                <UserInfoComponent user={request.from} />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => onAccept(request._id)}
                  >
                    Accept
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onDecline(request._id)}
                  >
                    Decline
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default RequestsList