// Format a number as Indian Rupee string e.g. ₹1,23,456
export function formatINR(amount) {
  return '₹' + Math.abs(amount).toLocaleString('en-IN');
}

// Compute month index from date string 'YYYY-MM-DD'
export function monthIndex(dateStr) {
  return new Date(dateStr).getMonth();
}

// Short month names
export const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
