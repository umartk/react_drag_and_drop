import { Node, Edge } from '@xyflow/react';

// Node types enum
export type NodeType = 'rectangle' | 'circle' | 'diamond' | 'text';

// Custom node data interface
export interface CustomNodeData {
  label: string;
  backgroundColor: string;
  borderColor: string;
  width?: number;
  height?: number;
  [key: string]: unknown;
}

// Typed node with our custom data
export type DiagramNode = Node<CustomNodeData>;

// Diagram state for save/load
export interface DiagramState {
  nodes: DiagramNode[];
  edges: Edge[];
}

// History state for undo/redo
export interface HistoryState {
  past: DiagramState[];
  present: DiagramState;
  future: DiagramState[];
}

// Context menu state
export interface ContextMenuState {
  show: boolean;
  x: number;
  y: number;
  type: 'node' | 'edge' | 'canvas';
  nodeId?: string;
  edgeId?: string;
}
