let row = 3;
let column = 3;

let correntTile;
let otherTile; //blank tile

let turns = 0;

let imgOrder = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

window.onload = function () {
  for (let r = 0; r < row; r++) {
    for (let c = 0; c < column; c++) {
      let tile = document.createElement('img');
      tile.id = r.toString() + '-' + c.toString();
    }
  }
};
