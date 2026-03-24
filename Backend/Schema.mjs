import mongoose from "mongoose";

const EmployeeSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },

    mobile: {
        type: String,
        required: true
    },

    dob: {
        type: String
    },

    bloodGroup: {
        type: String
    },

    country: {
        type: String,
        default: "India"
    },

    state: {
        type: String
    },

    employeeType: {
        type: String
    },

    joiningDate: {
        type: String
    },

    employeeId: {
        type: String,
        unique: true
    },

    designation: {
        type: String
    },

    department: {
        type: String
    },

    team: {
        type: String
    },

    experience: {
        type: String
    },

    university: {
        type: String
    },

    qualification: {
        type: String
    },

    grade: {
        type: String
    },

    startDate: {
        type: String
    },

    endDate: {
        type: String
    },
    image:{
        type : String
    }

}, { timestamps: true });

var Users = mongoose.model("Users" , EmployeeSchema);

export default Users;