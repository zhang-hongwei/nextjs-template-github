import React from "react";

interface NodeButtonProps {
    icon: React.ComponentType<any>;
    onClick: (e: any) => void;
    title: string;
}

const NodeButton: React.FC<NodeButtonProps> = ({ icon: Icon, onClick, title }) => (
    <button
        className="node-btn"
        style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
        onClick={onClick}
        title={title}
        aria-label={title}
    >
        <Icon size={12} />
    </button>
);

export default NodeButton;
