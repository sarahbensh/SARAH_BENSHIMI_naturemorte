let img, img2, img3, img4, img5;

let images = [];

let imageAleatoire;
async function setup() {
	createCanvas(windowWidth,windowHeight); 
  img = await loadImage("img/raisin1.png");
  img2 = await loadImage("img/raisin2.png")
  img3 = await loadImage("img/raisin3.png")
  img4 = await loadImage("img/raisin4.png")
  img5 = await loadImage("img/peinture.png")
	imageMode(CENTER);
  img.resize(300,0)
  img2.resize(300,0)
  img3.resize(300,0)
  img4.resize(300,0)
  img5.resize(250, 0)
  images = [img, img2, img3, img4];
  angleMode(DEGREES);
  imageMode(CENTER); 
  frameRate(1);
  }

let x = 0;

function draw() {

imageAleatoire = random(images);

y = 300 - 10;
filter(BLUR, 1.2);
blendMode(MULTIPLY)

tint(random(200, 255), random(200, 255), random(200, 255), y);
image(imageAleatoire, (mouseX), (mouseY))


let aleatoire = random(10);
let écart = random(-20, 30);
let decalage = random(-250, 250);
let taille = random(10);
if(aleatoire<2){
image(imageAleatoire, mouseX+écart, mouseY+écart)
image(imageAleatoire, mouseX+écart, mouseY+écart)

if(taille>5){
image(imageAleatoire, mouseX+decalage, mouseY+decalage, 800, 800)
}
}

let placement = random(-450, 350);

if(aleatoire<4){
push();
noTint();
blendMode(BLEND);
image(img5, mouseX+placement, mouseY+placement, random(100, 500), random(100, 500))
rotate(random(-50, 300));
pop();
}
}
