
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");

    } catch (error) {
        console.log("MongoDB Connection Failed");

        if (error.reason?.servers) {
            for (const [address, server] of error.reason.servers) {
                console.log("Server:", address);
                console.log(
                    "Error:",
                    server.error?.message || server.error || server.type
                );
            }
        } else {
            console.log("Error:", error.message);
        }
    }
};

module.exports = connectDB;
