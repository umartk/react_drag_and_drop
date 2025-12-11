export { RectangleNode } from './RectangleNode';
export { CircleNode } from './CircleNode';
export { DiamondNode } from './DiamondNode';
export { TextNode } from './TextNode';

import { RectangleNode } from './RectangleNode';
import { CircleNode } from './CircleNode';
import { DiamondNode } from './DiamondNode';
import { TextNode } from './TextNode';

// Node types map for React Flow
export const nodeTypes = {
  rectangle: RectangleNode,
  circle: CircleNode,
  diamond: DiamondNode,
  text: TextNode,
};
