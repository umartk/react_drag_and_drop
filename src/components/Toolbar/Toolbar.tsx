import { useRef } from 'react';
import { useReactFlow } from '@xyflow/react';
import { useDiagramStore } from '../../state/diagramStore';
import { downloadJson, readFileAsText } from '../../utils/download';

export const Toolbar = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { fitView, zoomIn, zoomOut } = useReactFlow();
  
  const undo = useDiagramStore((state) => state.undo);
  const redo = useDiagramStore((state) => state.redo);
  const past = useDiagramStore((state) => state.past);
  const future = useDiagramStore((state) => state.future);
  const saveDiagram = useDiagramStore((state) => state.saveDiagram);
  const loadDiagram = useDiagramStore((state) => state.loadDiagram);
  const deleteSelected = useDiagramStore((state) => state.deleteSelected);
  const clearDiagram = useDiagramStore((state) => state.clearDiagram);
  const selectedNodeId = useDiagramStore((state) => state.selectedNodeId);
  const selectedEdgeId = useDiagramStore((state) => state.selectedEdgeId);

  const handleSave = () => {
    const json = saveDiagram();
    downloadJson(json, 'diagram.json');
  };

  const handleLoad = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const content = await readFileAsText(file);
      loadDiagram(content);
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleLoadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="toolbar">
      {/* Undo/Redo */}
      <button
        className="toolbar-button"
        onClick={undo}
        disabled={past.length === 0}
        title="Undo (Ctrl+Z)"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 10h10a5 5 0 0 1 5 5v2" />
          <path d="M3 10l4-4" />
          <path d="M3 10l4 4" />
        </svg>
      </button>
      
      <button
        className="toolbar-button"
        onClick={redo}
        disabled={future.length === 0}
        title="Redo (Ctrl+Y)"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10H11a5 5 0 0 0-5 5v2" />
          <path d="M21 10l-4-4" />
          <path d="M21 10l-4 4" />
        </svg>
      </button>

      <div className="toolbar-divider" />

      {/* Zoom Controls */}
      <button className="toolbar-button" onClick={() => zoomIn()} title="Zoom In">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
          <path d="M11 8v6" />
          <path d="M8 11h6" />
        </svg>
      </button>
      
      <button className="toolbar-button" onClick={() => zoomOut()} title="Zoom Out">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
          <path d="M8 11h6" />
        </svg>
      </button>
      
      <button className="toolbar-button" onClick={() => fitView({ padding: 0.2 })} title="Fit View">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 3H5a2 2 0 0 0-2 2v3" />
          <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
          <path d="M3 16v3a2 2 0 0 0 2 2h3" />
          <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
        </svg>
      </button>

      <div className="toolbar-divider" />

      {/* Delete */}
      <button
        className="toolbar-button"
        onClick={deleteSelected}
        disabled={!selectedNodeId && !selectedEdgeId}
        title="Delete Selected (Del)"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>

      <button className="toolbar-button" onClick={clearDiagram} title="Clear All">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 9l6 6" />
          <path d="M15 9l-6 6" />
        </svg>
      </button>

      <div className="toolbar-divider" />

      {/* Save/Load */}
      <button className="toolbar-button" onClick={handleSave} title="Export JSON">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      </button>
      
      <button className="toolbar-button" onClick={handleLoadClick} title="Import JSON">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      </button>
      
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleLoad}
        style={{ display: 'none' }}
      />

      {/* Status indicator */}
      <div className="ml-auto text-xs text-gray-500">
        Auto-saving enabled
      </div>
    </div>
  );
};
