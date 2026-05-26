import { DataTypes } from "sequelize";
import Sequelize from "../config/db.js";

const OTP = sequelize.define('OTP', {
    code: {
        type: DataTypes.STRING,
    },
    expiresAt:{
        type: DataTypes.DATE,
    },
})

export default OTP;