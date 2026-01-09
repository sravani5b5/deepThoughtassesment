const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const collection = () => getDB().collection("events");

// GET event by id
exports.getEventById = async (req, res) => {
  const event = await collection().findOne({
    _id: new ObjectId(req.params.id),
  });

  if (!event) return res.status(404).json({ message: "Event not found" });
  res.json(event);
};

// GET events with pagination & filter
exports.getEvents = async (req, res) => {
  const { type, limit = 10, page = 1 } = req.query;

  const query = type ? { type } : {};
  const skip = (page - 1) * limit;

  const events = await collection()
    .find(query)
    .skip(Number(skip))
    .limit(Number(limit))
    .toArray();

  res.json({
    page: Number(page),
    limit: Number(limit),
    count: events.length,
    data: events,
  });
};

// CREATE event
exports.createEvent = async (req, res) => {
  const result = await collection().insertOne({
    ...req.body,
    createdAt: new Date(),
  });

  res.status(201).json({
    message: "Event created",
    id: result.insertedId,
  });
};

// UPDATE event
exports.updateEvent = async (req, res) => {
  const result = await collection().updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: req.body }
  );

  if (!result.matchedCount)
    return res.status(404).json({ message: "Event not found" });

  res.json({ message: "Event updated" });
};

// DELETE event
exports.deleteEvent = async (req, res) => {
  const result = await collection().deleteOne({
    _id: new ObjectId(req.params.id),
  });

  if (!result.deletedCount)
    return res.status(404).json({ message: "Event not found" });

  res.json({ message: "Event deleted" });
};