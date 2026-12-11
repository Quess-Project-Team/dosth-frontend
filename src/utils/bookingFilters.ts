export function matchesBookingService(
  bookingCategoryId: string | undefined,
  selectedCategoryId: string,
): boolean {
  return selectedCategoryId === 'All' || bookingCategoryId === selectedCategoryId
}

export function matchesBookingDate(bookingDate: string, selectedDate: string): boolean {
  return !selectedDate || bookingDate === selectedDate
}
