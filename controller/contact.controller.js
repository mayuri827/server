const Contact = require("../models/Contact");


exports.CreateContact = async (req, res) => {
    try {
        const { name, email, mobile, message } = req.body;

        // Validate required fields
        if (!name || !email || !message) {
            return res.status(400).json({ message: "Name, email and message are required." });
        }


        const newContact = new Contact({ name, email, mobile, message });
        await newContact.save();

        res.status(201).json({
            message: "Message received successfully ✅",
            contact: newContact
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};


exports.GetAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json({ contacts });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};



exports.DeleteContact = async (req, res) => {
    try {
        const { id } = req.params;


        const contact = await Contact.findById(id);
        if (!contact) {
            return res.status(404).json({ message: "Contact not found" });
        }


        await Contact.findByIdAndDelete(id);

        res.status(200).json({ message: "Contact deleted successfully ✅" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};
