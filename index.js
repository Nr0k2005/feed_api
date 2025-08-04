const express = require("express")
const cors = require("cors")
const bodyPaser = require("body-parser")
const path = require("path")
require("dotenv").config()

const app = express()

//define cors
const allowedOrigins = [
    process.env.HOST_URL,
    process.env.FRONT_URL
];
const corsOptions = {
    origin:function(origin,callback){
        if(!origin ||allowedOrigins.includes(origin)){
            callback(null,true)
        }else{
            callback(new Error("Not allowed by CORS"));
        }
    }
};

app.use((cors(corsOptions)));
app.use(bodyPaser.json());
app.use(bodyPaser.urlencoded({extended:true}));

app.use("/assets/uploads",express.static(path.join(__dirname,"app/assets/uploads")));

app.get("/",(req,res)=>{
    res.send({message:"API is working"})
});

// require("./app/config/db.config");
// require("./app/routes/feed.route")(app);


app.use((err,req,res,next)=>{
    console.error(err.stack)
    res.status(500).send({message:"Something broke",errror:err.message})
});

app.use((res,req,next)=>{
    res.status(404).send({message:"Route not found"});
});
const PORT = process.env.PORT || 4000
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT} `);
});