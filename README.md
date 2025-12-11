# React Diagram App

A Draw.io-like diagramming application built with React, React Flow, Zustand, and TailwindCSS.

## Features

- **Node Types**: Rectangle, Circle, Diamond, Text
- **Connections**: Drag from handles to connect nodes with smooth edges
- **Inline Editing**: Double-click nodes to edit labels
- **Color Customization**: Change background and border colors
- **Undo/Redo**: Full history support (Ctrl+Z / Ctrl+Y)
- **Save/Load**: Export and import diagrams as JSON
- **Auto-save**: Automatically saves to localStorage every 3 seconds
- **Context Menus**: Right-click on nodes, edges, or canvas
- **Zoom Controls**: Zoom in/out, fit view
- **MiniMap**: Navigate large diagrams easily

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Delete / Backspace | Delete selected node/edge |
| Ctrl + Z | Undo |
| Ctrl + Y | Redo |
| Double-click | Edit node label |
| Right-click | Context menu |

## Project Structure

```
src/
├── components/
│   ├── Canvas/        # React Flow canvas wrapper
│   ├── ContextMenu/   # Right-click context menus
│   ├── CustomNodes/   # Custom node components
│   ├── Sidebar/       # Left sidebar with tools
│   └── Toolbar/       # Top toolbar with actions
├── state/
│   └── diagramStore.ts  # Zustand store
├── styles/
│   └── index.css      # TailwindCSS + custom styles
├── types/
│   └── index.ts       # TypeScript types
├── utils/
│   ├── colors.ts      # Color palettes
│   └── download.ts    # File download utilities
├── App.tsx
└── main.tsx
```

## Tech Stack

- React 18
- React Flow (@xyflow/react)
- Zustand (state management)
- TailwindCSS (styling)
- TypeScript
- Vite (build tool)
