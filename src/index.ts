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

    if (isRoot) {
        if (node.ornament !== "star") return false;
    } else {
        if (node.left || node.right) {
            if (node.color !== "red") return false;
        } else {
            if (node.color !== "blue") return false;
        }
    }

    if (node.left && !isValidNode(node.left, false)) return false;
    if (node.right && !isValidNode(node.right, false)) return false;

    return true;
}
