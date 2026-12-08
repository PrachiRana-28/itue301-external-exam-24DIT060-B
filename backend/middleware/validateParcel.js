
const validateParcel = (req, res, next) => {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;

    if (!originHubId || !destinationCity || weightKg === undefined) {
        return res.status(400).json({
            success: false,
            message: "Origin hub, destination city and weight are required"
        });
    }

    if (!/^[0-9a-fA-F]{24}$/.test(originHubId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid origin hub ID"
        });
    }

    const weight = Number(weightKg);

    if (!Number.isFinite(weight) || weight < 0.1 || weight > 30) {
        return res.status(400).json({
            success: false,
            message: "Weight must be between 0.1 and 30 kg"
        });
    }

    if (serviceType && !["standard", "express"].includes(serviceType)) {
        return res.status(400).json({
            success: false,
            message: "Service type must be standard or express"
        });
    }

    next();
};

module.exports = validateParcel;
