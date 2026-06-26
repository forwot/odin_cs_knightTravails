class Node{
    constructor(pos){
        this.pos = pos;
        this.parent = null;
    }
}

const knightMoves = (pos) => {
    const knightShifts = [
        [ 2,  1], [ 2, -1],  // Move 2 squares right, 1 up/down
        [-2,  1], [-2, -1],  // Move 2 squares left, 1 up/down
        [ 1,  2], [ 1, -2],  // Move 1 square right, 2 up/down
        [-1,  2], [-1, -2]   // Move 1 square left, 2 up/down
      ];

    let possibleMoves = [];
    for(let i=0; i<knightShifts.length; i++){
        let shift = knightShifts[i];

        let newX = pos[0] + shift[0];
        let newY = pos[1] + shift[1];

        if (newX >= 0 && newX <= 7 && newY >= 0 && newY <= 7) {
            possibleMoves.push([newX, newY]);
        }
    }
    return possibleMoves
}

const MovesBFS = (pos, goal) => {
    let currentNode = new Node(pos); 

    let queue = [];
    queue.push(currentNode);

    while(queue.length > 0){
        let curr = queue.shift();

        if (curr.pos[0] === goal[0] && curr.pos[1] === goal[1]) {
           let path = FindPath(curr);
           let formattedPath = path.map(pos => `  [${pos}]`).join('\n');

           return `You made it in ${path.length - 1} moves!  Here's your path:\n${formattedPath}`
        }

        let nextMoves = knightMoves(curr.pos);
        for (let move of nextMoves) {
            let nextNode = {
                pos: move,         
                parent: curr     
            };
            queue.push(nextNode)
        }
    }
}

const FindPath = (node, path = []) => {
    if(node === null) return path

    FindPath(node.parent, path);
    path.push(node.pos);
    return path
}

console.log(MovesBFS([3,3],[4,3]))