function setup() {
  createCanvas(400, 400);
  // Help blind or low-vision users understand your sketch
  describe("A mustard yellow hagstone with 4 cream circle markings surrounded by 4 pink circles on a moss 400 by 400 background");
}

function draw() {
  // background
  background(60, 90, 0);
  
  // hagstone
  noStroke();
  fill(230, 180, 50);
  circle(200, 200, 160);
  
  // hole
  fill(60, 90, 0);
  circle(220, 175, 60);
  
  //stone markings
  fill(255, 253, 208);
  circle(160, 225, 20);
  circle(228, 244, 15);
  circle(166, 188, 11);
  circle(153, 170, 4);
  
  // decorative border
  fill(213, 138, 148);
  circle(70, 70, 20);
  circle(320, 320, 20);
  circle(70, 320, 20);
  circle(320, 70, 20);
  
}