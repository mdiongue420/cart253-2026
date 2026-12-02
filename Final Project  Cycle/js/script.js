/**
 * Change
 * Maimouna
 * 
 * 
 * Every time user click on the clouds, the clouds move through the frame, experiencing all 4 seasons of the year.
 */

"use strict";

// Colors for the sky, clouds, sun, and moon
let moon = {
  r: 50,
  g: 50,
  b: 50
};

let sky = {
  r: 0,
  g: 191,
  b: 255
};

let cloud = {
  r: 255,
  g: 255,
  b: 255
};

let sun = {
  x: 150,
  y: 550, // Starts below/near the bottom of a 500px canvas
  size: 100,
  speed: 2,
  step: 25,
  r: 255,
  g: 215,
  b: 0
};

// Progress tracker used to end the animation state
let progress = {
  x: 0,
  speed: 1.5
};

// Title and ending text
let titleString = "Day to Night";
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

  if (mouseIsPressed) {
    state = States.ANIMATION;
  }
}

function animation() {
  // Sky
  background(sky.r, sky.g, sky.b);
  sky.r = constrain(sky.r - 1, 0, 255);
  sky.g = constrain(sky.g - 1, 0, 255);
  sky.b = constrain(sky.b - 1, 0, 255);

  // Clouds
  push();
  noStroke();
  fill(cloud.r, cloud.g, cloud.b);
  ellipse(400, 50, 300, 100);
  ellipse(300, 30, 300, 100);
  ellipse(200, 50, 300, 100);
  ellipse(100, 30, 300, 100);
  ellipse(50, 50, 300, 100);
  pop();
  cloud.r = constrain(cloud.r - 1, 0, 255);
  cloud.g = constrain(cloud.g - 1, 0, 255);
  cloud.b = constrain(cloud.b - 1, 0, 255);

  // Sun (moving from bottom to top)
  push();
  noStroke();
  fill(sun.r, sun.g, sun.b);
  circle(sun.x, sun.y, sun.size);
  pop();

  sun.r = constrain(sun.r - 1, 0, 255);
  sun.g = constrain(sun.g - 1, 0, 255);
  sun.b = constrain(sun.b - 1, 0, 255);

  // Moon
  push();
  noStroke();
  fill(moon.r, moon.g, moon.b);
  arc(350, 150, 80, 80, 0, PI + QUARTER_PI, PIE);
  pop();
  moon.r = constrain(moon.r + 1, 0, 255);
  moon.g = constrain(moon.g + 1, 0, 255);
  moon.b = constrain(moon.b + 1, 0, 255);
  // Change colors continuously while any key is held down
  if (keyIsPressed && key === " ") {
    sky.r = constrain(sky.r - 1, 0, 255);
    sky.g = constrain(sky.g - 1, 0, 255);
    sky.b = constrain(sky.b - 1, 0, 255);

    cloud.r = constrain(cloud.r - 1, 0, 255);
    cloud.g = constrain(cloud.g - 1, 0, 255);
    cloud.b = constrain(cloud.b - 1, 0, 255);

    moon.r = constrain(moon.r + 1, 0, 255);
    moon.g = constrain(moon.g + 1, 0, 255);
    moon.b = constrain(moon.b + 1, 0, 255);
  }

  // Advance timer/progress and switch to ENDING when complete
  progress.x += progress.speed;
  if (progress.x > width) {
    state = States.ENDING;
  }
}
function keyPressed() {
  if (state === States.ANIMATION && key === " ") {
    sun.y -= sun.step;
  }
}

function ending() {
  background("#111122");

  push();
  fill("#ffffff");
  text(endingString, width / 2, height / 2);
  pop();
}

