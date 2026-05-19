function patter1(a) {
  // This loop is for Row
  for (let i = 0; i < a; i++) {
    let row = "";
    // This loop is for Colom
    for (let j = 0; j < a; j++) {
      row = row + "*";
    }
    console.log(row);
  }
}

patter1(3);
