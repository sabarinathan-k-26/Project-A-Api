import { UserService } from "../Services/userServices.js";

export const UsersController = {
    async getUserByID(req, res) {
        try {
            const EData = req.query.email;
            const PData = req.query.password;

            const user = await UserService.getUserByID(EData, PData);
            return res.status(200).json({ message: "All users", user });
        } catch (error) {
            return res.status(500).json({ message: "Something went wrong" });
        }
    },

    async createUser(req, res) {
        try {
            const UserData = req.body;
            const create = await UserService.createUser(UserData);

            return res.status(200).json({ message: "User Created Successfully", create });
        } catch (error) {
            return res.status(500).json({ message: "Something Went Wrong" });
        }
    },
}