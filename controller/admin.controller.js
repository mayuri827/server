
const asyncHandler = require("express-async-handler")
const { checkEmpty } = require("../utils/checkEmpty")
const validator = require("validator")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const Admin = require("../models/Admin")


exports.AdminRegister = asyncHandler(async (req, res) => {
    const { name, email, password, mobile, role } = req.body
    const { isError, error } = checkEmpty({ name, email, password, mobile, role })
    if (isError) {
        return res.status(400).json({ message: "All Fields Required", error })
    }
    if (!validator.isEmail(email)) {
        return res.status(400).json({ message: "Invaild Email" })
    }
    if (!validator.isStrongPassword(password)) {
        return res.status(400).json({ message: "Provvide Strong  Password" })
    }
    if (mobile && !validator.isMobilePhone(mobile)) {
        return res.status(400).json({ message: "Provide Current Mobile No" })
    }
    const isFound = await Admin.findOne({ email, mobile })
    if (isFound) {
        return res.status(400).json({ message: "Email or Mobile NO Already Register With US" })
    }
    const hash = await bcrypt.hash(password, 10)
    await Admin.create({ name, email, password: hash, mobile, role, })
    res.json({ message: "Admin Registe successfully ✅ " })
})

//Admin login👇
exports.AdminLogin = asyncHandler(async (req, res) => {
    const { email, password } = req.body
    const { isError, error } = checkEmpty({ email, password })
    if (isError) {
        return res.status(400).json({ message: "All Fields Required", error })
    }
    try {
        if (!validator.isEmail(email)) {
            return res.status(400).json({ message: "Email not Found", error })
        }
        const result = await Admin.findOne({ email })
        if (!result) {
            return res.status(400).json({ message: "Invalid Email" })
        }
        const isVerify = await bcrypt.compare(password, result.password)
        if (!isVerify) {
            return res.status(400).json({ message: "Password Do Not Match" })
        }
        const token = jwt.sign({ userId: result._id }, process.env.JWT_KEY, { expiresIn: "15d" })
        res.cookie("admin", token, {
            maxAge: 15 * 24 * 60 * 60 * 1000,
            httpOnly: true,
            secure: true,
            sameSite: "none"
        })
        res.json({
            message: "Credentials Verify Successfully",
            result: {
                _id: result._id,
                name: result.name,
                email: result.email,
                mobile: result.mobile,
                role: result.role
            }
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Internal Server Error" })
    }

})

//Admin Logout
exports.AdminLogout = asyncHandler(async (req, res) => {
    res.clearCookie('admin')
    res.json({ messgae: "Admin LogOut Successfuly ✅" })
})




// Get current admin
exports.GetCurrentAdmin = asyncHandler(async (req, res) => {
    try {
        const token = req.cookies.admin;
        if (!token) {
            return res.status(401).json({ message: "Not authenticated" });
        }

        const decoded = jwt.verify(token, process.env.JWT_KEY);
        const admin = await Admin.findById(decoded.userId).select("-password");
        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }

        res.json({
            message: "Admin data fetched successfully ✅",
            admin
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});
