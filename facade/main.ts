class BlurayPlayer {
    turnOn() {
        console.log("Bluray player turning on...");
    }

    turnOff() {
        console.log("Bluray player turning off..");
    }

    play() {
        console.log("Playing bluray disc...");
    }
}

class Amplifier {
    turnOn() {
        console.log("Amplifier is turning on...");
    }

    turnOff() {
        console.log("Amplifier is turning off..");
    }

    setSource(source: string) {
        console.log("Setting source to " + source);
    }

    setVolume(volumeLevel: number) {
        console.log("Setting volume to " + volumeLevel);
    }
}

class Lights {
    dim() {
        console.log("Lights are dimming..");
    }
}

class TV {
    turnOn() {
        console.log("TV is turning on..");
    }

    turnOff() {
        console.log("TV is turning off..");
    }
}

// Not part of studio.
class PopcornMaker {
    turnOn() {
        console.log("Popcorn maker turning on...");
    }

    turnOff() {
        console.log("Popcorn maker turning off..");
    }

    pop() {
        console.log("Popping corn!");
    }
}

class HomeTheaterFacade {
    private bluray: BlurayPlayer;
    private amplifier: Amplifier;
    private lights: Lights;
    private tv: TV;

    private popcornMaker: PopcornMaker;

    /**
     *
     */
    constructor(bluray: BlurayPlayer, amplifier: Amplifier, lights: Lights, tv: TV, popcornMaker: PopcornMaker) {
        this.bluray = bluray;
        this.amplifier = amplifier;
        this.tv = tv;
        this.lights = lights;
        this.popcornMaker = popcornMaker;
    }

    public watchMovie() {
        this.popcornMaker.turnOn();
        this.popcornMaker.pop();

        this.lights.dim();

        this.tv.turnOn();

        this.amplifier.turnOn();

        this.amplifier.setSource("bluray");
        this.amplifier.setVolume(17);
        this.bluray.turnOn();
        this.bluray.play();
    }

    public endMovie() {
        this.popcornMaker.turnOff();
        this.amplifier.turnOff();
        this.bluray.turnOff();
        this.tv.turnOff();
    }
}

const bluray = new BlurayPlayer();
const amplifier = new Amplifier();
const lights = new Lights();
const tv = new TV();

const popcornMaker = new PopcornMaker();

// Sentralize the process.
const homeTheater = new HomeTheaterFacade(bluray, amplifier, lights, tv, popcornMaker);

homeTheater.watchMovie();
// homeTheater.endMovie();
