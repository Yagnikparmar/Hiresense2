import Contact from "../models/Contact.js";

export const createContact = async (req, res) => {
  try {
    const { fullName, email, subject, message } = req.body;

    // basic validation
    if (!fullName || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const contact = await Contact.create({
      fullName,
      email,
      subject,
      message
    });

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      contact
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};