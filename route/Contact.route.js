
const router = require("express").Router()


const { AdminProtected } = require("../middleware/AdminProtected")
const contactcontroller = require("./../controller/contact.controller")

router
    .post("/contact", contactcontroller.CreateContact)
    .get("/contacts-get", AdminProtected, contactcontroller.GetAllContacts)
    .delete("/contact-delete/:id", contactcontroller.GetAllContacts)


module.exports = router