import { BinaryTree, isValidTree } from "../index";

describe("isValidTree", () => {
    it("should return `false` for an empty tree", () => {
        const tree: BinaryTree = {};
        const expected = false;
        const actual = isValidTree(tree);

        expect(actual).toBe(expected);
    });

    it("should return `false` for a tree with a root node missing an ornament property", () => {
        const tree: BinaryTree = { color: "gold" };
        const expected = false;
        const actual = isValidTree(tree);

        expect(actual).toBe(expected);
    });

    it("should return `false` for a tree with a root node missing a color property", () => {
        const tree: BinaryTree = { ornament: "star" };
        const expected = false;
        const actual = isValidTree(tree);

        expect(actual).toBe(expected);
    });

    it("should return `false` for a tree with a root node that isn't a star", () => {
        const tree: BinaryTree = { ornament: "bauble", color: "gold" };
        const expected = false;
        const actual = isValidTree(tree);

        expect(actual).toBe(expected);
    });

    it("should return `true` for a valid tree with a star ornament as the root node", () => {
        const tree: BinaryTree = { ornament: "star", color: "gold" };
        const expected = true;
        const actual = isValidTree(tree);

        expect(actual).toBe(expected);
    });

    it("should return `false` for a tree with a non-root node containing zero children that isn't blue", () => {
        const tree: BinaryTree = {
            ornament: "star",
            color: "gold",
            left: {
                ornament: "bauble",
                color: "red"
            }
        };

        const expected = false;
        const actual = isValidTree(tree);

        expect(actual).toBe(expected);
    });

    it("should return `true` for a valid tree with a non-root node containing zero children that is blue", () => {
        const tree: BinaryTree = {
            ornament: "star",
            color: "gold",
            left: {
                ornament: "bauble",
                color: "blue"
            }
        };

        const expected = true;
        const actual = isValidTree(tree);

        expect(actual).toBe(expected);
    });

    it("should return `false` for a tree with a non-root node containing one or more children that isn't red", () => {
        const tree: BinaryTree = {
            ornament: "star",
            color: "gold",
            left: {
                ornament: "bauble",
                color: "blue",
                left: {
                    ornament: "tinsel",
                    color: "silver"
                }
            }
        };

        const expected = false;
        const actual = isValidTree(tree);

        expect(actual).toBe(expected);
    });

    it("should return `true` for a valid tree with a non-root node containing one or more children that is red", () => {
        const tree: BinaryTree = {
            ornament: "star",
            color: "gold",
            left: {
                ornament: "bauble",
                color: "red",
                left: {
                    ornament: "tinsel",
                    color: "blue"
                }
            }
        };

        const expected = true;
        const actual = isValidTree(tree);

        expect(actual).toBe(expected);
    });
});
