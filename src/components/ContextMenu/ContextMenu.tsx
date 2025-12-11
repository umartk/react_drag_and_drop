import { useEffect, useRef } from 'react';
import { useDiagramStore } from '../../state/diagramStore';
import { ContextMenuState, NodeType } from '../../types';
import { colorPalette } from '../../utils/colors';

interface ContextMenuProps {
  menu: ContextMenuState;
  onClose: () => void;
}

export const ContextMenu = ({ menu, onClose }: ContextMenuProps) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const deleteNode = useDiagramStore((state) => state.deleteNode);
  const duplicateNode = useDiagramStore((state) => state.duplicateNode);
  const deleteEdge = useDiagramStore((state) => state.deleteEdge);
  const addNode = useDiagramStore((state) => state.addNode);
  const updateNodeData = useDiagramStore((state) => state.updateNodeData);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  // Close on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!menu.show) return null;

  const handleDeleteNode = () => {
    if (menu.nodeId) {
      deleteNode(menu.nodeId);
    }
    onClose();
  };

  const handleDuplicateNode = () => {
    if (menu.nodeId) {
      duplicateNode(menu.nodeId);
    }
    onClose();
  };

  const handleDeleteEdge = () => {
    if (menu.edgeId) {
      deleteEdge(menu.edgeId);
    }
    onClose();
  };

  const handleAddNode = (type: NodeType) => {
    addNode(type, { x: menu.x, y: menu.y });
    onClose();
  };

  const handleChangeColor = (color: string) => {
    if (menu.nodeId) {
      updateNodeData(menu.nodeId, { backgroundColor: color });
    }
    onClose();
  };

  return (
    <div
      ref={ref}
      className="context-menu"
      style={{ left: menu.x, top: menu.y }}
    >
      {/* Node context menu */}
      {menu.type === 'node' && (
        <>
          <div className="context-menu-item" onClick={handleDuplicateNode}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            Duplicate
          </div>
          
          <div className="context-menu-divider" />
          
          <div className="px-3 py-2 text-xs text-gray-500">Quick Colors</div>
          <div className="px-3 pb-2 flex gap-1 flex-wrap">
            {colorPalette.slice(0, 10).map((color) => (
              <div
                key={color}
                className="w-5 h-5 rounded cursor-pointer border border-gray-200 hover:scale-110 transition-transform"
                style={{ backgroundColor: color }}
                onClick={() => handleChangeColor(color)}
              />
            ))}
          </div>
          
          <div className="context-menu-divider" />
          
          <div className="context-menu-item text-red-600" onClick={handleDeleteNode}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
            Delete
          </div>
        </>
      )}

      {/* Edge context menu */}
      {menu.type === 'edge' && (
        <div className="context-menu-item text-red-600" onClick={handleDeleteEdge}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
          Delete Edge
        </div>
      )}

      {/* Canvas context menu */}
      {menu.type === 'canvas' && (
        <>
          <div className="px-3 py-2 text-xs text-gray-500">Add Shape</div>
          <div className="context-menu-item" onClick={() => handleAddNode('rectangle')}>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <rect x="1" y="1" width="14" height="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
            Rectangle
          </div>
          <div className="context-menu-item" onClick={() => handleAddNode('circle')}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
            Circle
          </div>
          <div className="context-menu-item" onClick={() => handleAddNode('diamond')}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="8" y="1" width="9" height="9" transform="rotate(45 8 1)" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
            Diamond
          </div>
          <div className="context-menu-item" onClick={() => handleAddNode('text')}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <text x="3" y="13" fontSize="12" fill="currentColor" fontWeight="bold">T</text>
            </svg>
            Text
          </div>
        </>
      )}
    </div>
  );
};
