let img, img2, img3, img4;

let images = [];

let imageAleatoire;
async function setup() {
	createCanvas(windowWidth,windowHeight); 
  img = await loadImage("img/1citron.png");
  img2 = await loadImage("img/1grenadepixel.png")
  img3 = await loadImage("img/1myrtille.png")
  img4 = await loadImage("img/1tulipe.png")
	imageMode(CENTER);
	img.resize(500,0)
  img2.resize(500,0)
  img3.resize(350,0)
  img4.resize(700,0)
  images = [img, img2, img3, img4];
  angleMode(DEGREES);
  imageMode(CENTER); 
  frameRate(15);
   }

let x = 0;

function draw() {

imageAleatoire = random(images);

x = x + 1;

filter(DILATE);
filter(BLUR);
image(imageAleatoire, (mouseX), (mouseY+x))


let tailleBande = 120;
let y = random(height);
  
let screen = get(x, y, width, tailleBande);
  
imageMode(CORNER);
let decalage = random(20);
image(screen, x+decalage, y+decalage);
}