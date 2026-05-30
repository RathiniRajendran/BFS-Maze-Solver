/* =========================
   ELEMENTS
========================= */

const mazeContainer =
document.getElementById("bfsMaze");

const nodesText =
document.getElementById("bfsNodes");

const pathText =
document.getElementById("bfsPath");

const timeText =
document.getElementById("bfsTime");

const statusText =
document.getElementById("bfsStatus");

/* =========================
   SETTINGS
========================= */

let size = 21;

let speed = 50;

let maze = [];

const start = [1,1];

/* =========================
   CREATE MAZE
========================= */

function createMaze(){

    maze = [];

    for(let r = 0; r < size; r++){

        maze[r] = [];

        for(let c = 0; c < size; c++){

            if(
                r === 0 ||
                c === 0 ||
                r === size - 1 ||
                c === size - 1
            ){

                maze[r][c] = 1;

            }else{

                maze[r][c] =
                Math.random() < 0.28
                ? 1
                : 0;

            }

        }

    }

    maze[start[0]][start[1]] = 0;

    maze[size - 2][size - 2] = 0;

}

/* =========================
   DRAW MAZE
========================= */

function drawMaze(){

    mazeContainer.innerHTML = "";

    mazeContainer.style.gridTemplateColumns =
    `repeat(${size},24px)`;

    for(let r = 0; r < size; r++){

        for(let c = 0; c < size; c++){

            const cell =
            document.createElement("div");

            cell.classList.add("cell");

            if(maze[r][c] === 1){

                cell.classList.add("wall");

            }else{

                cell.classList.add("path");

            }

            if(
                r === start[0] &&
                c === start[1]
            ){

                cell.classList.add("start");

            }

            if(
                r === size - 2 &&
                c === size - 2
            ){

                cell.classList.add("end");

            }

            cell.dataset.row = r;

            cell.dataset.col = c;

            mazeContainer.appendChild(cell);

        }

    }

}

/* =========================
   GET CELL
========================= */

function getCell(r,c){

    return mazeContainer.querySelector(
        `.cell[data-row="${r}"][data-col="${c}"]`
    );

}

/* =========================
   SPEED CONTROL
========================= */

function setSpeed(value){

    speed = value;

}

/* =========================
   MAZE SIZE
========================= */

function setMazeSize(value){

    size = value;

    createMaze();

    drawMaze();

    resetStats();

}

/* =========================
   RESET STATS
========================= */

function resetStats(){

    nodesText.textContent = "0";

    pathText.textContent = "0";

    timeText.textContent = "0 ms";

    statusText.textContent = "Ready";

}

/* =========================
   DELAY
========================= */

function sleep(ms){

    return new Promise(
        resolve => setTimeout(resolve,ms)
    );

}

/* =========================
   BFS SOLVER
========================= */

async function solveBFS(){

    drawMaze();

    statusText.textContent =
    "Searching";

    const visited = [];

    const parent = [];

    for(let r = 0; r < size; r++){

        visited[r] = [];

        parent[r] = [];

        for(let c = 0; c < size; c++){

            visited[r][c] = false;

            parent[r][c] = null;

        }

    }

    const queue = [];

    queue.push(start);

    visited[start[0]][start[1]] = true;

    let explored = 0;

    const startTime =
    performance.now();

    while(queue.length > 0){

        const [r,c] =
        queue.shift();

        explored++;

        if(
            !(r === start[0] && c === start[1]) &&
            !(r === size - 2 && c === size - 2)
        ){

            const cell =
            getCell(r,c);

            cell.classList.add(
                "bfs-visited"
            );

            await sleep(speed);

        }

        if(
            r === size - 2 &&
            c === size - 2
        ){

            break;

        }

        const directions = [

            [0,1],
            [1,0],
            [0,-1],
            [-1,0]

        ];

        for(const [dr,dc] of directions){

            const nr = r + dr;

            const nc = c + dc;

            if(
                nr >= 0 &&
                nc >= 0 &&
                nr < size &&
                nc < size &&
                !visited[nr][nc] &&
                maze[nr][nc] === 0
            ){

                visited[nr][nc] = true;

                parent[nr][nc] = [r,c];

                queue.push([nr,nc]);

            }

        }

    }

    /* FINAL PATH */

    let path = [];

    let current =
    [size - 2,size - 2];

    while(current){

        path.push(current);

        current =
        parent[current[0]][current[1]];

    }

    path.reverse();

    for(const [r,c] of path){

        if(
            !(r === start[0] && c === start[1]) &&
            !(r === size - 2 && c === size - 2)
        ){

            const cell =
            getCell(r,c);

            cell.classList.remove(
                "bfs-visited"
            );

            cell.classList.add(
                "solution"
            );

            await sleep(20);

        }

    }

    const endTime =
    performance.now();

    nodesText.textContent =
    explored;

    pathText.textContent =
    path.length;

    timeText.textContent =
    `${Math.floor(endTime - startTime)} ms`;

    statusText.textContent =
    "Path Found";

}

/* =========================
   BUTTON EVENTS
========================= */

document
.getElementById("generateBtn")
.addEventListener(
    "click",
    ()=>{

        createMaze();

        drawMaze();

        resetStats();

    }
);

document
.getElementById("resetBtn")
.addEventListener(
    "click",
    ()=>{

        createMaze();

        drawMaze();

        resetStats();

    }
);

document
.getElementById("solveBFSBtn")
.addEventListener(
    "click",
    solveBFS
);

/* =========================
   INITIALIZE
========================= */

createMaze();

drawMaze();

resetStats();