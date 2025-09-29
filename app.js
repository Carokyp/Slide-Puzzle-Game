let row = 3;
let column = 3;

let correntTile;
let otherTile; //blank tile

let turns = 0;

//let imgOrder = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

let imgOrder = ['4', '2', '8', '5', '1', '6', '7', '9', '3'];

window.onload = function () {
  for (let r = 0; r < row; r++) {
    for (let c = 0; c < column; c++) {
      //create <img> element with and id of "0-0" "0-1" etc
      //giving us the location of the current tile within the puzzle board
      let tile = document.createElement('img');
      tile.id = r.toString() + '-' + c.toString();
      tile.src = 'images/' + imgOrder.shift() + '.jpg';

      // Drag and drop functionality
      tile.addEventListener('dragstart', dragStart); //click and hold tile
      tile.addEventListener('dragover', dragOver); //hover over other tile
      tile.addEventListener('dragenter', dragEnter); //hover enter other tile
      tile.addEventListener('dragleave', dragLeave); //hover away from other tile
      tile.addEventListener('drop', dragDrop); //release mouse over other tile
      tile.addEventListener('dragend', dragEnd); //after drag and drop is completed

      document.getElementById('board').append(tile);
    }
  }
};

function dragStart() {
  currentTile = this;
}

function dragOver(e) {
  e.preventDefault();
}

function dragEnter(e) {
  e.preventDefault();
}

function dragLeave() {}

function dragDrop() {
  otherTile = this; //the tile we are hovering over and dropping on
}

function dragEnd() {
  if (!otherTile.src.includes('3.jpg')) {
    return;
  }

  let currentPos = currentTile.id.split('-'); // ex "0-0" -> ["0","0"]
  let r = parseInt(currentPos[0]);
  let c = parseInt(currentPos[1]);

  let otherPos = otherTile.id.split('-'); // ex "0-0" -> ["0","0"]
  let r2 = parseInt(otherPos[0]);
  let c2 = parseInt(otherPos[1]);

  //if the other tile is above, below, left or right of the current tile the swap can happen
  let moveLeft = r == r2 && c2 == c - 1;
  let moveRight = r == r2 && c2 == c + 1;

  let moveUp = c == c2 && r2 == r - 1;
  let moveDown = c == c2 && r2 == r + 1;

  let isAdjacent = moveLeft || moveRight || moveUp || moveDown;

  if (isAdjacent) {
    let currentImg = currentTile.src;
    let otherImg = otherTile.src;

    currentTile.src = otherImg;
    otherTile.src = currentImg;

    turns += 1;
    document.getElementById('turns').innerText = turns;
  }
}
