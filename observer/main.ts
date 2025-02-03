interface Subject {
    registerObserver(o: Observer);
    removeObserver(o: Observer);
    notifyObservers();
}

interface Observer {
    update(temperature: number);
}

class WeatherStation implements Subject {
    private temperature: number;
    private observers: Observer[] = [];

    setTemperature(newTemperature: number) {
        console.log("WeatherStation: new temperature measurement: " + newTemperature);
        this.temperature = newTemperature;
        this.notifyObservers();
    }

    public registerObserver(o: Observer) {
        this.observers.push(o);
    }

    public removeObserver(o: Observer) {
        const index = this.observers.indexOf(o);
        this.observers.splice(index, 1);
    }

    public notifyObservers() {
        for (let observer of this.observers) {
            observer.update(this.temperature);
        }
    }
}

class TemperatureDisplay implements Observer {
    private subject: Subject;

    /**
     *
     */
    constructor(weatherStation: Subject) {
        this.subject = weatherStation;
        weatherStation.registerObserver(this)
        
    }

    public update(temperature: number) {
        console.log("TemperatureDisplay: I need to update my display.");
    }   
}

class Fan implements Observer {
    private subject: Subject;

    /**
     *
     */
    constructor(weatherStation: Subject) {
        this.subject = weatherStation;
        weatherStation.registerObserver(this)
        
    }

    public update(temperature: number) {
        if (temperature > 30) {
            console.log("Fan: its hot here, turning myself on...");            
        } else {
            console.log("Fan: its cool now, turning myself off...");
        }
    }   
}

const weatherStation = new WeatherStation();

const display = new TemperatureDisplay(weatherStation);
const fan = new Fan(weatherStation);

weatherStation.setTemperature(29);

weatherStation.setTemperature(33);
