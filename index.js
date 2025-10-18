
const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const path = require("path")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()
app.use(cors({
    origin: "https://client-black-zeta.vercel.app",
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())
app.use(express.json())

app.use("/api/admin", require("./route/admin.route"))
app.use("/api/contact", require("./route/Contact.route"))


app.use((req, res) => {
    res.status(404).json({ message: "Resource Not Found" })
})
app.use((err, req, res, next) => {
    console.log(err)
    res.status(500).json({ message: "SERVER ERROR", error: err.message })
})


mongoose.connect(process.env.MONGO_URL)
mongoose.connection.once("open", () => {
    console.log("MONGO CONNECTED🔗")
    app.listen(process.env.PORT, console.log("SERVER RUNNING 🏃‍♂️"))
})