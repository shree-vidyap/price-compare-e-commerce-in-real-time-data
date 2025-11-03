import { nanoid } from 'nanoid';
import { Comparison } from '../models/Comparison.js';

export async function saveComparison(req, res, next) {
  try {
    const userId = req.user.id;
    const { title, query, results } = req.body;
    if (!title || !query || !Array.isArray(results)) {
      return res.status(400).json({ message: 'Invalid payload' });
    }

    const shortId = nanoid(8);
    const created = await Comparison.create({ userId, title, query, results, shortId });
    res.json({ id: created._id, shortId: created.shortId });
  } catch (err) {
    next(err);
  }
}

export async function getComparisons(req, res, next) {
  try {
    const userId = req.user.id;
    const items = await Comparison.find({ userId }).sort({ createdAt: -1 }).lean();
    res.json({ items });
  } catch (err) {
    next(err);
  }
}

export async function deleteComparison(req, res, next) {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    await Comparison.deleteOne({ _id: id, userId });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

export async function getShareByShortId(req, res, next) {
  try {
    const { shortId } = req.params;
    const item = await Comparison.findOne({ shortId }).lean();
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json({ item });
  } catch (err) {
    next(err);
  }
}


