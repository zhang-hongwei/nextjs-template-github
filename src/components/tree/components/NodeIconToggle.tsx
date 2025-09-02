import React from "react";
import { ChevronUp, ChevronDown, File } from "lucide-react";

interface NodeIconToggleProps {
    isLeaf: boolean;
    isOpen?: boolean;
    onToggle?: (e: any) => void;
}

const NodeIconToggle: React.FC<NodeIconToggleProps> = ({ isLeaf, isOpen, onToggle }) => {
    if (isLeaf) return <File size={12} />;
    if (isOpen) {
        return <ChevronUp size={12} onClick={onToggle} />;
    }
    return <ChevronDown size={12} onClick={onToggle} />;
};

export default NodeIconToggle;
