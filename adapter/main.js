var IPhone7 = /** @class */ (function () {
    function IPhone7() {
    }
    IPhone7.prototype.useLightning = function () {
        console.log("Using lightning port...");
    };
    return IPhone7;
}());
var Pixel5 = /** @class */ (function () {
    function Pixel5() {
    }
    Pixel5.prototype.useMicroUSB = function () {
        console.log("Using micro usb port...");
    };
    return Pixel5;
}());
var LightningToMicroUSBAdapter = /** @class */ (function () {
    /**
     *
     */
    function LightningToMicroUSBAdapter(iPhone) {
        this.iPhoneDevice = iPhone;
    }
    LightningToMicroUSBAdapter.prototype.useMicroUSB = function () {
        console.log("Want to use micro USB, converting to lightning...");
        this.iPhoneDevice.useLightning();
    };
    return LightningToMicroUSBAdapter;
}());
var iPhone = new IPhone7();
var chargeAdapater = new LightningToMicroUSBAdapter(iPhone);
chargeAdapater.useMicroUSB();
