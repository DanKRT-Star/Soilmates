import { useState, useEffect, useRef } from 'react'
import { useCityStore } from '@/stores/useCityStore'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  Command,
  CommandInput,
  CommandItem,
  CommandGroup,
  CommandEmpty,
} from '@/components/ui/command'
import { Check, ChevronsUpDown } from 'lucide-react'

interface Props {
  value?: string
  onChange: (value: string) => void
}

export const CityCombobox = ({ value, onChange }: Props) => {
  const [open, setOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [width, setWidth] = useState(0)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const { cities, loading, searchCities, clearCities } = useCityStore()

  // Measure trigger width
  useEffect(() => {
    if (triggerRef.current) {
      setWidth(triggerRef.current.offsetWidth)
    }
  }, [open])

  // Debounce search với 500ms delay
  useEffect(() => {
    if (!searchTerm.trim()) {
      clearCities()
      return
    }

    const timer = setTimeout(() => {
      searchCities(searchTerm)
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm, searchCities, clearCities])

  // Clear khi đóng popover
  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen)
    if (!newOpen) {
      setSearchTerm('')
      clearCities()
    }
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          ref={triggerRef}
          variant="outline"
          role="combobox"
          className="w-full justify-between bg-transparent"
        >
          {value || 'Select city'}
          <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent 
        className="p-0"
        style={{ width: width || 'auto' }}
        align="start"
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search city (e.g., Hanoi, Tokyo)..."
            value={searchTerm}
            onValueChange={setSearchTerm}
          />

          <CommandEmpty>
            {loading ? 'Searching...' : searchTerm ? 'No city found' : 'Type to search'}
          </CommandEmpty>

          <CommandGroup className="max-h-[200px] overflow-auto">
            {cities.map((city, index) => {
              const label = `${city.name}, ${city.country}`

              return (
                <CommandItem
                  key={`${city.name}-${city.country}-${index}`}
                  value={label}
                  onSelect={() => {
                    onChange(label)
                    setOpen(false)
                  }}
                >
                  <Check
                    className={`mr-2 h-4 w-4 ${
                      value === label ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  {label}
                </CommandItem>
              )
            })}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  )
}