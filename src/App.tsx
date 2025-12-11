import { ReactFlowProvider } from '@xyflow/react';
import { Sidebar } from './components/Sidebar';
import { Toolbar } from './components/Toolbar';
import { Canvas } from './components/Canvas';

/**
 * Main App Component
 * 
 * Layout:
 * - Sidebar (left): Node creation buttons, color pickers, tips
 * - Main area (right): Toolbar (top) + Canvas (React Flow)
 * 
 * Features:
 * - Add nodes: Rectangle, Circle, Diamond, Text
 * - Connect nodes with edges
 * - Edit node labels (double-click)
 * - Change node colors
 * - Undo/Redo (Ctrl+Z / Ctrl+Y)
 * - Save/Load diagrams as JSON
 * - Auto-save to localStorage
 * - Context menus (right-click)
 * - Keyboard shortcuts (Delete, Ctrl+Z, Ctrl+Y)
 */
function App() {
  return (
    <ReactFlowProvider>
      <div className="flex h-screen w-screen overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar />
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Top Toolbar */}
          <Toolbar />
          
          {/* Canvas */}
          <Canvas />
        </div>
      </div>
    </ReactFlowProvider>
  );
}

export default App;
