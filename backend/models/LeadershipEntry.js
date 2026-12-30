const mongoose = require('mongoose');

module.exports = mongoose.models.LeadershipEntry || mongoose.model('LeadershipEntry', new mongoose.Schema({
  _id: String,
  entry: { type: mongoose.Schema.Types.Mixed, required: true },
  sortOrder: { type: Number, required: true, default: 0 },
}, { timestamps: true }));
