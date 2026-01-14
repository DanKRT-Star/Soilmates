import { useInfiniteQuery } from '@tanstack/react-query'
import { perenualService } from '@/services/plantLibraryService'
import type { PerenualSearchParams } from '@/types/plantLibrary'

export const usePlants = (filters: PerenualSearchParams) => {
  return useInfiniteQuery({
    queryKey: ['plants', filters], 
    
    queryFn: ({ pageParam = 1 }) => 
      perenualService.getPlantList({ ...filters, page: pageParam }),
    
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (!lastPage || !lastPage.current_page || !lastPage.last_page) {
        return undefined;
      }
      
      if (lastPage.current_page < lastPage.last_page) {
        return lastPage.current_page + 1;
      }
      
      return undefined;
    },
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 5,
    retry: (failureCount, error: unknown) => {
      const hasResponseStatus = (err: unknown): err is { response: { status: number } } => {
        return (
          err !== null &&
          typeof err === 'object' &&
          'response' in err &&
          err.response !== null &&
          typeof err.response === 'object' &&
          'status' in err.response &&
          typeof err.response.status === 'number'
        );
      };
      if (hasResponseStatus(error)) {
        const status = error.response.status;
        if (status >= 400 && status < 500) {
          return false;
        }
      }
      return failureCount < 2;
    },
    
    retryDelay: (attemptIndex) => {
      return Math.min(1000 * 2 ** attemptIndex, 30000);
    },
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    refetchOnMount: false,
  })
}