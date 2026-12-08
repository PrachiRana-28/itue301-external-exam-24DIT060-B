
const parcelEvents = require("../events/parcelEvents");

parcelEvents.on("parcel-booked", (data) => {
    const startTime = new Date().toLocaleTimeString();

    console.log(
        `[NOTIFY] SMS started for ${data.trackingId} at ${startTime}`
    );

    // Simulate an asynchronous SMS notification
    setTimeout(() => {
        const endTime = new Date().toLocaleTimeString();

        console.log(
            `[NOTIFY] SMS completed for ${data.customerEmail} at ${endTime}`
        );
    }, 2000);
});

module.exports = parcelEvents;
