const User = require("../models/User");

// ================= GET PROFILE =================
exports.getProfile = async (req, res) => {


try {

    const user = await User.findByPk(req.user.id);

    res.json(user);

} catch (error) {

    console.log(error);

    res.status(500).json({
        message: "Server Error"
    });

}


};

// ================= UPDATE PROFILE =================
exports.updateProfile = async (req, res) => {


try {

    const { name, phone } = req.body;

    const user = await User.findByPk(req.user.id);

    if (!user) {

        return res.status(404).json({
            message: "User not found"
        });

    }

    user.name = name || user.name;
    user.phone = phone || user.phone;

    await user.save();

    res.json({
        success: true,
        message: "Profile Updated",
        user
    });

} catch (error) {

    console.log(error);

    res.status(500).json({
        message: "Server Error"
    });

}


};
