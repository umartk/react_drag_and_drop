import { create } from 'zustand';
import {
  Edge,
  EdgeChange,
  NodeChange,
  applyNodeChanges,
  applyEdgeChanges,
  Connection,
  addEdge,
} from '@xyflow/react';
import { v4 as uuidv4 } from 'uuid';
import { DiagramNode, DiagramState, NodeType, CustomNodeData } from '../types';

// Default colors for new nodes
const DEFAULT_BG_COLOR = '#ffffff';
const DEFAULT_BORDER_COLOR = '#374151';

// Storage key for localStorage
const STORAGE_KEY = 'diagram-autosave';

interface DiagramStore {
  // Current state
  nodes: DiagramNode[];
  edges: Edge[];
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  
  // History for undo/redo
  past: DiagramState[];
  future: DiagramState[];
  
  // Actions
  onNodesChange: (changes: NodeChange<DiagramNode>[]) => void;
  onEdgesChange: (changes: EdgeChange<Edge>[]) => void;
  onConnect: (connection: Connection) => void;
  
  addNode: (type: NodeType, position?: { x: number; y: number }) => void;
  deleteNode: (nodeId: string) => void;
  duplicateNode: (nodeId: string) => void;
  updateNodeData: (nodeId: string, data: Partial<CustomNodeData>) => void;
  updateNodeLabel: (nodeId: string, label: string) => void;
  
  deleteEdge: (edgeId: string) => void;
  updateEdgeStyle: (edgeId: string, style: 'default' | 'straight' | 'smoothstep') => void;
  
  setSelectedNode: (nodeId: string | null) => void;
  setSelectedEdge: (edgeId: string | null) => void;
  deleteSelected: () => void;
  
  // History actions
  undo: () => void;
  redo: () => void;
  saveToHistory: () => void;
  
  // Save/Load
  saveDiagram: () => string;
  loadDiagram: (json: string) => void;
  autoSave: () => void;
  loadFromStorage: () => void;
  clearDiagram: () => void;
}

// Helper to create a new node
const createNode = (type: NodeType, position: { x: number; y: number }): DiagramNode => {
  const id = uuidv4();
  const baseData: CustomNodeData = {
    label: type.charAt(0).toUpperCase() + type.slice(1),
    backgroundColor: DEFAULT_BG_COLOR,
    borderColor: DEFAULT_BORDER_COLOR,
  };

  return {
    id,
    type,
    position,
    data: baseData,
  };
};

export const useDiagramStore = create<DiagramStore>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  selectedEdgeId: null,
  past: [],
  future: [],

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection) => {
    get().saveToHistory();
    set({
      edges: addEdge(
        {
          ...connection,
          type: 'smoothstep',
          animated: false,
        },
        get().edges
      ),
    });
  },

  addNode: (type, position = { x: 250, y: 250 }) => {
    get().saveToHistory();
    const newNode = createNode(type, position);
    set({
      nodes: [...get().nodes, newNode],
    });
  },

  deleteNode: (nodeId) => {
    get().saveToHistory();
    set({
      nodes: get().nodes.filter((n) => n.id !== nodeId),
      edges: get().edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
      selectedNodeId: get().selectedNodeId === nodeId ? null : get().selectedNodeId,
    });
  },

  duplicateNode: (nodeId) => {
    const node = get().nodes.find((n) => n.id === nodeId);
    if (!node) return;
    
    get().saveToHistory();
    const newNode: DiagramNode = {
      ...node,
      id: uuidv4(),
      position: {
        x: node.position.x + 50,
        y: node.position.y + 50,
      },
      data: { ...node.data },
    };
    set({
      nodes: [...get().nodes, newNode],
    });
  },

  updateNodeData: (nodeId, data) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } }
          : node
      ),
    });
  },

  updateNodeLabel: (nodeId, label) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, label } }
          : node
      ),
    });
  },

  deleteEdge: (edgeId) => {
    get().saveToHistory();
    set({
      edges: get().edges.filter((e) => e.id !== edgeId),
      selectedEdgeId: get().selectedEdgeId === edgeId ? null : get().selectedEdgeId,
    });
  },

  updateEdgeStyle: (edgeId, style) => {
    set({
      edges: get().edges.map((edge) =>
        edge.id === edgeId
          ? { ...edge, type: style === 'default' ? undefined : style }
          : edge
      ),
    });
  },

  setSelectedNode: (nodeId) => {
    set({ selectedNodeId: nodeId, selectedEdgeId: null });
  },

  setSelectedEdge: (edgeId) => {
    set({ selectedEdgeId: edgeId, selectedNodeId: null });
  },

  deleteSelected: () => {
    const { selectedNodeId, selectedEdgeId } = get();
    if (selectedNodeId) {
      get().deleteNode(selectedNodeId);
    } else if (selectedEdgeId) {
      get().deleteEdge(selectedEdgeId);
    }
  },

  // History management
  saveToHistory: () => {
    const { nodes, edges, past } = get();
    set({
      past: [...past, { nodes: [...nodes], edges: [...edges] }].slice(-50), // Keep last 50 states
      future: [],
    });
  },

  undo: () => {
    const { past, nodes, edges } = get();
    if (past.length === 0) return;

    const previous = past[past.length - 1];
    const newPast = past.slice(0, -1);

    set({
      past: newPast,
      nodes: previous.nodes,
      edges: previous.edges,
      future: [{ nodes, edges }, ...get().future],
    });
  },

  redo: () => {
    const { future, nodes, edges } = get();
    if (future.length === 0) return;

    const next = future[0];
    const newFuture = future.slice(1);

    set({
      past: [...get().past, { nodes, edges }],
      nodes: next.nodes,
      edges: next.edges,
      future: newFuture,
    });
  },

  // Save/Load
  saveDiagram: () => {
    const { nodes, edges } = get();
    return JSON.stringify({ nodes, edges }, null, 2);
  },

  loadDiagram: (json) => {
    try {
      const data = JSON.parse(json) as DiagramState;
      get().saveToHistory();
      set({
        nodes: data.nodes || [],
        edges: data.edges || [],
      });
    } catch (e) {
      console.error('Failed to load diagram:', e);
    }
  },

  autoSave: () => {
    const { nodes, edges } = get();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ nodes, edges }));
  },

  loadFromStorage: () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data = JSON.parse(saved) as DiagramState;
        set({
          nodes: data.nodes || [],
          edges: data.edges || [],
        });
      } catch (e) {
        console.error('Failed to load from storage:', e);
      }
    }
  },

  clearDiagram: () => {
    get().saveToHistory();
    set({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      selectedEdgeId: null,
    });
  },
}));
