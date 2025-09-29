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
      tile.addEventListener('dragstart', dragStart);
      tile.addEventListener('dragover', dragOver);
      tile.addEventListener('dragenter', dragEnter);
      tile.addEventListener('dragleave', dragLeave);
      tile.addEventListener('drop', dragDrop);
      tile.addEventListener('dragend', dragEnd);

      document.getElementById('board').append(tile);
    }
  }
};

function dragStart() {}

function dragOver() {}

function dragEnter() {}

function dragLeave() {}

function dragDrop() {}

function dragEnd() {}
