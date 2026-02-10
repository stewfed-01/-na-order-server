/**
 * Sends a standardized success response.
 *
 * @param res - Express response object
 * @param code - HTTP status code (default: 200)
 * @param title - Title or short description of the success
 * @param message - Detailed message (default: "Success")
 * @param data - Optional data payload to include
 */
export const sendSuccess = (res, code = 200, title, message = "Success", data) => {
    return res.status(code).json({
        success: true,
        title,
        message,
        ...(data !== undefined && { data }),
    });
};
/**
 * Sends a standardized error response.
 *
 * @param res - Express response object
 * @param code - HTTP status code (default: 500)
 * @param title - Title or short description of the error
 * @param message - Detailed error message (default: "Something went wrong")
 */
export const sendError = (res, code = 500, title, message = "Something went wrong") => {
    return res.status(code).json({
        success: false,
        title,
        message,
    });
};
