
const router = require("express").Router()


const admincontroller = require("./../controller/admin.controller")

router
    .post("/admin-Register", admincontroller.AdminRegister)
    .post("/admin-Login", admincontroller.AdminLogin)
    .post("/admin-Logout", admincontroller.AdminLogout)


    .get("/fetch-profile", admincontroller.GetCurrentAdmin)


module.exports = router