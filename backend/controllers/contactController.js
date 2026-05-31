const Contact = require("../models/Contact");

exports.addContact = async (req, res) => {
    try {
        console.log("BODY:", req.body);
        const { name, phone, email } = req.body;

        const contact = await Contact.create({
            userId: req.user.id,
            name,
            phone,
            email
        });

        res.status(201).json(contact);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getContacts = async (req, res) => {
    try {

        const contacts = await Contact.findAll({
            where: {
                userId: req.user.id
            }
        });

        res.json(contacts);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

exports.deleteContact = async (req, res) => {
    try {

        const deleted = await Contact.destroy({
            where: {
                id: req.params.id,
                userId: req.user.id
            }
        });

        if (!deleted) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.json({
            message: "Contact deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};