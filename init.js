
const mongoose = require("mongoose");
const Chat = require("./models/chat.js")


main()
  .then((res) => { console.log("connected successfully"); })
  .catch((err) => { console.log(err); });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let chatall = [
    {
        from: "neha",
        to: "priya",
        msg: "send me your note",
        created_at: new Date()
    },
    {
        from: "priya",
        to: "neha",
        msg: "okay I will send it",
        created_at: new Date()
    },
    {
        from: "rahul",
        to: "neha",
        msg: "are you coming to class?",
        created_at: new Date()
    },
    {
        from: "neha",
        to: "rahul",
        msg: "yes, I will be there",
        created_at: new Date()
    },
    {
        from: "amit",
        to: "priya",
        msg: "please share the assignment",
        created_at: new Date()
    },
    {
        from: "priya",
        to: "amit",
        msg: "I will send it in the evening",
        created_at: new Date()
    }
];
Chat.insertMany(chatall);
