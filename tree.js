class Tree {
    constructor(root) {
        this.root = root;
    };

    buildTree(array) {

        for(let i = 0; i < array.length; i++) {
            for (let z = 0; z < array.length; z++) { //Sort the array

                if (array[z] > array[i]) {
                    let temp = array[z];
                    array[z] = array[i]
                    array[i] = temp;
                } 

            }
        }
  
        for (let i = 0; i < array.length; i++) { //removes duplicates
            if (array[i] === array[i+1]) {
                array.splice(i, 1)
            }
        }

        const mid = (0 + array.length-1)/2;

        console.log(array[mid]);





        //return the root node(middle node)
    };
}

const myTree = new Tree();

myTree.buildTree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);