import mysql from 'mysql2/promise';

// Create a connection pool
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Optional: Test the database connection on start
(async () => {
    try {
        const connection = await db.getConnection();
        console.log('Successfully connected to MySQL database!');
        connection.release(); // Release connection back to pool
    } catch (error) {
        console.error('Database connection failed:', error.message);
    }
})();

export default db;