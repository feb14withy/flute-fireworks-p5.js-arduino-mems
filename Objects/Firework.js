class Firework {
    constructor(particleRenderer, xPosition, yPosition, xVelocity, yVelocity, color1, color2, color3) {
        this.particleRenderer = particleRenderer;

        this.fireworkPosition = createVector(xPosition, yPosition);
        this.fireworkVelocity = createVector(xVelocity, yVelocity);
        this.colors = [color1, color2, color3];
    }

    generate() {
        
    }

    update() {
        
    }

    explode() {

    }
}