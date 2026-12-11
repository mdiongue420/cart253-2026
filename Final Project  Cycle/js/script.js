/**
 * The sky and colors
 * Maimouna
 * 
 * This project is a simple animation that transitions from day to night, with the sun, clouds, and moon moving across the sky. The user can interact with the animation by clicking to add stars and pressing keys to change the colors of the sky, clouds, sun, and moon.
 * Every time user presses key the sun moves horizontally and the colors of the sky, clouds, sun, and moon change randomly.
 */
"use strict";

// Color arrays for the sky, clouds, sun, and moon
let moonColors = ["#323232", "#f5f5dc", "#fff1a8", "#caf0f8", "#ffd166"];
let skyColors = ["#00bfff", "#ff7e5f", "#4a148c", "#0b132b", "#1d3557"];
let cloudColors = ["#ffffff", "#ffe5ec", "#adb5bd", "#495057", "#90e0ef"];
let sunColors = ["#ffd700", "#ff9f1c", "#ff5400", "#fff3b0", "#f72585"];

let moon = {
  color: moonColors[0]
};

let sky = {
  color: skyColors[0]
};

let cloud = {
  color: cloudColors[0]
};

let sun = {
  x: -50, // Starts off the left edge
  y: 145, 
  size: 100,
  speed: 2,
  step: 25,
  color: sunColors[0]
};

// Stars array
let stars = [];

// Progress tracker used to end the animation state
let progress = {
  x: 0,
  speed: 0.5
};

// Title and ending text
let titleString = "Sky and Stars";
let endingString = "The End";

// State definitions
const States = {
  TITLE: "title",
  ANIMATION: "animation",
  ENDING: "ending"
};

let state = States.TITLE;

function setup() {
  createCanvas(500, 500);
  textSize(32);
  textAlign(CENTER, CENTER);
}

function draw() {
  if (state === States.TITLE) {
    title();
  }
  else if (state === States.ANIMATION) {
    animation();
  }
  else if (state === States.ENDING) {
    ending();
  }
}

function title() {
  background("#ff0066");

  push();
  fill("#ffffff");
  text(titleString, width / 2, height / 2);
  pop();
}

function animation() {
  // Sky
  background(sky.color);

  // Stars
  push();
  noStroke();
  fill("#ffffff");
  for (let s of stars) {
    circle(s.x, s.y, s.size);
  }
  pop();

  // Sun 
  push();
  noStroke();
  fill(sun.color);
  circle(sun.x, sun.y, sun.size);
  pop();

  // Clouds
  push();
  noStroke();
  fill(cloud.color);
  ellipse(400, 50, 300, 100);
  ellipse(300, 30, 300, 100);
  ellipse(200, 50, 300, 100);
  ellipse(100, 30, 300, 100);
  ellipse(50, 50, 300, 100);
  pop();

  // Moon
  push();
  noStroke();
  fill(moon.color);
  arc(350, 150, 80, 80, 0, PI + QUARTER_PI, PIE);
  pop();

  // Advance timer/progress and switch to ENDING when complete
  progress.x += progress.speed;
  if (progress.x > width) {
    state = States.ENDING;
  }
}

// mousepressed function for animation and stars
function mousePressed() {
  if (state === States.TITLE) {
    state = States.ANIMATION;
  }
  else if (state === States.ANIMATION) {
    stars.push({
      x: mouseX,
      y: mouseY,
      size: random(4, 10)
    });
  }
}

function keyPressed() {
  if (state === States.ANIMATION) {
    // Move the sun horizontally when pressing Space
    if (keyCode === 32) { 
      sun.x += sun.step;
    }

    // Pick random colors from each array on key press
    sky.color = random(skyColors);
    cloud.color = random(cloudColors);
    sun.color = random(sunColors);
    moon.color = random(moonColors);
  }
}

function ending() {
  background("#111122");

  push();
  fill("#ffffff");
  text(endingString, width / 2, height / 2);
  pop();
}