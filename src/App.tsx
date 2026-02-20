import { Header } from './components/Header';
import { BoardPanel } from './components/BoardPanel';
import { TreePanel } from './components/TreePanel';
import { EvalBar } from './components/eval/EvalBar';
import { EvalPanel } from './components/eval/EvalPanel';
import { ExplorerPanel } from './components/explorer/ExplorerPanel';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';

function App() {
  useKeyboardNavigation();

  return (
    <div className="min-h-screen flex flex-col bg-[#1a1a2e]">
      <Header />
      <main className="flex-1 flex items-start justify-center gap-6 p-6">
        <div className="flex items-start gap-2">
          <EvalBar />
          <BoardPanel />
        </div>
        <div className="flex flex-col gap-3 flex-1 min-w-[280px] max-w-[400px]">
          <TreePanel />
          <div className="bg-[#16213e] rounded-lg border border-[#0f3460]">
            <EvalPanel />
          </div>
          <div className="bg-[#16213e] rounded-lg border border-[#0f3460]">
            <ExplorerPanel />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
