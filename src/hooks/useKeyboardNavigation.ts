import { useEffect } from 'react';
import { useChessMapStore } from '../store/useChessMapStore';

export function useKeyboardNavigation() {
  const goBack = useChessMapStore((s) => s.goBack);
  const goForward = useChessMapStore((s) => s.goForward);
  const goToStart = useChessMapStore((s) => s.goToStart);
  const goToEnd = useChessMapStore((s) => s.goToEnd);
  const treePanelView = useChessMapStore((s) => s.treePanelView);
  const setTreePanelView = useChessMapStore((s) => s.setTreePanelView);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Don't capture when typing in inputs/textareas
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          goBack();
          break;
        case 'ArrowRight':
          e.preventDefault();
          goForward();
          break;
        case 'Home':
          e.preventDefault();
          goToStart();
          break;
        case 'End':
          e.preventDefault();
          goToEnd();
          break;
        case 'g':
          if (!e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            setTreePanelView(treePanelView === 'text' ? 'graph' : 'text');
          }
          break;
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goBack, goForward, goToStart, goToEnd, treePanelView, setTreePanelView]);
}
