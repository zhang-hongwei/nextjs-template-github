import { Plus, Trash2, FilePenLine } from "lucide-react";

const getNodeButtonConfig = (node: any) => [
    {
        icon: Plus,
        onClick: (e: any) => {
            e.stopPropagation();
            node.tree.create({
                parentId: node.id,
                index: node.children?.length || 0,
                type: 'leaf'
            });
        },
        title: "添加子节点"
    },
    {
        icon: Trash2,
        onClick: (e: any) => {
            e.stopPropagation();
            node.tree.delete([node.id]);
        },
        title: "删除节点"
    },
    {
        icon: FilePenLine,
        onClick: (e: any) => {
            e.stopPropagation();
            node.edit();
        },
        title: "编辑节点"
    }
];

export default getNodeButtonConfig;
