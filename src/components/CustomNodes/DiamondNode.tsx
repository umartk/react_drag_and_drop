import { useState, useCallback, useRef, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { CustomNodeData } from '../../types';
import { useDiagramStore } from '../../state/diagramStore';

export const DiamondNode = ({ id, data, selected }: NodeProps<CustomNodeData>) => {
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

  return (
    <div
      className={`custom-node diamond-node ${selected ? 'selected' : ''}`}
      style={{
        backgroundColor: data.backgroundColor,
        borderColor: data.borderColor,
      }}
      onDoubleClick={handleDoubleClick}
      onClick={handleClick}
    >
      <Handle type="target" position={Position.Top} style={{ transform: 'rotate(-45deg)' }} />
      <Handle type="target" position={Position.Left} style={{ transform: 'rotate(-45deg)' }} />
      
      <div className="diamond-content">
        {isEditing ? (
          <input
            ref={inputRef}
            value={labelValue}
            onChange={(e) => setLabelValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="nodrag"
            style={{ width: '60px', fontSize: '10px' }}
          />
        ) : (
          <span style={{ fontSize: '10px' }}>{data.label}</span>
        )}
      </div>
      
      <Handle type="source" position={Position.Bottom} style={{ transform: 'rotate(-45deg)' }} />
      <Handle type="source" position={Position.Right} style={{ transform: 'rotate(-45deg)' }} />
    </div>
  );
};
