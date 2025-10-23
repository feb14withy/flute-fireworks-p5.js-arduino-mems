class ParticleRenderer {
    constructor() {
        this.particleArray = [];
    }

    renderParticles() {
        for (let i = 0; i < this.particleArray.length; i++) {
            let p = this.particleArray[i];

            if (!this.isParticle(p)) {
                continue;
            }

            if (this.isOutOfBounds(p.particlePosition.x, p.particlePosition.y)) {
                this.particleArray.splice(i, 1);
                i--;
                continue;
            }


            p.render();
        }
    }

    addParticle(newParticle) {
        if (this.isParticle(newParticle)) {
            append(this.particleArray, newParticle);
        }
    }

    isParticle(testSubject) { //lmao
        if (testSubject instanceof Particle) {
            print("Tested Object, returned true");
            return true;
        }

        print("Tested object, returned false");
        return false;
    }

    isOutOfBounds(xPosition, yPosition) {
        if (xPosition < -50 || xPosition > width + 50 || yPosition < -50 || yPosition > height + 50) {
            return true;
        }

        return false;
    }
}