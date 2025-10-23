class Particle {
    constructor(xPosition, yPosition, xVelocity, yVelocity, particleSize, particleColor) {
        this.particlePosition = createVector(xPosition, yPosition);
        this.particleVelocity = createVector(xVelocity, yVelocity);
        this.particleSize = particleSize
        this.particleColor = particleColor;
    }

    render() {
        noStroke();

        fill(this.particleColor);
        circle(this.particlePosition.x, this.particlePosition.y, this.particleSize);

        this.particlePosition.x += this.particleVelocity.x;
        this.particlePosition.y += this.particleVelocity.y;
    }

    addGravity(gravityConstant) {
        let newVerticalVelocity = verticalVelocity + gravityConstant
        this.particleVelocity.y = newVerticalVelocity;
    }
}