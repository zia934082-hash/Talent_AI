import Message from "../models/Message.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getMyMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find({
    $or: [{ sender: req.user._id }, { receiver: req.user._id }],
  })
    .populate("sender", "name email role")
    .populate("receiver", "name email role")
    .sort({ createdAt: -1 });

  res.json({ success: true, messages });
});

export const sendMessage = asyncHandler(async (req, res) => {
  const { receiver, content } = req.body;

  if (!receiver || !content) {
    res.status(400);
    throw new Error("Receiver and content are required");
  }

  const message = await Message.create({
    sender: req.user._id,
    receiver,
    content,
  });

  res.status(201).json({ success: true, message });
});