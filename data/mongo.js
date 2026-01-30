const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://logith14_db_user:Logith%4014@clusterdomin.6r1rpjw.mongodb.net/cloud")
    .then(() => {
        console.log("Connected to MongoDB successfully!");
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB:", err);
    });

    module.exports = mongoose;