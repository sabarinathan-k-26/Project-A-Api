import { UserModels } from "../Models/userModels.js"

export const UserService = {
    async getUserByID(EData, PData) {
        const user = await UserModels.getUserByID(EData, PData);

        if (!user) {
            throw new Error('Something went wrong');
        }
        return user;
    },

    async createUser(UserData) {
        const { userName, email, password } = UserData;
        const Create = await UserModels.createUser(email, password, userName);

        if (!Create) {
            throw new Error('Something went wrong');
        }
        return Create;
    },
}