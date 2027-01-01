import { ObjectId } from 'mongodb';
import { getOrConnectDB } from '../config/db.js';

const COLLECTION = 'savings_accounts';

function generateRandomSavingsCards(targetAmount, durationDays) {
  const n = Math.max(1, Math.floor(durationDays));
  const total = Math.round(targetAmount);
  const minSum = 50 * n;
  const maxSum = 500 * n;

  if (total < minSum || total > maxSum) {
    throw new Error(
      `${n} দিনের জন্য লক্ষ্যমাত্রা অবশ্যই ৳${minSum.toLocaleString()} থেকে ৳${maxSum.toLocaleString()}-এর মধ্যে হতে হবে (প্রতি কার্ড ৳৫০–৳৫০০)।`
    );
  }

  // Start every card at 50 BDT
  const amounts = new Array(n).fill(50);
  let rem = total - minSum;

  // Prefer clean multiples of 10 first for realistic cash notes
  const step = rem % 10 === 0 ? 10 : 1;
  let guard = 0;
  while (rem > 0 && guard < 200000) {
    guard += 1;
    const idx = Math.floor(Math.random() * n);
    const room = 500 - amounts[idx];
    if (room <= 0) continue;

    if (step === 10 && rem >= 10 && room >= 10) {
      const maxSteps = Math.min(Math.floor(room / 10), Math.floor(rem / 10), 8);
      const add = (Math.floor(Math.random() * maxSteps) + 1) * 10;
      amounts[idx] += add;
      rem -= add;
    } else {
      const add = Math.min(room, rem, Math.floor(Math.random() * Math.min(room, rem)) + 1);
      amounts[idx] += add;
      rem -= add;
    }
  }

  // Fisher-Yates shuffle
  for (let i = amounts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [amounts[i], amounts[j]] = [amounts[j], amounts[i]];
  }

  return amounts.map((amount, idx) => ({
    id: new ObjectId().toString(),
    dayNumber: idx + 1,
    amount,
    completed: false,
    completedAt: null,
  }));
}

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

// CREATE a new savings account with random 50-500 BDT grid cards
export async function createSavingsAccount(req, res) {
  try {
    const name = req.body.name?.trim();
    if (!name) {
      return res.status(400).json({ success: false, message: 'হিসাবের নাম দিন' });
    }

    const durationDays = Math.max(1, Number(req.body.durationDays) || 30);
    const targetAmount = Number(req.body.targetAmount);
    if (!Number.isFinite(targetAmount) || targetAmount <= 0) {
      return res.status(400).json({ success: false, message: 'সঠিক সঞ্চয় লক্ষ্যমাত্রা (টাকা) দিন' });
    }

    let cards;
    try {
      cards = generateRandomSavingsCards(targetAmount, durationDays);
    } catch (err) {
      return res.status(400).json({ success: false, message: err.message });
    }

    const doc = {
      name,
      bankType: req.body.bankType?.trim() || 'মাটির ব্যাংক',
      targetAmount,
      durationDays,
      cards,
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

// SELECT / COMPLETE (or undo) a savings card with automatic date & time
export async function toggleSavingsCard(req, res) {
  try {
    const { id, cardId } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid account ID' });
    }

    const db = await getOrConnectDB();
    const existing = await db.collection(COLLECTION).findOne({ _id: new ObjectId(id) });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Savings account not found' });
    }

    const targetCard = (existing.cards || []).find((c) => c.id === cardId);
    if (!targetCard) {
      return res.status(404).json({ success: false, message: 'Savings card not found' });
    }

    const nextCompleted =
      req.body.completed !== undefined ? Boolean(req.body.completed) : !targetCard.completed;
    const completedAt = nextCompleted ? new Date().toISOString() : null;

    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id), 'cards.id': cardId },
      {
        $set: {
          'cards.$.completed': nextCompleted,
          'cards.$.completedAt': completedAt,
          updatedAt: new Date(),
        },
      },
      { returnDocument: 'after' }
    );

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
