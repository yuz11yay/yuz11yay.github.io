function setup() {
	createCanvas(400, 400).parent('sketch');
	background(100);
}

function draw() {
	//sky
	background(190, 220, 245);
	//sun
	fill(255,220,80)
	ellipse(320,60,55,55)
	//cloud
	fill(255)
	ellipse(100,80,60,30)
	ellipse(60,80,70,50)
	ellipse(200,90,65,30)
   ellipse(230,75,55,30)
	//hills
	fill(65,105,60)
	ellipse(80,220,160,80)
	ellipse(200,210,200,100)
	ellipse(300,220,150,90)
	//lake
	fill(20,30,80)
	rect(0,220,400,110)
	//boat
	push()
	translate(190,260)
	rotate(-0.05)
	//boat body
	fill(255)
   quad(-30,0,30,0,20,15,-20,15)
	//mast
	fill(100)
	rect(-2,-35,4,35)
	//sail
	fill(255)
	triangle(2,-30,25,-5,2,-5)
	pop()
	//beach
	fill(235,220,180)
	rect(0,330,400,70)
	//umbrella
	translate(310,335)
	fill(40,100,190);
	triangle(-45, 0, 45, 0, 0, -30)
	fill(100)
	rotate(0.12)
	rect(-2,0,4,50)
	//blend mode
	push()
	blendMode(SCREEN)
	fill(255,255,255,80)
	ellipse(89,70,80,30)
	ellipse(115,65,50,25)
	pop()
	}