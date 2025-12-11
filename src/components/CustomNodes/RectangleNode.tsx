import { NodeProps } from '@xyflow/react';
import { CustomNodeData } from '../../types';
import { BaseNode } from './BaseNode';

export const RectangleNode = (props: NodeProps<CustomNodeData>) => {
  return <BaseNode {...props} className="rectangle-node" />;
};
