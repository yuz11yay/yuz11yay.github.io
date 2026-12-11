// Head + Body: Yuzi (apple panda)
// Legs+Hat: Yana 
// Canvas: 400 x 600 (portrait), 

let bandColor;
 
function setup() {
  createCanvas(400, 600).parent('sketch');
  bandColor = color(220, 50, 40);
}
 
function draw() {
  background(250, 247, 238);
  
 
  drawLegs(200, 400);
  drawBody(200, 200 );
  drawHead(200, 125 , bandColor);
  drawHat(130, 62, 60);
}
 
// click to change the headband color
function mousePressed() {
  bandColor = color(random(150, 255), random(30, 120), random(30, 120));
}
 
// HEAD 
function drawHead(x, y, band) {
  stroke(30);
  strokeWeight(2);
 
  // ears
  fill(30);
  ellipse(x - 65, y - 50, 38, 38);
  ellipse(x + 65, y - 50, 38, 38);
 
  // face
  fill(255);
  ellipse(x, y, 170, 140);
 
  // red headband 
  fill(band);
  arc(x, y, 170, 140, PI, TWO_PI);
  line(x - 85, y, x + 85, y);
 
  // apple stem + leaf
  drawStem(x + 3, y - 69, 28);
  drawLeaf(x + 22, y - 84, 32, 13);
 
  // eyes
  drawEye(x - 35, y + 18, 18, 24);
  drawEye(x + 35, y + 18, 18, 24);
 
  // blush
  noStroke();
  fill(255, 140, 170);
  ellipse(x - 50, y + 38, 22, 12);
  ellipse(x + 50, y + 38, 22, 12);
 
  // nose + mouth
  fill(30);
  ellipse(x, y + 31, 6, 4);
  stroke(30);
  noFill();
  arc(x - 5, y + 36, 10, 8, 0, PI);
  arc(x + 5, y + 36, 10, 8, 0, PI);
}
 
function drawStem(x, y, len) {
  stroke(110, 70, 40);
  strokeWeight(4);
  line(x, y, x - 5, y - len);
  stroke(30);
  strokeWeight(2);
}
 
function drawLeaf(x, y, w, h) {
  fill(120, 180, 90);
  ellipse(x, y, w, h);
  line(x - w / 2, y, x + w / 2, y); // leaf vein
}
 
function drawEye(x, y, w, h) {
  noStroke();
  fill(30);
  ellipse(x, y, w, h);
  fill(255);
  ellipse(x + 4, y - 5, 6, 6); // highlight
  stroke(30);
}
 
// BODY 
function drawBody(x, y) {
  stroke(30);
  strokeWeight(2);
 
  
  fill(255, 250, 240);
  arc(x, y + 95, 170, 186, 0, PI);
 
  
  fill(165, 205, 135);
  quad(x - 45, y + 10, x + 45, y + 10, x + 85, y + 95, x - 85, y + 95);
 
  
  drawHand(x - 71, y + 65, -1, 18); // left hand, raised up
  drawHand(x + 73, y + 70, 1, 0);   // right hand
}
 

function drawHand(x, y, dir, lift) {
  stroke(30);
  strokeWeight(2);
  fill(110);
 
  // round end
  ellipse(x + dir * 36, y - lift, 30, 30);
 
  noStroke();
  triangle(x, y, x + dir * 30, y - lift - 13, x + dir * 30, y - lift + 13);
 

  stroke(30);
  line(x, y, x + dir * 30, y - lift - 13);
  line(x, y, x + dir * 30, y - lift + 13);
}
 
// LEGS 
function drawLegs(x, y) {
  stroke(30);
  strokeWeight(2);
 
  // pants
  fill(190, 215, 240);
  quad(x - 55, y - 15, x + 2, y - 15, x - 6, y + 150, x - 58, y + 150);
  quad(x + 2, y - 15, x + 55, y - 15, x + 62, y + 150, x + 10, y + 150);
 
  // stripes
  stroke(40, 60, 120);
  line(x - 41, y - 15, x - 45, y + 150);
  line(x - 27, y - 15, x - 32, y + 150);
  line(x - 12, y - 15, x - 19, y + 150);
  line(x + 15, y - 15, x + 23, y + 150);
  line(x + 29, y - 15, x + 36, y + 150);
  line(x + 42, y - 15, x + 49, y + 150);
 
  // big shoes
  stroke(30);
  drawShoe(x - 50, y + 165, 105, 46);
  drawShoe(x + 58, y + 165, 105, 46);
}
 
function drawShoe(x, y, w, h) {
  fill(150, 80, 60);
  ellipse(x, y, w, h);
}
 
//  ACCESSORY 
function drawHat(x, y, h) {
  stroke(30);
  strokeWeight(2);
  fill(250, 210, 80);
  triangle(x - 18, y, x + 18, y, x - 12, y - h); // tip leans left
  fill(240, 120, 150);
  ellipse(x - 2, y - 18, 9, 9);
  ellipse(x - 6, y - 33, 8, 8);
}