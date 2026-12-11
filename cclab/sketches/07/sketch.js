let scene = 'start';

let files = ['sketches/07/shot1.jpg', 'sketches/07/shot2.jpg', 'sketches/07/shot3.jpg', 'sketches/07/shot4.jpg', 'sketches/07/shot5.jpg', 'sketches/07/shot6.jpg', 'sketches/07/shot7.jpg', 'sketches/07/shot8.jpg'];
let imgs = [];
let details = [];
let people = [];
let questions = [];
let gaze;

let shot = 0;
let shotTimer = 0;
let shotLength = 210;
let foundCount = 0;
let flash = 0;

let q = 0;
let correct = 0;

function setup() {
	createCanvas(600, 400).parent('sketch');
	textAlign(CENTER, CENTER);
	textFont('Georgia');

	for (let i = 0; i < files.length; i++) {
		let img = createImg(files[i], 'shot');
		img.hide();
		imgs.push(img);
	}

	gaze = new Gaze();
}

function draw() {
	background(6);

	switch (scene) {
		case 'start':
			drawStart();
			break;
		case 'film':
			drawFilm();
			break;
		case 'quiz':
			drawQuiz();
			break;
		case 'end':
			drawEnd();
			break;
	}
}


// ----------- start ---------

function drawStart() {
	fill(236, 230, 218);
	textSize(30);
	text('IN THE DARK', width / 2, 140);

	textSize(12);
	text("click the two hidden details in each scene before it's gone", width / 2, 200);
	text('then tell me what you remember', width / 2, 220);

	fill(232, 196, 140);
	text('CLICK TO BEGIN', width / 2, 300);
}

function startGame() {
	shot = 0;
	shotTimer = 0;
	foundCount = 0;
	flash = 0;

	details = [];
	details.push(new Detail(0, 'a waving paw', 235, 170), new Detail(0, 'prayer beads', 595, 270));
	details.push(new Detail(1, 'a lantern', 385, 15), new Detail(1, 'someone waiting', 512, 258));
	details.push(new Detail(2, 'a sign', 405, 35), new Detail(2, 'a flowered bag', 355, 255));
	details.push(new Detail(3, 'a statue', 570, 235), new Detail(3, 'a fallen stone', 380, 325));
	details.push(new Detail(4, 'the sun', 350, 210), new Detail(4, 'a street lamp', 525, 165));
	details.push(new Detail(5, 'a signpost', 650, 335), new Detail(5, 'a yellow leaf', 612, 225));
	details.push(new Detail(6, 'something in the grass', 470, 370), new Detail(6, 'a burn of light', 750, 70));
	details.push(new Detail(7, 'a bird', 475, 163), new Detail(7, 'a fountain', 283, 238));

	people = [];
	for (let i = 0; i < 4; i++) {
		people.push(new Person());
	}

	scene = 'film';
}

function drawFilm() {
	shotTimer += 1;
	if (shotTimer > shotLength) {
		shot += 1;
		shotTimer = 0;
	}

	if (shot >= imgs.length) {
		makeQuestions();
		scene = 'quiz';
		return;
	}

	image(imgs[shot], 100, 37.5, 400, 225);

	if (flash > 0) {
		noStroke();
		fill(255, flash);
		rect(100, 37.5, 400, 225);
		flash -= 15;
	}

	let labelX = 180;
	for (let i = 0; i < details.length; i++) {
		if (details[i].shot === shot) {
			details[i].draw();
			details[i].drawName(labelX, 300);
			labelX += 240;
		}
	}

	for (let i = 0; i < people.length; i++) {
		people[i].update();
		people[i].draw();
	}

	gaze.update();
	gaze.draw();

	noStroke();
	fill(150);
	textSize(11);
	text('look for', width / 2, 300);
	text('scene ' + (shot + 1) + ' / 8      found ' + foundCount + ' / 16', width / 2, 350);
}

function clickFilm() {
	for (let i = 0; i < people.length; i++) {
		if (people[i].isOverlappingMouse()) {
			return;
		}
	}

	for (let i = 0; i < details.length; i++) {
		if (details[i].shot === shot && !details[i].found && details[i].isOverlappingMouse()) {
			details[i].found = true;
			foundCount += 1;
			flash = 120;
			return;
		}
	}

	shotTimer += 45;
}


function makeQuestions() {
	questions = [];

	for (let n = 0; n < 4; n++) {
		if (n === 0 || n === 2) {
			let answer = floor(random(4)) + n * 2;
			questions.push(new Question('where', answer, 0, 0));
		} else {
			let early = floor(random(7));
			let late = early + 1 + floor(random(3));
			if (late > 7) {
				late = 7;
			}
			if (random() < 0.5) {
				questions.push(new Question('first', early, early, late));
			} else {
				questions.push(new Question('first', early, late, early));
			}
		}
	}

	q = 0;
	correct = 0;
}

function drawQuiz() {
	questions[q].draw();
}

function clickQuiz() {
	let picked = questions[q].getPick();
	if (picked === -1) {
		return;
	}

	if (picked === questions[q].answer) {
		correct += 1;
	}

	q += 1;
	if (q >= questions.length) {
		scene = 'end';
	}
}


function drawEnd() {
	noStroke();
	fill(236, 230, 218);
	textSize(18);

	if (correct === 4) {
		text('I remember all of it.', width / 2, 120);
	} else if (correct >= 2) {
		text('Most of it stayed. Some of it I made up.', width / 2, 120);
	} else {
		text('I was there. I remember almost none of it.', width / 2, 120);
	}

	textSize(13);
	text('found ' + foundCount + ' / 16      remembered ' + correct + ' / 4', width / 2, 170);

	noFill();
	stroke(232, 196, 140);
	rect(210, 280, 180, 40, 20);
	noStroke();
	fill(232, 196, 140);
	text('PLAY AGAIN', width / 2, 300);
}

function isOverPlayAgain() {
	if (mouseX > 210 && mouseX < 390 && mouseY > 280 && mouseY < 320) {
		return true;
	}
	return false;
}

function mousePressed() {
	if (scene === 'start') {
		startGame();
	} else if (scene === 'film') {
		clickFilm();
	} else if (scene === 'quiz') {
		clickQuiz();
	} else if (scene === 'end' && isOverPlayAgain()) {
		startGame();
	}
}

class Gaze {
	constructor() {
		this.x = width / 2;
		this.y = height / 2;
		this.size = 30;
	}

	update() {
		this.x = mouseX;
		this.y = mouseY;
	}

	draw() {
		noFill();
		stroke(236, 230, 218);
		rect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
		noStroke();
	}
}

class Detail {
	constructor(shot, name, x, y) {
		this.shot = shot;
		this.name = name;
		this.imgX = x;
		this.imgY = y;
		this.x = 100 + x * 0.5;
		this.y = 37.5 + y * 0.5;
		this.found = false;
	}

	draw() {
		if (this.found) {
			noFill();
			stroke(232, 196, 140);
			circle(this.x, this.y, 24);
			noStroke();
		}
	}

	drawName(x, y) {
		noStroke();
		if (this.found) {
			fill(232, 196, 140);
		} else {
			fill(236, 230, 218);
		}
		textSize(14);
		text(this.name, x, y);
	}

		isOverlappingMouse() {
		if (mouseX > this.x - 11 && mouseX < this.x + 11 && mouseY > this.y - 11 && mouseY < this.y + 11) {
			return true;
		}
		return false;
	}
}

class Person {
	constructor() {
		this.x = random(0, width);
		this.y = random(80, 250);
		this.speed = random(2, 4);
		if (random() < 0.5) {
			this.speed = -this.speed;
		}
	}

	update() {
		this.x += this.speed;
		if (this.x > width + 60) {
			this.x = -60;
		}
		if (this.x < -60) {
			this.x = width + 60;
		}
	}

	draw() {
		noStroke();
		fill(0, 230);
		ellipse(this.x, this.y - 12, 44, 54);
		rect(this.x - 45, this.y + 10, 90, 40, 20);
	}

			isOverlappingMouse() {
		if (mouseX > this.x - 45 && mouseX < this.x + 45 && mouseY > this.y - 40 && mouseY < this.y + 50) {
			return true;
		}
		return false;
	}
}
	
class Question {
	constructor(type, answer, left, right) {
		this.type = type;
		this.answer = answer;
		this.left = left;
		this.right = right;
	}

	draw() {
		if (this.type === 'where') {
			this.drawWhere();
		} else {
			this.drawFirst();
		}
	}

	drawWhere() {
		let d;
		for (let i = 0; i < details.length; i++) {
			if (details[i].shot === this.answer && d == null) {
				d = details[i];
			}
		}

		let zoom = 2.5;
		image(imgs[this.answer], 300 - d.imgX * zoom, 130 - d.imgY * zoom, 800 * zoom, 450 * zoom);

		noStroke();
		fill(6);
		rect(0, 0, 600, 55);
		rect(0, 205, 600, 195);
		rect(0, 55, 225, 150);
		rect(375, 55, 225, 150);

		fill(236, 230, 218);
		textSize(14);
		text('where did you see this?  (' + (q + 1) + ' / 4)', width / 2, 30);

		for (let i = 0; i < imgs.length; i++) {
			image(imgs[i], 45 + i * 64, 273, 60, 34);
		}
	}

	drawFirst() {
		noStroke();
		fill(236, 230, 218);
		textSize(14);
		text('which came first?  (' + (q + 1) + ' / 4)', width / 2, 30);

		image(imgs[this.left], 58, 117, 224, 126);
		image(imgs[this.right], 318, 117, 224, 126);
	}

	getPick() {
		if (this.type === 'where') {
			for (let i = 0; i < imgs.length; i++) {
				let x = 45 + i * 64;
				if (mouseX > x && mouseX < x + 60 && mouseY > 273 && mouseY < 307) {
					return i;
				}
			}
		} else {
			if (mouseX > 58 && mouseX < 282 && mouseY > 117 && mouseY < 243) {
				return this.left;
			}
			if (mouseX > 318 && mouseX < 542 && mouseY > 117 && mouseY < 243) {
				return this.right;
			}
		}
		return -1;
	}
}