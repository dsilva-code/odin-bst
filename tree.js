import { Node } from "./node.js";
class Tree {
    constructor(array = []) {
        const sortedArray = this.sortArray(array);
        this.root = this.buildTree(sortedArray, 0, (array.length-1));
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
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

const myTree = new Tree([1, 2, 3, 7, 8, 9, 12, 14, 20]);

myTree.insert(4);

prettyPrint(myTree.root);