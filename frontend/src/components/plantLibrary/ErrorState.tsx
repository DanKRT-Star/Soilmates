// components/plant-library/ErrorState.tsx
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle, RotateCcw } from 'lucide-react'

interface ErrorStateProps {
  error?: Error | unknown
  onRetry?: () => void
  title?: string
  description?: string
  imageSrc?: string
  imageAlt?: string
}

const ErrorState = ({
  error,
  onRetry,
  title = "Something went wrong",
  description,
  imageSrc,
  imageAlt = "Error illustration"
}: ErrorStateProps) => {
  const errorMessage = error instanceof Error 
    ? error.message 
    : description || 'An unexpected error occurred. Please try again.'

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      {/* Image Placeholder */}
      {imageSrc && (
        <div className="mb-6 w-full max-w-md">
          <img 
            src={imageSrc} 
            alt={imageAlt}
            className="w-full h-auto object-contain"
          />
        </div>
      )}

      {/* Error Alert */}
      <Alert variant="destructive" className="max-w-2xl">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription className="ml-2">
          <div className="space-y-2">
            <p className="font-medium">{title}</p>
            <p className="text-sm">
              {errorMessage}
            </p>
            {onRetry && (
              <Button 
                onClick={onRetry} 
                variant="outline"
                size="sm"
                className="mt-3"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Try Again
              </Button>
            )}
          </div>
        </AlertDescription>
      </Alert>
    </div>
  )
}

export default ErrorState