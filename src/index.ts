export interface BinaryTree {
    ornament?: string;
    color?: string;
    left?: BinaryTree;
    right?: BinaryTree;
}

export function isValidTree(tree: BinaryTree) {
    if (!tree || Object.keys(tree).length === 0) return false;
    if (!tree.color) return false;
    if (!tree.ornament) return false;
}
