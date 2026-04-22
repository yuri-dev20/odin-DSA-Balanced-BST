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

    levelOrderForEach(callback) {
        if (!callback) {
            throw new Error("Callback is required");
        }

        const queue = [];

        if (this.root) {
            queue.push(this.root);
        }

        while (queue.length > 0) {
            const current = queue.shift();

            callback(current.data);

            if (current.left) {
                queue.push(current.left);
            }

            if (current.right) {
                queue.push(current.right);
            }
        }
    }
    
    inOrderForEach(callback) {
        if (!callback) {
            throw new Error("Callback is required");
        }

        const traverse = (node) => {
            if (!node) return;

            traverse(node.left);
            callback(node.data);
            traverse(node.right);
        };

        traverse(this.root);
    }

    preOrderForEach(callback) {
        if (!callback) {
            throw new Error("Callback is required");
        }

        const traverse = (node) => {
            if (!node) return;

            callback(node.data);
            traverse(node.left);
            traverse(node.right);
        };

        traverse(this.root);
    }

    postOrderForEach(callback) {
        if (!callback) {
            throw new Error("Callback is required");
        }

        const traverse = (node) => {
            if (!node) return;

            traverse(node.left);
            traverse(node.right);
            callback(node.data);
        };

        traverse(this.root);
    }

    height(value) {
        let current = this.root;

        while (current) {
            if (value === current.data) {
                break;
            }

            if (value < current.data) {
                current = current.left;
            } else {
                current = current.right;
            }
        }

        if (!current) return undefined;

        const getHeight = (node) => {
            if (!node) return -1;

            const leftHeight = getHeight(node.left);
            const rightHeight = getHeight(node.right);

            return 1 + Math.max(leftHeight, rightHeight);
        };

        return getHeight(current);
    }

    depth(value) {
        let current = this.root;
        let depth = 0;

        while (current) {
            if (value === current.data) {
                return depth;
            }

            if (value < current.data) {
                current = current.left;
            } else {
                current = current.right;
            }

            depth++;
        }

        return undefined;
    }

    isBalanced() {
        const check = (node) => {
            if (!node) return true;

            const leftHeight = this.height(node.left?.data);
            const rightHeight = this.height(node.right?.data);

            if (Math.abs(leftHeight - rightHeight) > 1) {
                return false;
            }

            return check(node.left) && check(node.right);
        };

        return check(this.root);
    }

    rebalance() {
        const values = [];

        const traverse = (node) => {
            if (!node) return;

            traverse(node.left);
            values.push(node.data);
            traverse(node.right);
        };

        traverse(this.root);

        this.root = this.buildTree(values);
    }
}

const initialArr = [10, 5, 15, 2, 7, 12, 20, 1, 3, 6, 8];
const tree = new Tree(initialArr);

console.log("Initial tree:");
prettyPrint(tree.root);

console.log("Is balanced?", tree.isBalanced());

console.log("Level order:");
tree.levelOrderForEach(console.log);

console.log("Pre order:");
tree.preOrderForEach(console.log);

console.log("Post order:");
tree.postOrderForEach(console.log);

console.log("In order:");
tree.inOrderForEach(console.log);

// Unbalancing
tree.insert(150);
tree.insert(200);
tree.insert(300);
tree.insert(400);
tree.insert(500);

console.log("After unbalancing:");
prettyPrint(tree.root);

console.log("Is balanced after inserts?", tree.isBalanced());

tree.rebalance();

console.log("After rebalance:");
prettyPrint(tree.root);

console.log("Is balanced after rebalance?", tree.isBalanced());

console.log("Level order:");
tree.levelOrderForEach(console.log);

console.log("Pre order:");
tree.preOrderForEach(console.log);

console.log("Post order:");
tree.postOrderForEach(console.log);

console.log("In order:");
tree.inOrderForEach(console.log);