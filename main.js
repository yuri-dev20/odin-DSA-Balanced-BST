const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null || node === undefined) {
        return;
    }

    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class Tree {
    constructor(array) {
        this.root = this.buildTree(array);
    }

    buildTree(array) {
        const tmpArray = [...new Set(array)];
        const sortedArray = tmpArray.sort((a, b) => a - b);

        const build = (arr) => {
            if (arr.length === 0) return null;

            const mid = Math.floor(arr.length / 2);
            const node = new Node(arr[mid]);

            node.left = build(arr.slice(0, mid));
            node.right = build(arr.slice(mid + 1));

            return node;
        };

        return build(sortedArray);
    }

    includes(value) {
        let curr = this.root;

        while(curr) {
            if (value === curr.data) {
                return true;
            }

            if (value < curr.data) {
                curr = curr.left;

            } else {
                curr = curr.right;
            }
        }

        return false;
    }

    insert(value) {
        if (!this.root) {
            this.root = new Node(value);
            return;
        }

        let curr = this.root;

        while(true) {
            if (value === curr.data) {
                return;
            }

            if (value < curr.data) {
                if (!curr.left) {
                    curr.left = new Node(value);
                    return;
                }
                
                curr = curr.left;

            } else {
                if (!curr.right) {
                    curr.right = new Node(value);
                    return;
                }

                curr = curr.right;
            }
        }
    }

    deleteItem(value) {
        const deleteRecursively = (node, value) => {
            if (!node) return null;

            if (value < node.data) {
                node.left = deleteRecursively(node.left, value);
                return node;
            }

            if (value > node.data) {
                node.right = deleteRecursively(node.right, value);
                return node;
            }

            if (!node.left && !node.right) {
                return null;
            }

            if (!node.left) return node.right;
            if (!node.right) return node.left;

            let successorParent = node;
            let successor = node.right;

            while (successor.left) {
                successorParent = successor;
                successor = successor.left;
            }

            node.data = successor.data;

            if (successorParent.left === successor) {
                successorParent.left = successor.right;
            } else {
                successorParent.right = successor.right;
            }

            return node;
        };

        this.root = deleteRecursively(this.root, value);
    }
}

const tree = new Tree([7, 4, 23, 8, 9]);
prettyPrint(tree.root);
tree.insert(6);
prettyPrint(tree.root);
tree.deleteItem(6)
prettyPrint(tree.root);