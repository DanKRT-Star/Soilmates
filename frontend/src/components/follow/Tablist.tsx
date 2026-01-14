import { TabsList, TabsTrigger } from '@/components/ui/tabs'

interface TablistProps {
    followersLength: number;
    followingsLength: number;
    requestsLength: number
}

const Tablist = ({followersLength, followingsLength, requestsLength} : TablistProps) => {
  return (
    <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="followers" className='text-xs md:text-sm'>Followers ({followersLength})</TabsTrigger>
          <TabsTrigger value="following" className='text-xs md:text-sm'>Following ({followingsLength})</TabsTrigger>
          <TabsTrigger value="requests" className='text-xs md:text-sm'>Requests ({requestsLength})</TabsTrigger>
    </TabsList>
  )
}

export default Tablist