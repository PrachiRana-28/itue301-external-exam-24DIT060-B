
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Hub = require("./models/Hub");

const seedHubs = async () => {
    try {
        await connectDB();

        const hubs = [
            {
                name: "Central Hub",
                city: "Ahmedabad",
                pincode: "380001",
                isOperational: true
            },
            {
                name: "West Hub",
                city: "Surat",
                pincode: "395003",
                isOperational: true
            },
            {
                name: "East Hub",
                city: "Vadodara",
                pincode: "390001",
                isOperational: false
            }
        ];

        for (const hub of hubs) {
            await Hub.findOneAndUpdate(
                { name: hub.name },
                hub,
               { upsert: true, returnDocument: "after", runValidators: true }
            );
        }

        console.log("Three courier hubs seeded successfully!");
    } catch (error) {
        console.log("Seeding failed:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

seedHubs();
