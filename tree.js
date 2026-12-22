import { Node } from "./node.js";
class Tree {
    constructor(array = []) {
        const sortedArray = this.sortArray(array);
        this.root = this.buildTree(sortedArray, 0, (sortedArray.length-1));
    };

    sortArray(array) { //Sort the array and removes duplicates
        for(let i = 0; i < array.length; i++) {
            for (let z = 0; z < array.length; z++) {

                if (array[z] > array[i]) {
                    let temp = array[z];
                    array[z] = array[i]
                    array[i] = temp;
                } 

            }
        }
  
        for (let i = 0; i < array.length; i++) { 
            if (array[i] === array[i+1]) {
                array.splice(i, 1)
            }
        }

        return array;
    }

    buildTree(array, start, end) {
        
        if(start>end) {
            return null;
        }

        const midIndex = Math.floor((start + end)/2);
        const midValue = array[midIndex];
        const rootNode = new Node(midValue, this.buildTree(array, start, midIndex-1), this.buildTree(array, midIndex+1, end)); //Recursively builds the left and right branches

        return rootNode; //return the root node(middle node)
    };
    
    includes(value, root = this.root) {
        let found = false;

        if(root === null) {
            return found;
        }

        if(root.data === value) {
            return true
        } else if(root.left !== null || root.right !== null) {
            found = (this.includes(value, root.left)) || (this.includes(value, root.right));
        }

        return found;
    }

    insert(value, root = this.root) {
        
        if(root === null) {
            return new Node(value);
        }

        if(value === root.data) {
            return root;
        }

        if(value < root.data) {
            root.left = this.insert(value, root.left);
        } else {
            root.right = this.insert(value, root.right);
        } 

        return root;
    }

    deleteItem(value, root = this.root) {

        if (root === null) {
            return false;
        }

        if (root.data > value) {
            root.left = this.deleteItem(value, root.left)
        } else if (root.data < value) {
            root.right = this.deleteItem(value, root.right);
        } else {
            
            if(root.left === null) {
                return root.right;
            } 
            if(root.right === null) {
                return root.left;
            }

            console.log(root);
            let replacement = root.right;

            while(replacement.left !== null) {
                replacement = replacement.left;
            }

            root.data = replacement.data;
            root.right = this.deleteItem(replacement.data, root.right) //Delete the old Node
            return root;
        }
    }

    levelOrderForEach(callback, root = this.root) {
        if (callback === undefined) {
            throw new Error ("No callback function provided")
        }

        if (root === null) {
            return;
        }
        
        const myArray = [root];

        while (myArray.length > 0) {

            const curNode = myArray.shift();

            if(curNode) {

                callback(curNode.data);

                if(curNode.left !== null) {
                    myArray.push(curNode.left);
                }

                if(curNode.right !== null) {
                    myArray.push(curNode.right);
                }
            
            }

        }

    }

    preOrderForEach(callback, root = this.root) {

        if (callback === undefined) {
            throw new Error ("No callback function provided")
        }

        if(root === null) {
            return;
        }

        callback(root.data);

        if (root.left !== null) {
            this.preOrderForEach(callback, root.left);
        } 

        if (root.right !== null) {
            this.preOrderForEach(callback, root.right);
        }

    }

    inOrderForEach(callback, root = this.root) {

       if (callback === undefined) {
            throw new Error ("No callback function provided")
        }

        if(root === null) {
            return;
        }

        if (root.left !== null) {
            this.inOrderForEach(callback, root.left);
        } 

        callback(root.data);

        if (root.right !== null) {
            this.inOrderForEach(callback, root.right);
        }

    }

    postOrderForEach(callback, root = this.root) {

       if (callback === undefined) {
            throw new Error ("No callback function provided")
        }

        if (root.left !== null) {
            this.postOrderForEach(callback, root.left);
        } 

        if (root.right !== null) {
            this.postOrderForEach(callback, root.right);
        }

        callback(root.data);

    }

    height(value, root = this.root) {
        let height = { value: -1};

        this.heightRec(value, root, height);

        if(height.value === -1) {
            return undefined;
        }

        return height.value;
    }

    heightRec(value, root, height) {
        if(!root) {
            return -1;
        }

        
        let leftHeight = this.heightRec(value, root.left, height);
        let rightHeight = this.heightRec(value, root.right, height);

        let ans = Math.max(leftHeight, rightHeight) + 1;
        
        if(root.data === value) {
            height.value = ans;
        }

        return ans;
    }

    depth(value, root = this.root, depthValue = 0) {

        if(!root) {
            return undefined
        }

        if (root.data === value) {
            return depthValue;
        } 

        if (root.left !== null) {
            let possible = this.depth(value, root.left, depthValue+1);
            
            if(possible !== undefined) {
                return possible;
            }
        }

        if(root.right !== null) {
            let possible = this.depth(value, root.right, depthValue+1);

            if(possible !== undefined) {
                return possible;
            }
        }
    }

    isBalanced(root = this.root) {
        if(root === null) {
            return undefined;
        }

        let leftHeight;
        let rightHeight

        if(root.left !== null) {

            leftHeight = this.height(root.left.data, root.left);

            let isBalanced = this.isBalanced(root.left);

            if(isBalanced === false) {
                return isBalanced;
            }

        } else {
            leftHeight = 0;
        }

        if(root.right !== null) {

            rightHeight = this.height(root.right.data, root.right);

            let isBalanced = this.isBalanced(root.right);

            if(isBalanced === false) {
                return isBalanced;
            } 

        } else {
            rightHeight = 0;
        }

        let heightDifference = leftHeight - rightHeight;

        if(heightDifference < -1 || heightDifference > 1) {
            return false;
        } else {
            return true;
        }

    }

    rebalance() {
        const newTree = [];

        this.inOrderForEach((value) => newTree.push(value));
        
        const sortedArray = this.sortArray(newTree);
        
        this.root = this.buildTree(sortedArray, 0, (sortedArray.length-1));
    }
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

const myTree = new Tree([1, 2, 3, 8, 9, 12, 14, 20]);
