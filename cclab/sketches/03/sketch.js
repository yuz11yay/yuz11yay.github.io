// Tree Ring Clock
// One ring grows every hour, 24 rings a day. It starts again at midnight.
// Day (6:00 to 18:00): the ring is wide and pale.
// Night: the ring is thin and dark.

function setup() {
  createCanvas(600, 600).parent('sketch');
}

function draw() {
  background(30, 25, 20);

  // Time
  let hr = hour();
  let mn = minute();
 
  // how much of this hour has passed (0 to 1)
  let grow = map(mn, 0, 60, 0, 1);

  // Rings: one ring for every hour, from the center outward
    // Rings, step 1: find how big the whole tree is
  let r = 10;
  for (let i = 0; i <= hr; i++) {
    let w;
    if (i >= 6 && i < 18) {
      w = 13;
    } else {
      w = 5;
    }
    if (i == hr) {
      w = w * grow;
    }
    r = r + w;
  }

  // Rings, step 2: draw filled circles from the outside in
  stroke(70, 40, 20);            // thin dark line around each ring
  for (let i = hr; i >= 0; i--) {
    let isDay = (i >= 6 && i < 18);
    let w;
    if (isDay) {
      w = 13;                    // day: wide and pale
      fill(235, 205, 160);
    } else {
      w = 5;                     // night: thin and dark
      fill(140, 90, 50);
    }
    if (i == hr) {
      w = w * grow;              // the current ring is still growing
    }
    circle(300, 300, r * 2);
    r = r - w;
  }

  // The center of the tree
  noStroke();
  fill(100, 60, 30);
  circle(300, 300, 20);
  
  // Text
  noStroke();
  fill(230, 200, 150);
  textSize(14);
  text("Ring " + (hr + 1) + " / 24 · " + hr + ":00–" + (hr + 1) + ":00", 30, 40);
  if (hr >= 6 && hr < 18) {
    text("Day", 30, 62);
  } else {
    text("Night", 30, 62);
  }
}