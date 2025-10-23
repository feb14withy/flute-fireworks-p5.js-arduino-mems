let particleRender;
let defaultParticleColor;
let newParticle;
let gravity = 0.2;

let port;
let memsReading;
let memsThreshold = 400;

function setup() {
  createCanvas(1300, 600);

  port = createSerial();

  particleRender = new ParticleRenderer();

  defaultParticleColor = color(220);
}

function draw() {
  background(50);

  memsRead();

  if (memsReading > memsThreshold) {
    newParticle = new Particle(random(0, width), random(height - 100, height), random(-1, 1), random(-15, -8), 10, defaultParticleColor);
    particleRender.addParticle(newParticle);
    print("Created new Particle! ", newParticle);
  }

  particleRender.renderParticles();

  print(particleRender.particleArray);
}

function memsRead() {
    if(port.opened()){
    let rawMemsReading = port.readUntil("\n");
    memsReading = rawMemsReading.replace("\r\n", "");

    if(memsReading == '') {
      memsReading = 0;
    }

    memsReading = Number(memsReading);

  }

  print(memsReading);
}


function mousePressed() {
  if(!port.opened()){
    port.open('Arduino', 9600);
  }
}
