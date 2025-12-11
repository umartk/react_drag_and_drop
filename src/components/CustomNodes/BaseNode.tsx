import { useState, useCallback, useRef, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { CustomNodeData } from '../../types';
import { useDiagramStore } from '../../state/diagramStore';

interface BaseNodeProps extends NodeProps<CustomNodeData> {
  className?: string;
  children?: React.ReactNode;
}

export const BaseNode = ({ id, data, selected, className = '' }: BaseNodeProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [labelValue, setLabelValue] = useState(data.label);
  const inputRef = useRef<HTMLInputElement>(null);
  const updateNodeLabel = useDiagramStore((state) => state.updateNodeLabel);
  const setSelectedNode = useDiagramStore((state) => state.setSelectedNode);

  useEffect(() => {
    setLabelValue(data.label);
  }, [data.label]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleDoubleClick = useCallback(() => {
    setIsEditing(true);
  }, []);

  const handleBlur = useCallback(() => {
    setIsEditing(false);
    updateNodeLabel(id, labelValue);
  }, [id, labelValue, updateNodeLabel]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        setIsEditing(false);
        updateNodeLabel(id, labelValue);
      }
      if (e.key === 'Escape') {
        setIsEditing(false);
        setLabelValue(data.label);
      }
    },
    [id, labelValue, data.label, updateNodeLabel]
  );

  const handleClick = useCallback(() => {
    setSelectedNode(id);
  }, [id, setSelectedNode]);

  const nodeStyle = {
    backgroundColor: data.backgroundColor,
    borderColor: data.borderColor,
    width: data.width,
    height: data.height,
  };

  return (
    <div
      className={`custom-node ${className} ${selected ? 'selected' : ''}`}
      style={nodeStyle}
      onDoubleClick={handleDoubleClick}
      onClick={handleClick}
    >
      <Handle type="target" position={Position.Top} />
      <Handle type="target" position={Position.Left} />
      
      {isEditing ? (
        <input
          ref={inputRef}
          value={labelValue}
          onChange={(e) => setLabelValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="nodrag"
        />
      ) : (
        <span>{data.label}</span>
      )}
      
      <Handle type="source" position={Position.Bottom} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
};
