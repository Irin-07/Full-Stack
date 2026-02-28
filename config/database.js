const mongoose = require('mongoose');

const connectDatabase = () => {
    mongoose.connect(process.env.DB_LOCAL_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true, // ✅ typo fixed here
    })
    .then(con => {
        console.log(`MongoDB is connected: ${con.connection.host}`);
    })
    .catch(error => {
        console.log('MongoDB is not connected:', error);
    });
};

module.exports = connectDatabase;