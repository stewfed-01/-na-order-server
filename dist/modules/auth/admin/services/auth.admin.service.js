import ThrowError from "../../../../middleware/errorHandler.js";
import jwt from "jsonwebtoken";
class AuthAdminService {
    static async adminLogin(data) {
        const { email, password } = data;
        if (!email || !password) {
            throw new ThrowError(400, "VALIDATION_ERROR", "All fields are required");
        }
        if (email !== process.env.ADMIN_EMAIL ||
            password !== process.env.ADMIN_PASS) {
            throw new ThrowError(401, "Unathorized", "Invalid credentials");
        }
        const token = jwt.sign({ role: "ADMIN", token: process.env.CUSTOM_TOKEN, isAdmin: true }, process.env.JWT_SECRET, { expiresIn: "10h" });
        if (!token) {
            throw new ThrowError(500, "Token Creation Failure", "Failed to login");
        }
        return token;
    }
}
export default AuthAdminService;
