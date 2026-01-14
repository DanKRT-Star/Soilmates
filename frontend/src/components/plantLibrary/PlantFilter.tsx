import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import type { PerenualSearchParams } from '@/types/plantLibrary'
import { Filter, X } from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

interface PlantFiltersProps {
  filters: PerenualSearchParams
  onFilterChange: (filters: PerenualSearchParams) => void
  disabled?: boolean
}

const PlantFilters = ({ filters, onFilterChange, disabled }: PlantFiltersProps) => {

  const updateFilter = <K extends keyof PerenualSearchParams>(
    key: K, 
    value: PerenualSearchParams[K]
  ) => {
    const newFilters = { ...filters }
    
    // Remove filter if value is falsy (undefined, null, false, empty string)
    if (!value && value !== false) {
      delete newFilters[key]
    } else {
      newFilters[key] = value
    }
    
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    onFilterChange({})
  }

  // Clear individual filter
  const clearFilter = (key: keyof PerenualSearchParams) => {
    const newFilters = { ...filters }
    delete newFilters[key]
    onFilterChange(newFilters)
  }

  const hasActiveFilters = Object.keys(filters).length > 0
  const activeFilterCount = Object.keys(filters).length

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" disabled={disabled}>
          <Filter className="mr-2 h-4 w-4" />
          Filters
          {hasActiveFilters && (
            <span className="ml-2 rounded-full bg-primary text-primary-foreground px-2 py-0.5 text-xs font-medium">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="start">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Filter Plants</h4>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear all
              </Button>
            )}
          </div>

          {/* Cycle Filter */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Life Cycle</Label>
              {filters.cycle && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-5 px-1"
                  onClick={() => clearFilter('cycle')}
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>
            <Select
              value={filters.cycle || ''}
              onValueChange={(value) => {
                updateFilter('cycle', value as PerenualSearchParams['cycle'] || undefined)
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select cycle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="perennial">Perennial</SelectItem>
                <SelectItem value="annual">Annual</SelectItem>
                <SelectItem value="biennial">Biennial</SelectItem>
                <SelectItem value="biannual">Biannual</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Watering Filter */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Watering Needs</Label>
              {filters.watering && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-5 px-1"
                  onClick={() => clearFilter('watering')}
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>
            <Select
              value={filters.watering || ''}
              onValueChange={(value) => {
                updateFilter('watering', value as PerenualSearchParams['watering'] || undefined)
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select watering" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="frequent">Frequent</SelectItem>
                <SelectItem value="average">Average</SelectItem>
                <SelectItem value="minimum">Minimum</SelectItem>
                <SelectItem value="none">None</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Sunlight Filter */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Sunlight Requirements</Label>
              {filters.sunlight && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-5 px-1"
                  onClick={() => clearFilter('sunlight')}
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>
            <Select
              value={filters.sunlight || ''}
              onValueChange={(value) => {
                updateFilter('sunlight', value as PerenualSearchParams['sunlight'] || undefined)
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select sunlight" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="full_sun">Full Sun</SelectItem>
                <SelectItem value="sun-part_shade">Sun to Part Shade</SelectItem>
                <SelectItem value="part_shade">Part Shade</SelectItem>
                <SelectItem value="full_shade">Full Shade</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Boolean Filters */}
          <div className="space-y-3 pt-2 border-t">
            <div className="flex items-center justify-between">
              <Label htmlFor="indoor">Indoor Plant</Label>
              <Switch
                id="indoor"
                checked={filters.indoor || false}
                onCheckedChange={(checked: boolean) => 
                  updateFilter('indoor', checked || undefined)
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="edible">Edible</Label>
              <Switch
                id="edible"
                checked={filters.edible || false}
                onCheckedChange={(checked: boolean) => 
                  updateFilter('edible', checked || undefined)
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="poisonous">Poisonous</Label>
              <Switch
                id="poisonous"
                checked={filters.poisonous || false}
                onCheckedChange={(checked: boolean) => 
                  updateFilter('poisonous', checked || undefined)
                }
              />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default PlantFilters