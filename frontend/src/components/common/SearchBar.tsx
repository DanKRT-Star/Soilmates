import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search } from 'lucide-react'

interface SearchBarProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onSearch?: (query: string) => void
  onClear?: () => void
  disabled?: boolean
  loading?: boolean
  className?: string
  showButton?: boolean
}

const SearchBar = ({ 
  placeholder = "Search...", 
  value: controlledValue,
  onChange,
  onSearch,
  onClear,
  disabled = false,
  loading = false,
  className = '',
  showButton = false
}: SearchBarProps) => {
  const [internalValue, setInternalValue] = useState('')
  
  const value = controlledValue !== undefined ? controlledValue : internalValue
  const handleChange = (newValue: string) => {
    if (controlledValue === undefined) {
      setInternalValue(newValue)
    }
    onChange?.(newValue)
  }

  const handleSearch = () => {
    onSearch?.(value)
  }

  const handleClear = () => {
    if (controlledValue === undefined) {
      setInternalValue('')
    }
    onClear?.()
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onSearch) {
      e.preventDefault()
      handleSearch()
    }
  }

  if (showButton) {
    return (
      <div className={`flex gap-2 ${className}`}>
        <Input
          placeholder={placeholder}
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={disabled || loading}
        />
        <Button 
          onClick={handleSearch} 
          disabled={disabled || loading} 
          className='rounded-full'
        >
          <Search className="size-4" />
        </Button>
        {onClear && (
          <Button 
            className='dark:hover:bg-accent dark:border-white/85 dark:hover:border-transparent' 
            variant="outline" 
            onClick={handleClear}
            disabled={disabled || loading}
          >
            Clear
          </Button>
        )}
      </div>
    )
  }

  return (
    <form 
      className={`flex-1 relative ${className}`}
      onSubmit={(e) => e.preventDefault()}
    >
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
      <Input
        placeholder={placeholder}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        onKeyPress={handleKeyPress}
        className="pl-10"
        disabled={disabled || loading}
        aria-label="Search"
      />
    </form>
  )
}

export default SearchBar