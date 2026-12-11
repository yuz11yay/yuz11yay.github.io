let days = ["Thu 10/15", "Fri 10/16", "Sat 10/17", "Sun 10/18", "Mon 10/19", "Tue 10/20", "Wed 10/21"];

let styles = ["dream / chill", "pop", "hip hop", "CN / JP / KR", "indie", "mixed"];
let colors = [
  [185, 165, 245], // purple: dream / chill
  [245, 130, 170], // pink: pop
  [240, 155, 60],  // orange: hip hop
  [225, 70, 70],   // red: Chinese / Japanese / Korean
  [80, 195, 180],  // green: indie / electronic
  [120, 115, 125]  // grey: mixed
];

let data = [
  [[0, 10, 3, 7, 1, 2], [4, 0, 5, 0, 3, 11], [0, 3, 0, 3, 15, 2]],   // Thu
  [[7, 2, 12, 3, 0, 2], [0, 19, 0, 0, 6, 0], [0, 14, 4, 0, 0, 7]],   // Fri
  [[0, 0, 1, 0, 0, 0],  [0, 0, 1, 0, 0, 0],  [0, 0, 0, 0, 1, 0]],    // Sat
  [[0, 12, 1, 7, 0, 0], [2, 3, 0, 5, 1, 9],  [12, 0, 0, 0, 0, 7]],   // Sun
  [[0, 0, 9, 12, 0, 0], [5, 7, 2, 1, 1, 5],  [0, 0, 0, 0, 0, 20]],   // Mon
  [[7, 5, 4, 7, 1, 3],  [2, 0, 8, 10, 0, 6], [3, 18, 0, 5, 0, 0]],   // Tue
  [[0, 4, 0, 0, 1, 13], [0, 6, 0, 6, 0, 5],  [0, 3, 0, 4, 0, 10]]    // Wed
];

function setup() {
  createCanvas(600, 600).parent('sketch');
  background(28, 24, 30);
  noStroke();

  fill(230);
  textSize(18);
  text("My week in music", 20, 32);

  fill(180);
  textSize(12);
  text("morning", 110, 65);
  text("afternoon", 275, 65);
  text("evening", 440, 65);

  for (let d = 0; d < days.length; d++) {
    let y = 80 + d * 68;

    fill(220);
    textSize(12);
    text(days[d], 20, y + 9);

    for (let t = 0; t < 3; t++) {
      let x = 110 + t * 165;
      drawSongs(x, y, data[d][t]);
    }
  }

  drawLegend();
}

function drawSongs(x, y, counts) {
  let col = 0;
  let row = 0;
  for (let s = 0; s < 6; s++) {
    fill(colors[s]);
    for (let n = 0; n < counts[s]; n++) {
      rect(x + col * 10, y + row * 10, 8, 8);

      col = col + 1;     
      if (col == 15) {  
        col = 0;         
        row = row + 1;   
      }
    }
  }
}

function drawLegend() {
  textSize(11);
  let x = 20;
  for (let s = 0; s < styles.length; s++) {
    fill(colors[s]);
    rect(x, 562, 10, 10);
    fill(200);
    text(styles[s], x + 15, 571);
    x = x + textWidth(styles[s]) + 30;
  }
}