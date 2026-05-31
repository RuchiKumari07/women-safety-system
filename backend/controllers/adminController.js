const User = require("../models/User");
const SOSAlert = require("../models/SOSAlert");

exports.getDashboard = async (req, res) => {

try {

    const users = await User.findAll();

    const sosAlerts = await SOSAlert.findAll();

    res.json({

        totalUsers: users.length,

        totalSOS: sosAlerts.length,

        users,

        sosAlerts

    });

} catch (error) {

    console.log(error);

    res.status(500).json({
        message: "Server Error"
    });

}


};
