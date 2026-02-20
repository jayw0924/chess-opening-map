import { useChessMapStore } from '../store/useChessMapStore';

export function NavigationBar() {
  const goToStart = useChessMapStore((s) => s.goToStart);
  const goBack = useChessMapStore((s) => s.goBack);
  const goForward = useChessMapStore((s) => s.goForward);
  const goToEnd = useChessMapStore((s) => s.goToEnd);
  const tree = useChessMapStore((s) => s.tree);
  const currentNodeId = useChessMapStore((s) => s.currentNodeId);

  const currentNode = tree.nodes.get(currentNodeId);
  const isAtStart = currentNodeId === tree.rootId;
  const isAtEnd = !currentNode || currentNode.children.length === 0;

  const buttons = [
    { label: '\u23EE', title: 'Go to start (Home)', onClick: goToStart, disabled: isAtStart },
    { label: '\u25C0', title: 'Go back (Left arrow)', onClick: goBack, disabled: isAtStart },
    { label: '\u25B6', title: 'Go forward (Right arrow)', onClick: goForward, disabled: isAtEnd },
    { label: '\u23ED', title: 'Go to end (End)', onClick: goToEnd, disabled: isAtEnd },
  ];

  return (
    <div className="flex justify-center gap-1 mt-2">
      {buttons.map((btn) => (
        <button
          key={btn.title}
          onClick={btn.onClick}
          disabled={btn.disabled}
          title={btn.title}
          className="px-4 py-2 text-lg rounded bg-[#16213e] hover:bg-[#0f3460] disabled:opacity-30 disabled:cursor-not-allowed text-white transition-colors cursor-pointer"
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
}
