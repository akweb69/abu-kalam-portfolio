import { ObjectId } from 'mongodb';
import { getOrConnectDB } from '../config/db.js';

const COLLECTION = 'savings_accounts';

// GET all savings accounts
export async function getSavingsAccounts(req, res) {
  try {
    const db = await getOrConnectDB();
    const items = await db
      .collection(COLLECTION)
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    res.json({ success: true, count: items.length, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// CREATE a new savings account (সঞ্চয়ী হিসাব তৈরি)
export async function createSavingsAccount(req, res) {
  try {
    const name = req.body.name?.trim();
    if (!name) {
      return res.status(400).json({ success: false, message: 'Savings account name is required' });
    }

    const durationDays = Math.max(1, Number(req.body.durationDays) || 30);
    const targetAmount = Math.max(0, Number(req.body.targetAmount) || 0);
    const startDate = req.body.startDate || new Date().toISOString().slice(0, 10);
    const initialDeposit = Math.max(0, Number(req.body.initialDeposit) || 0);

    const startMs = new Date(`${startDate}T00:00:00`).getTime();
    const endDate = !Number.isNaN(startMs)
      ? new Date(startMs + (durationDays - 1) * 86400000).toISOString().slice(0, 10)
      : '';

    const entries =
      initialDeposit > 0
        ? [
            {
              id: new ObjectId().toString(),
              type: 'deposit',
              amount: initialDeposit,
              date: startDate,
              note: 'Initial deposit',
            },
          ]
        : [];

    const doc = {
      name,
      bankType: req.body.bankType?.trim() || 'মাটির ব্যাংক',
      targetAmount,
      durationDays,
      startDate,
      endDate,
      note: req.body.note?.trim() || '',
      entries,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).insertOne(doc);

    res.status(201).json({
      success: true,
      data: { _id: result.insertedId, ...doc },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ADD a deposit or withdrawal entry
export async function addSavingsEntry(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid account ID' });
    }

    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Valid amount is required' });
    }

    const type = req.body.type === 'withdraw' ? 'withdraw' : 'deposit';
    const entry = {
      id: new ObjectId().toString(),
      type,
      amount,
      date: req.body.date || new Date().toISOString().slice(0, 10),
      note: req.body.note?.trim() || (type === 'deposit' ? 'Daily savings' : 'Withdrawal'),
    };

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $push: { entries: entry }, $set: { updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Savings account not found' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// DELETE an entry from a savings account
export async function deleteSavingsEntry(req, res) {
  try {
    const { id, entryId } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid account ID' });
    }

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $pull: { entries: { id: entryId } }, $set: { updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Savings account not found' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// DELETE a savings account
export async function deleteSavingsAccount(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid account ID' });
    }

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, message: 'Savings account not found' });
    }

    res.json({ success: true, message: 'Savings account deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
