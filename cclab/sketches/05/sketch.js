let move = 0;     
let speed = 0.5;  
 
function setup() {
  createCanvas(600, 600).parent('sketch');
}
 
function draw() {
  background(20, 10, 40);
  noFill();
  strokeWeight(4);
 
  // outer loop
  for (let set = 0; set < 2; set++) {
    let x;
    if (set == 0) {
      x = 300 - move;          // pink rings move left
      stroke(255, 60, 170);
    } else {
      x = 300 + move;          // mint rings move right
      stroke(90, 220, 200);
    }  
	// nested loop
    for (let i = 1; i < 45; i++) {
      circle(x, 300, i * 20);
    }
  }
 
  
  move = move + speed;
  if (move > 60 || move < 0) {
    speed = -speed;
  }
}