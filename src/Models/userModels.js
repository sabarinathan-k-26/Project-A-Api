import db from '../config/db.js';

export const UserModels = {
    async getUserByID(EData, PData) {
        const query = 'SELECT * FROM users WHERE userEmail = ? AND userPassword = ?';
        const result = await db.query(query, [EData, PData]);
        return result[0];
    },

    async createUser(EData, PData, UData) {
        const CreateQuery = "INSERT INTO users (userName, userEmail, userPassword, CreatedOn) VALUES (?, ?, ?, ?)";
        const [row] = await db.query(CreateQuery, [UData, EData, PData, new Date()]);
        console.log(row);
        return result;
    },
}