const express = require("express");
const app = express();

const methodOverride = require("method-override");
const mongoose = require("mongoose");
const path = require("path");

const Chat = require("./models/chat.js")

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride("_method"));

main()
  .then((res) => { console.log("connected successfully"); })
  .catch((err) => { console.log(err); });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}


app.get('/chats/new',(req,res)=>{
  res.render("new");
})

app.get("/chats",async (req,res)=>{
  let chats =  await Chat.find();
  res.render("index",{chats})
})

app.post("/chats",(req,res)=>{
  const {from , msg , to } = req.body;
  let newChat = new Chat({
    from:from,
    msg:msg,
    created_at:new Date(),
    to:to
  });
  console.log(newChat);
  newChat.save().then((res)=>{console.log("chat was saved ")});

  res.redirect("/chats");
})

app.get("/chats/:id/edit",async (req,res)=>{
  const {id}= req.params;
  let data = await Chat.findById(id);
  // console.log(data);
  res.render("edit",{data});
})
 
app.put("/chats/:id", async (req, res) => {
  const { id } = req.params;
  const { msg } = req.body;

  try {
    await Chat.findByIdAndUpdate(
      id,
      { msg: msg },
      { runValidators: true, new: true }
    );

    console.log("Successfully updated data");
    res.redirect("/chats");
  } catch (err) {
    console.log("We are facing some issue", err);
  }
});

app.delete("/chats/:id/delete",(req,res)=>{
  let {id} = req.params;
  Chat.findByIdAndDelete(id).then((res)=>console.log(res)).catch((err)=>{console.log("we are facing error in database")});
  res.redirect("/chats");
})


// Chat.deleteMany({from:"neha "}).then((res)=>{"successfully delete all chat "}).catch((err)=>{console.log(err)});
app.get("/", (req, res) => {
  res.send("root is working");
});

app.listen(8080, () => {
  console.log("we are listening");
});

