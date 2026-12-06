let rows = 10;
let cols = 10;
let gridEle = document.getElementById('grid');

for (let row = 1; row <= rows; row++) {
  console.log('row ', row)
  let rowEle = document.createElement('div');
  rowEle.classList.add('row');
  rowEle.setAttribute('id', `r${row}`);
  for (let col = 1; col <= cols; col++) {
    let colEle = document.createElement('div')
    colEle.classList.add('col');
    colEle.setAttribute('id', `r1c1`);
    colEle.setAttribute('id', `r${row}c${col}`);
    colEle.setAttribute('id','r'+row+'c'+col)

    rowEle.append(colEle)
  }
  gridEle.append(rowEle)
}