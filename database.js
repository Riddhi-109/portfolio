const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            // Remove deprecated options for newer MongoDB versions
            // useCreateIndex: true,
            // useFindAndModify: false
        });
        
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        console.log(`📊 Database Name: ${conn.connection.name}`);
        console.log(`🔗 Connection URL: ${conn.connection._connectionString}`);
        
        // Connection event handlers
        mongoose.connection.on('connected', () => {
            console.log('🟢 Mongoose connected to MongoDB');
        });
        
        mongoose.connection.on('error', (err) => {
            console.error('🔴 Mongoose connection error:', err);
        });
        
        mongoose.connection.on('disconnected', () => {
            console.log('🟡 Mongoose disconnected from MongoDB');
        });
        
        // Close connection on app termination
        process.on('SIGINT', async () => {
            await mongoose.connection.close();
            console.log('🛑 MongoDB connection closed due to app termination');
            process.exit(0);
        });
        
    } catch (error) {
        console.error('❌ Database connection failed:', error);
        console.log('💡 Troubleshooting tips:');
        console.log('   1. Make sure MongoDB is running on your system');
        console.log('   2. Check if MONGODB_URI in .env file is correct');
        console.log('   3. For local setup, run: mongod');
        console.log('   4. Or use MongoDB Atlas cloud database');
        
        // Exit process with failure
        process.exit(1);
    }
};

// Database health check function
const checkDatabaseHealth = async () => {
    try {
        const adminDb = mongoose.connection.db.admin();
        const result = await adminDb.ping();
        return {
            status: 'healthy',
            timestamp: new Date(),
            details: result
        };
    } catch (error) {
        return {
            status: 'unhealthy',
            timestamp: new Date(),
            error: error.message
        };
    }
};

// Export both connectDB and health check
module.exports = { 
    connectDB, 
    checkDatabaseHealth 
};