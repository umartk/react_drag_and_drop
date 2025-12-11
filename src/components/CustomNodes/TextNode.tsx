import { NodeProps } from '@xyflow/react';
import { CustomNodeData } from '../../types';
import { BaseNode } from './BaseNode';

export const TextNode = (props: NodeProps<CustomNodeData>) => {
  return <BaseNode {...props} className="text-node" />;
};
