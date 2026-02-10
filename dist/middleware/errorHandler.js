class ThrowError extends Error {
    code;
    title;
    constructor(code, title, message) {
        super(message);
        this.title = title;
        this.code = code;
        Object.setPrototypeOf(this, ThrowError.prototype);
    }
}
export default ThrowError;
