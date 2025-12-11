import { NodeProps } from '@xyflow/react';
import { CustomNodeData } from '../../types';
import { BaseNode } from './BaseNode';

export const CircleNode = (props: NodeProps<CustomNodeData>) => {
  return <BaseNode {...props} className="circle-node" />;
};
