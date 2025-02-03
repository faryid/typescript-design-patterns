var BlurayPlayer = /** @class */ (function () {
    function BlurayPlayer() {
    }
    BlurayPlayer.prototype.turnOn = function () {
        console.log("Bluray player turning on...");
    };
    BlurayPlayer.prototype.turnOff = function () {
        console.log("Bluray player turning off..");
    };
    BlurayPlayer.prototype.play = function () {
        console.log("Playing bluray disc...");
    };
    return BlurayPlayer;
}());
var Amplifier = /** @class */ (function () {
    function Amplifier() {
    }
    Amplifier.prototype.turnOn = function () {
        console.log("Amplifier is turning on...");
    };
    Amplifier.prototype.turnOff = function () {
        console.log("Amplifier is turning off..");
    };
    Amplifier.prototype.setSource = function (source) {
        console.log("Setting source to " + source);
    };
    Amplifier.prototype.setVolume = function (volumeLevel) {
        console.log("Setting volume to " + volumeLevel);
    };
    return Amplifier;
}());
var Lights = /** @class */ (function () {
    function Lights() {
    }
    Lights.prototype.dim = function () {
        console.log("Lights are dimming..");
    };
    return Lights;
}());
var TV = /** @class */ (function () {
    function TV() {
    }
    TV.prototype.turnOn = function () {
        console.log("TV is turning on..");
    };
    TV.prototype.turnOff = function () {
        console.log("TV is turning off..");
    };
    return TV;
}());
// Not part of studio.
var PopcornMaker = /** @class */ (function () {
    function PopcornMaker() {
    }
    PopcornMaker.prototype.turnOn = function () {
        console.log("Popcorn maker turning on...");
    };
    PopcornMaker.prototype.turnOff = function () {
        console.log("Popcorn maker turning off..");
    };
    PopcornMaker.prototype.pop = function () {
        console.log("Popping corn!");
    };
    return PopcornMaker;
}());
var HomeTheaterFacade = /** @class */ (function () {
    /**
     *
     */
    function HomeTheaterFacade(bluray, amplifier, lights, tv, popcornMaker) {
        this.bluray = bluray;
        this.amplifier = amplifier;
        this.tv = tv;
        this.lights = lights;
        this.popcornMaker = popcornMaker;
    }
    HomeTheaterFacade.prototype.watchMovie = function () {
        this.popcornMaker.turnOn();
        this.popcornMaker.pop();
        this.lights.dim();
        this.tv.turnOn();
        this.amplifier.turnOn();
        this.amplifier.setSource("bluray");
        this.amplifier.setVolume(17);
        this.bluray.turnOn();
        this.bluray.play();
    };
    HomeTheaterFacade.prototype.endMovie = function () {
        this.popcornMaker.turnOff();
        this.amplifier.turnOff();
        this.bluray.turnOff();
        this.tv.turnOff();
    };
    return HomeTheaterFacade;
}());
var bluray = new BlurayPlayer();
var amplifier = new Amplifier();
var lights = new Lights();
var tv = new TV();
var popcornMaker = new PopcornMaker();
// Sentralize the process.
var homeTheater = new HomeTheaterFacade(bluray, amplifier, lights, tv, popcornMaker);
homeTheater.watchMovie();
// homeTheater.endMovie();
