const busState = {
//going
//stopping
}

const userState = {
  state : "WAITING",
  // which state comes after each one
  next : {
    WAITING : "ON",
    ON : "OFF",
    OFF : "WAITING"
  },
  // call userState.switchState() to move to the next state
  switchState() {
    this.state = this.next[this.state];
  }
}

let busView = 0;
let BUS_OFF_L, BUS_OFF_R;

const colours = {
  SKY : "#7fa8cf",
  OFF_WHITE : "#f6ecf0",
  BUTTON_TEXT : "#676b6e"
};

const imgAssets = {};

// SCALING SYSTEM
// Everything is measured in pixels of the original artwork (the bus PNGs are 6307 x 1462).
// In draw(), the origin is moved to the bottom-left of the screen and scaled by `artScale`,
// so any position you read off the drawing can be used directly.
// Remember: y is NEGATIVE going up from the bottom of the screen.
let artScale; // screen pixels per artwork pixel, calculated in setup()
const BUS_REL_HEIGHT = 0.9; // bus takes up 90% of the screen height

// horizontal centre of each of the 7 main windows, in artwork pixels
// (measured from the transparent holes in bus_shell.png, front to back;
// the small windscreen isn't included)
const windowCentres = [1136, 1855, 2648, 3417, 4196, 4966, 5740];

async function setup() {
  createCanvas(windowWidth, windowHeight);

  imgAssets.window = await loadImage("../3_assets/naked_assets/bus_window.png");
  imgAssets.interior = await loadImage("../3_assets/naked_assets/bus_interior.png");
  imgAssets.seats = await loadImage("../3_assets/naked_assets/bus_interior_seats.png");
  imgAssets.shell = await loadImage("../3_assets/naked_assets/bus_shell.png");
  imgAssets.road = await loadImage("../3_assets/naked_assets/road.png");

  // one scale factor for every asset, based on the bus height
  artScale = (height * BUS_REL_HEIGHT) / imgAssets.shell.height;
  BUS_OFF_R = width / artScale;
  BUS_OFF_L = -imgAssets.shell.width;
  console.log(windowHeight, "scale:", artScale);

// i want to make the bus move up and down and tweak the animation
// create state machine/boolean for the bus so it only moves up and down when it's moving
// i want to change the viewpoints, there are 7 viewpoints centred around the windows.
// the prototype calls this the "bus units" but i want to find my own way

// then i can put someone in the bus and move them with the arrowkeys???


}


function draw() {

  console.log(frameRate())
  background(colours.SKY);
  const screenMiddle = width / (2 * artScale);

  push();
  translate(0, height); // (0, 0) is now the bottom-left corner of the screen
  scale(artScale);          // 1 unit = 1 pixel of the artwork
  drawRoad();

  translate(screenMiddle - windowCentres[busView], 0);
  drawBus(windowCentres);

  pop();

  const artX = (mouseX - (width / 2)) / artScale + windowCentres[busView];
  const artY = (mouseY - height) / artScale;
  fill(0);
  text(round(artX) + ", " + round(artY), mouseX + 10, mouseY);

  //draw a circle that moves left and right with arrowkeys
  //load passenger image in
  //move passenger left and right with arrow keys

  // draw bus function
  // nested draw passengers function so they can be drawn in between the layers of the bus
  //

}

function drawRoad() {
  // bottom of the road sits on the bottom of the screen
  image(imgAssets.road, 0, -imgAssets.road.height);
}

function drawBus(windows) {
  // bottom of the bus sits on the bottom of the screen
  // since the canvas was translated, the images are now drawn from their top left corner but in a negative y
  const busY = -imgAssets.shell.height;

  image(imgAssets.window, 0, busY);
  image(imgAssets.interior, 0, busY);
  // passengers go here
  image(imgAssets.seats, 0, busY);
  image(imgAssets.shell, 0, busY);
}

function keyPressed() {
  if (userState === "ON"){
    if (key === RIGHT_ARROW) busView = min(busView + 1, windowCentres.length - 1);
    if (key === LEFT_ARROW)  busView = max(busView - 1, 0);
  }
  
  if (key === "o") switchState();
}