import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar, X } from 'lucide-react';
import { format } from 'date-fns';

const DateRangeFilter = ({ onFilterChange, startDate, endDate }) => {
  const [localStartDate, setLocalStartDate] = useState(startDate || '');
  const [localEndDate, setLocalEndDate] = useState(endDate || '');
  const [open, setOpen] = useState(false);

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const handleApply = () => {
    onFilterChange(localStartDate, localEndDate);
    setOpen(false);
  };

  const handleClear = () => {
    setLocalStartDate('');
    setLocalEndDate('');
    onFilterChange('', '');
    setOpen(false);
  };

  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      return format(new Date(dateStr), 'MMM dd, yyyy');
    } catch {
      return dateStr;
    }
  };

  const hasActiveFilter = startDate || endDate;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant={hasActiveFilter ? "default" : "outline"} size="sm" className="gap-2">
          <Calendar className="h-4 w-4" />
          {hasActiveFilter ? (
            <span className="hidden sm:inline">
              {formatDisplayDate(startDate)} - {formatDisplayDate(endDate)}
            </span>
          ) : (
            <span className="hidden sm:inline">Filter by dates</span>
          )}
          <span className="sm:hidden">Dates</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Filter by availability</h4>
            <p className="text-sm text-muted-foreground">
              Select your check-in and check-out dates
            </p>
          </div>
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="filter-start">Check-in Date</Label>
              <Input
                id="filter-start"
                type="date"
                value={localStartDate}
                onChange={(e) => setLocalStartDate(e.target.value)}
                min={getTodayDate()}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="filter-end">Check-out Date</Label>
              <Input
                id="filter-end"
                type="date"
                value={localEndDate}
                onChange={(e) => setLocalEndDate(e.target.value)}
                min={localStartDate || getTodayDate()}
                disabled={!localStartDate}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={handleApply} 
              className="flex-1"
              disabled={!localStartDate || !localEndDate}
            >
              Apply Filter
            </Button>
            <Button 
              onClick={handleClear} 
              variant="outline"
              size="icon"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default DateRangeFilter;
