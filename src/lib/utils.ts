export function formatDZD(amount: number): string {
  if (amount === undefined || amount === null) return '0 DA';
  return `${amount.toLocaleString('en-US')} DA`;
}

export function formatDate(dateString: string | Date): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-DZ', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export function cn(...inputs: any[]): string {
  return inputs.filter(Boolean).join(' ');
}
