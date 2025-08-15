export function formatDate(date: string): string {
  return new Date(date).toLocaleString();
}

export function formatStatus(status: string): string {
  switch (status) {
    case 'idle': return 'Idle';
    case 'indexing': return 'Indexing';
    case 'ready': return 'Ready';
    case 'error': return 'Error';
    default: return status;
  }
}
