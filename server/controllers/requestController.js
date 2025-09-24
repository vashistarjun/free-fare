const Request = require("../models/Request");
const Item = require("../models/Item");

exports.createRequest = async (req, res, next) => {
  try {
    const { itemId } = req.body;
    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (item.status !== "approved") {
      return res.status(400).json({ message: "Item is not yet verified/approved by admin" });
    }
    if (item.taken) {
      return res.status(400).json({ message: "Item already taken" });
    }

    const existingRequest = await Request.findOne({
      item: itemId,
      requester: req.user._id,
    });
    if (existingRequest) {
      return res.status(400).json({ message: "You have already requested this item" });
    }

    const request = await Request.create({
      item: itemId,
      requester: req.user._id,
    });

    res.status(201).json(request);
  } catch (err) {
    next(err);
  }
};

exports.updateRequest = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const request = await Request.findById(id).populate("item");
    if (!request) return res.status(404).json({ message: "Request not found" });

    if (req.user.role !== "admin" && request.item.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this request" });
    }
     if (status === "approved" && request.item.taken) {
      return res.status(400).json({ message: "Item is already taken" });
    }
    request.status = status;
    if (status === "approved") {
    request.item.taken = true;
    await request.item.save();
    await Request.updateMany(
        { item: request.item._id, _id: { $ne: request._id }, status: "pending" },
        { status: "rejected" }
      );
    }

    await request.save();

    res.json(request);
  } catch (err) {
    next(err);
  }
};
exports.getMyRequests = async (req, res) => {
  const requests = await Request.find({ requester: req.user._id })
    .populate({
      path: "item",
      populate: { path: "user", select: "name" }, // populate owner's name
    })
    .populate("requester", "name");
  res.json(requests);
};

exports.getReceivedRequests = async (req, res) => {
  const requests = await Request.find()
    .populate({
      path: "item",
      populate: { path: "user", select: "name" }, // populate owner's name
    })
    .populate("requester", "name");

  const myRequests = requests.filter(
    (r) => r.item.user._id.toString() === req.user._id.toString()
  );
  res.json(myRequests);
};

exports.cancelRequest = async (req, res) => {
  const request = await Request.findById(req.params.id);
  if (!request) return res.status(404).json({ message: "Request not found" });
  if (request.requester.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not authorized" });
  }
  if (req.user.role !== "admin" && request.status !== "pending") {
    return res.status(400).json({ message: "Cannot cancel request after it is approved/rejected" });
  }

  await request.deleteOne();
  res.json({ message: "Request deleted" });
};
