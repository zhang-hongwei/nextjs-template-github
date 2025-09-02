
import { Tree } from "react-arborist";
import Node from "./components/node"
import "./index.scss"

export default function App({ data, onMove, onCreate, onDelete, onRename, onSelected }: any) {

    return (
        <div className="example">
            <Tree
                data={data}
                width={260}
                height={1000}
                rowHeight={32}
                indent={12}
                onSelect={(nodes) => {
                    console.log('log===nodes>>>', nodes)
                    onSelected && onSelected(nodes)
                }}
                onCreate={onCreate}
                onDelete={onDelete}
                onRename={onRename}
                onMove={onMove}
                disableDrag={(node: any) => {
                    // 如果节点正在编辑，禁用拖拽
                    return node.isEditing;
                }}
            >
                {Node}
            </Tree>
        </div>
    );
}
