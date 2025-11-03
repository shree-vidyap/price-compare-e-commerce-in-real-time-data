import mongoose from 'mongoose';

const sourceSchema = new mongoose.Schema(
  {
    source: String,
    title: String,
    price: Number,
    rating: Number,
    image: String,
    url: String
  },
  { _id: false }
);

const comparisonSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    shortId: { type: String, unique: true, index: true },
    title: { type: String, required: true },
    query: { type: String, required: true },
    results: [sourceSchema]
  },
  { timestamps: true }
);

export const Comparison = mongoose.model('Comparison', comparisonSchema);


