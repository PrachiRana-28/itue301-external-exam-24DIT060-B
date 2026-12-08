
const Hub = require("../models/Hub");
const NodeCache = require("node-cache");

const hubCache = new NodeCache({ stdTTL: 60 });

// GET ALL HUBS
const getHubs = async (req, res, next) => {
    try {
        const cachedHubs = hubCache.get("hubs");

        if (cachedHubs) {
            res.set("X-Cache", "HIT");

            return res.status(200).json({
                success: true,
                count: cachedHubs.length,
                hubs: cachedHubs
            });
        }

        const hubs = await Hub.find().sort({ city: 1 });

        hubCache.set("hubs", hubs);

        res.set("X-Cache", "MISS");

        res.status(200).json({
            success: true,
            count: hubs.length,
            hubs
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE HUB STATUS
const updateHub = async (req, res, next) => {
    try {
        const hub = await Hub.findById(req.params.id);

        if (!hub) {
            return res.status(404).json({
                success: false,
                message: "Hub not found"
            });
        }

        hub.isOperational = !hub.isOperational;
        await hub.save();

        hubCache.del("hubs");

        res.status(200).json({
            success: true,
            message: "Hub status updated",
            hub
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getHubs, updateHub };
