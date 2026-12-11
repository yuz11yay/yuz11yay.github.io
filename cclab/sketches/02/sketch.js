let faceSize;
let eyeSize;
let mouthWidth;
let mouthHeight;

let faceG = 240;
let faceB = 255;

function mousePressed() {
  faceG = random(150, 220);
  faceB = random(180, 240);
}

function setup() {
	createCanvas(400, 400).parent('sketch');
	background("pink");
	noStroke(); 
	faceSize = 200;
   eyeSize = 30;
   mouthWidth = 70;
   mouthHeight=25
}

function draw() {
	background(255, 189, 250);
//face gets bigger when mouse moves right
faceSize=map(mouseX,0,width,160,240);
//eye get bigger when mouse moves down
eyeSize = map(mouseY, 0, height, 20, 45);
//mouth get wider when mouse move right
mouthWidth=map(mouseX,0,width,50,130);
//mouth get taller when mouse moves right
mouseHeight=map(mouseX,0,width,20,80)

//face
fill(100, faceG, faceB);
ellipse(200,200,faceSize,faceSize);
//eyes
fill(0);
ellipse(165,180,eyeSize,eyeSize);
 ellipse(235, 180, eyeSize, eyeSize);

//cheeks
fill(255,140,170);
ellipse(125,235,30,15);
ellipse(275,235,30,15);
//mouth
if (mouseX<200){
	//smile
noFill();
stroke(0);
strokeWeight(6);


arc(200,235,mouthWidth,45,0,PI);
  } else {
//big mouth
noStroke();
fill(0);

ellipse(200,240,mouthWidth,mouthWidth);
}


noStroke();

}
