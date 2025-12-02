export interface BinaryTree {
    ornament?: string;
    color?: string;
    left?: BinaryTree;
    right?: BinaryTree;
}

export const isValidTree = (tree: BinaryTree) => isValidNode(tree, true);

function isValidNode(node: BinaryTree, isRoot: boolean) {
    if (!node || Object.keys(node).length === 0) return false;
    if (!node.color) return false;
    if (!node.ornament) return false;
    if (isRoot && node.ornament !== "star") return false;

    return true;
}
