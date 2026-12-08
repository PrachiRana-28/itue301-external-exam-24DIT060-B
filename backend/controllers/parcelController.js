
const Parcel = require("../models/Parcel");
const Hub = require("../models/Hub");
const Customer = require("../models/Customer");
const parcelEvents = require("../events/parcelEvents");

// CALCULATE PARCEL CHARGE
const calculateCharge = (weightKg, serviceType) => {
    let charge = 50 + (20 * weightKg);

    if (serviceType === "express") {
        charge = charge * 1.5;
    }

    return Math.round(charge);
};

// BOOK PARCEL
const bookParcel = async (req, res, next) => {
    try {
        const {
            originHubId,
            destinationCity,
            weightKg,
            serviceType
        } = req.body;

        // Validate required fields
        if (!originHubId || !destinationCity || weightKg === undefined) {
            return res.status(400).json({
                success: false,
                message: "Origin hub, destination city and weight are required"
            });
        }

        // Validate service type
        const selectedService = serviceType || "standard";

        if (!["standard", "express"].includes(selectedService)) {
            return res.status(400).json({
                success: false,
                message: "Invalid service type"
            });
        }

        // Validate weight
        const weight = Number(weightKg);

        if (!Number.isFinite(weight) || weight < 0.1 || weight > 30) {
            return res.status(400).json({
                success: false,
                message: "Weight must be between 0.1 and 30 kg"
            });
        }

        // Check origin hub
        const hub = await Hub.findById(originHubId);

        if (!hub || !hub.isOperational) {
            return res.status(400).json({
                success: false,
                message: "Origin hub does not exist or is not operational"
            });
        }

        // Check customer
        const customer = await Customer.findById(req.user.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        // Calculate charge on server
        const charge = calculateCharge(weight, selectedService);

        // Generate tracking ID
        const trackingId =
            "SP" + Date.now() + Math.floor(100 + Math.random() * 900);

        // Save parcel
        const parcel = await Parcel.create({
            trackingId,
            customerId: req.user.id,
            originHubId,
            destinationCity: destinationCity.trim(),
            weightKg: weight,
            serviceType: selectedService,
            charge,
            status: "booked"
        });

        // Emit notification event after successful saving
        parcelEvents.emit("parcel-booked", {
            trackingId: parcel.trackingId,
            destinationCity: parcel.destinationCity,
            customerEmail: customer.email
        });

        // Send response without waiting for notification
        return res.status(201).json({
            success: true,
            message: "Parcel booked successfully",
            trackingId: parcel.trackingId,
            parcel
        });

    } catch (error) {
        next(error);
    }
};

// GET MY PARCELS
const getMyParcels = async (req, res, next) => {
    try {
        const parcels = await Parcel.find({
            customerId: req.user.id
        })
            .populate("originHubId", "name city")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: parcels.length,
            parcels
        });

    } catch (error) {
        next(error);
    }
};

// CANCEL PARCEL
const cancelParcel = async (req, res, next) => {
    try {
        const parcel = await Parcel.findById(req.params.id);

        if (!parcel) {
            return res.status(404).json({
                success: false,
                message: "Parcel not found"
            });
        }

        // Only the parcel owner can cancel
        if (parcel.customerId.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You cannot cancel another customer's parcel"
            });
        }

        // Only booked parcels can be cancelled
        if (parcel.status !== "booked") {
            return res.status(400).json({
                success: false,
                message: "Only booked parcels can be cancelled"
            });
        }

        parcel.status = "cancelled";
        await parcel.save();

        return res.status(200).json({
            success: true,
            message: "Parcel cancelled successfully",
            parcel
        });

    } catch (error) {
        next(error);
    }
};

// UPDATE PARCEL STATUS (AGENT)
const updateParcelStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        const allowedTransitions = {
            "booked": "in-transit",
            "in-transit": "out-for-delivery",
            "out-for-delivery": "delivered"
        };

        const parcel = await Parcel.findById(req.params.id);

        if (!parcel) {
            return res.status(404).json({
                success: false,
                message: "Parcel not found"
            });
        }

        // Allow only forward status transitions
        if (allowedTransitions[parcel.status] !== status) {
            return res.status(400).json({
                success: false,
                message: "Invalid status transition"
            });
        }

        parcel.status = status;
        await parcel.save();

        return res.status(200).json({
            success: true,
            message: "Parcel status updated successfully",
            parcel
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    bookParcel,
    getMyParcels,
    cancelParcel,
    updateParcelStatus
};
