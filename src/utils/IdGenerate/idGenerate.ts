class IDGenerator {
  static async trackingIdNumber(prefix: string): Promise<string> {
    const date = new Date();

    const formattedDate = `${date.getFullYear()}${String(
      date.getMonth() + 1
    ).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;

    const randomNumber = Math.floor(100000 + Math.random() * 900000);

    return `${prefix}${formattedDate}${randomNumber}`;
  }
}

export default IDGenerator;
