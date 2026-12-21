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

        if(root.data === value) {
            return true
        } else if(root.left !== null || root.right !== null) {
            found = (this.includes(value, root.left)) || (this.includes(value, root.right));
        }

        return found;
    }

}

const myTree = new Tree([2, 3, 7, 4, 5, 6, 1]);

console.log(myTree.includes(8));