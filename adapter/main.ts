interface IPhone {
    useLightning();
}

interface Android {
    useMicroUSB();
}

class IPhone7 implements IPhone {
    useLightning() {
        console.log("Using lightning port...");
    }
}

class Pixel5 implements Android {
    useMicroUSB() {
        console.log("Using micro usb port...");
        
    }
}

class LightningToMicroUSBAdapter implements Android {
    iPhoneDevice: IPhone;

    /**
     *
     */
    constructor(iPhone: IPhone) {
        this.iPhoneDevice = iPhone;
    }

    useMicroUSB() {
        console.log("Want to use micro USB, converting to lightning...");
        this.iPhoneDevice.useLightning();
    }
}

const iPhone = new IPhone7();
const chargeAdapater = new LightningToMicroUSBAdapter(iPhone);

chargeAdapater.useMicroUSB();
