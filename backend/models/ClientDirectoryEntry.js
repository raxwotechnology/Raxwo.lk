const mongoose = require('mongoose');

const clientDirectoryEntrySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  photo: { type: mongoose.Schema.Types.Mixed, default: null },
  hidden: { type: Boolean, default: false },
  sortOrder: { type: Number, required: true, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('ClientDirectoryEntry', clientDirectoryEntrySchema);
