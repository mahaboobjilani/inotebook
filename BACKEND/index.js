const connectDb = require("./db");
const express = require("express");
const cors = require("cors"); 
const router = require("./routes/user");
const routers=require("./routes/notes");



const app = express();
const port = 8000;

// connect to DB
connectDb()
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// middleware

app.use(cors());
app.use(express.json());

// routes
app.use("/users",router);
app.use("/notes",routers)

// default home route
app.get("/", (req, res) => {
  res.send("Hello Jilan ");
});

// start server
app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});

{/* "title":"jilanbook",
"description":"my book",
"tag":"shaik"*/}