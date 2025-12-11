import { useDiagramStore } from '../../state/diagramStore';
import { NodeType } from '../../types';
import { ColorPicker } from './ColorPicker';
import { colorPalette, borderColors } from '../../utils/colors';

export const Sidebar = () => {
  const addNode = useDiagramStore((state) => state.addNode);
  const selectedNodeId = useDiagramStore((state) => state.selectedNodeId);
  const nodes = useDiagramStore((state) => state.nodes);
  const updateNodeData = useDiagramStore((state) => state.updateNodeData);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  const handleAddNode = (type: NodeType) => {
    // Add node at center of viewport
    addNode(type, { x: 250 + Math.random() * 100, y: 200 + Math.random() * 100 });
  };

  const handleBgColorChange = (color: string) => {
    if (selectedNodeId) {
      updateNodeData(selectedNodeId, { backgroundColor: color });
    }
  };

  const handleBorderColorChange = (color: string) => {
    if (selectedNodeId) {
      updateNodeData(selectedNodeId, { borderColor: color });
    }
  };

  return (
    <div className="sidebar">
      {/* Add Nodes Section */}
      <div className="sidebar-section">
        <div className="sidebar-title">Add Shapes</div>
        
        <button className="node-button" onClick={() => handleAddNode('rectangle')}>
          <div className="node-icon">
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
              <rect x="1" y="1" width="16" height="12" stroke="#374151" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <span>Rectangle</span>
        </button>

        <button className="node-button" onClick={() => handleAddNode('circle')}>
          <div className="node-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="7" stroke="#374151" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <span>Circle</span>
        </button>

        <button className="node-button" onClick={() => handleAddNode('diamond')}>
          <div className="node-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="9" y="1" width="10" height="10" transform="rotate(45 9 1)" stroke="#374151" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <span>Diamond</span>
        </button>

        <button className="node-button" onClick={() => handleAddNode('text')}>
          <div className="node-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <text x="4" y="14" fontSize="14" fill="#374151" fontWeight="bold">T</text>
            </svg>
          </div>
          <span>Text</span>
        </button>
      </div>

      {/* Node Properties Section */}
      {selectedNode && (
        <div className="sidebar-section">
          <div className="sidebar-title">Node Properties</div>
          
          <div className="mb-3">
            <label className="block text-sm text-gray-600 mb-1">Background Color</label>
            <ColorPicker
              colors={colorPalette}
              selectedColor={selectedNode.data.backgroundColor}
              onChange={handleBgColorChange}
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm text-gray-600 mb-1">Border Color</label>
            <ColorPicker
              colors={borderColors}
              selectedColor={selectedNode.data.borderColor}
              onChange={handleBorderColorChange}
            />
          </div>

          <div className="text-xs text-gray-500 mt-4">
            Double-click node to edit label
          </div>
        </div>
      )}

      {/* Help Section */}
      <div className="sidebar-section mt-auto">
        <div className="sidebar-title">Tips</div>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• Drag from handles to connect</li>
          <li>• Double-click to edit labels</li>
          <li>• Right-click for context menu</li>
          <li>• Delete key removes selection</li>
        </ul>
      </div>
    </div>
  );
};
