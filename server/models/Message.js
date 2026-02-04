import mongoose, { Types } from "mongoose";

// yaha you basically build schema which you want in a db and this one message waala schema

const messageSchema = new mongoose.Schema({
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    receiverId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String },
    image: { type: String },
    seen: { type: Boolean, default: false }
}, { timestamps: true })

const Message = mongoose.model("Message", messageSchema)

export default Message;