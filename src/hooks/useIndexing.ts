import { useCallback } from 'react';
import { useStore } from '../store';
import { triggerIndex } from '../api/apiClient';

export function useIndexing(projectId: string) {
  const indexingTasks = useStore((s) => s.indexingTasks);
  const setIndexingTasks = useStore((s) => s.setIndexingTasks);

  const startIndexing = useCallback(async () => {
    const result = await triggerIndex(projectId);
    setIndexingTasks(result.tasks);
  }, [projectId, setIndexingTasks]);

  return {
    indexingTasks,
    startIndexing,
  };
}
