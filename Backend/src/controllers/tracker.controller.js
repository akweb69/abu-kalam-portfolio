import { ObjectId } from 'mongodb';
import { getOrConnectDB } from '../config/db.js';

const COLLECTION = 'work_tracker';

function normalizeRequirements(reqs) {
  if (!Array.isArray(reqs)) return [];
  return reqs
    .map((r, idx) => {
      if (typeof r === 'string') {
        const text = r.trim();
        return text ? { id: `req-${Date.now()}-${idx}`, text, done: false } : null;
      }
      if (r && typeof r === 'object' && r.text?.trim()) {
        return {
          id: r.id || `req-${Date.now()}-${idx}`,
          text: r.text.trim(),
          done: Boolean(r.done),
        };
      }
      return null;
    })
    .filter(Boolean);
}

// GET all tracked client projects
export async function getTrackedProjects(req, res) {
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

// CREATE new tracked client project
export async function createTrackedProject(req, res) {
  try {
    const {
      projectName,
      clientName,
      clientContact,
      status,
      currency,
      totalAmount,
      initialPayment,
      paymentMethod,
      startDate,
      deadline,
      requirements,
      notes,
    } = req.body;

    if (!projectName?.trim() || !clientName?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Project name and client name are required',
      });
    }

    const parsedTotal = Math.max(0, Number(totalAmount) || 0);
    const parsedInitial = Math.max(0, Number(initialPayment) || 0);
    const todayStr = new Date().toISOString().slice(0, 10);

    const payments =
      parsedInitial > 0
        ? [
            {
              id: new ObjectId().toString(),
              amount: parsedInitial,
              date: startDate || todayStr,
              method: paymentMethod || 'Bank / bKash',
              note: 'Initial advance payment',
            },
          ]
        : [];

    const updates = [
      {
        id: new ObjectId().toString(),
        date: startDate || todayStr,
        title: 'Project Onboarded',
        note: `Started project for ${clientName.trim()}.`,
      },
    ];

    const doc = {
      projectName: projectName.trim(),
      clientName: clientName.trim(),
      clientContact: clientContact ? clientContact.trim() : '',
      status: status || 'In Progress',
      currency: currency || 'BDT',
      totalAmount: parsedTotal,
      startDate: startDate || todayStr,
      deadline: deadline || '',
      requirements: normalizeRequirements(requirements),
      payments,
      updates,
      notes: notes ? notes.trim() : '',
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

// UPDATE tracked project details / status / requirements
export async function updateTrackedProject(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const updates = { ...req.body, updatedAt: new Date() };
    delete updates._id;

    if (updates.totalAmount !== undefined) {
      updates.totalAmount = Math.max(0, Number(updates.totalAmount) || 0);
    }
    if (updates.requirements !== undefined) {
      updates.requirements = normalizeRequirements(updates.requirements);
    }

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updates },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ADD a payment entry
export async function addPayment(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Valid payment amount is required' });
    }

    const payment = {
      id: new ObjectId().toString(),
      title: req.body.title?.trim() || 'Installment Payment',
      amount,
      date: req.body.date || new Date().toISOString().slice(0, 10),
      time: req.body.time?.trim() || '',
      method: req.body.method?.trim() || 'bKash',
      paymentNumber: req.body.paymentNumber?.trim() || '',
      note: req.body.note?.trim() || '',
    };

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $push: { payments: payment }, $set: { updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// UPDATE a payment entry
export async function updatePayment(req, res) {
  try {
    const { id, paymentId } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const db = await getOrConnectDB();
    const existing = await db.collection(COLLECTION).findOne({ _id: new ObjectId(id) });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const target = (existing.payments || []).find((p) => p.id === paymentId);
    if (!target) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    const amount = req.body.amount !== undefined ? Number(req.body.amount) : Number(target.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Valid payment amount is required' });
    }

    const updatedPayment = {
      ...target,
      title: req.body.title !== undefined ? req.body.title.trim() : target.title,
      amount,
      date: req.body.date !== undefined ? req.body.date : target.date,
      time: req.body.time !== undefined ? req.body.time.trim() : (target.time || ''),
      method: req.body.method !== undefined ? (req.body.method.trim() || 'bKash') : (target.method || 'bKash'),
      paymentNumber: req.body.paymentNumber !== undefined ? req.body.paymentNumber.trim() : (target.paymentNumber || ''),
      note: req.body.note !== undefined ? req.body.note.trim() : (target.note || ''),
    };

    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id), 'payments.id': paymentId },
      { $set: { 'payments.$': updatedPayment, updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// DELETE a payment entry
export async function deletePayment(req, res) {
  try {
    const { id, paymentId } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $pull: { payments: { id: paymentId } }, $set: { updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ADD a work update entry
export async function addWorkUpdate(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const title = req.body.title?.trim();
    if (!title) {
      return res.status(400).json({ success: false, message: 'Update title is required' });
    }

    const entry = {
      id: new ObjectId().toString(),
      date: req.body.date || new Date().toISOString().slice(0, 10),
      title,
      note: req.body.note?.trim() || '',
    };

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $push: { updates: entry }, $set: { updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// DELETE a work update entry
export async function deleteWorkUpdate(req, res) {
  try {
    const { id, updateId } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $pull: { updates: { id: updateId } }, $set: { updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ADD an additional budget revision entry
export async function addBudgetAddition(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Valid additional budget amount is required' });
    }

    const reason = req.body.reason?.trim();
    if (!reason) {
      return res.status(400).json({ success: false, message: 'Reason or details for budget addition is required' });
    }

    const entry = {
      id: new ObjectId().toString(),
      amount,
      reason,
      date: req.body.date || new Date().toISOString().slice(0, 10),
    };

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      {
        $push: { budgetAdditions: entry },
        $inc: { totalAmount: amount },
        $set: { updatedAt: new Date() },
      },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// DELETE an additional budget revision entry
export async function deleteBudgetAddition(req, res) {
  try {
    const { id, additionId } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const db = await getOrConnectDB();
    const existing = await db.collection(COLLECTION).findOne({ _id: new ObjectId(id) });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const target = (existing.budgetAdditions || []).find((b) => b.id === additionId);
    if (!target) {
      return res.status(404).json({ success: false, message: 'Budget addition not found' });
    }

    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      {
        $pull: { budgetAdditions: { id: additionId } },
        $inc: { totalAmount: -Number(target.amount || 0) },
        $set: { updatedAt: new Date() },
      },
      { returnDocument: 'after' }
    );

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ADD a project expense entry
export async function addExpense(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Valid expense amount is required' });
    }

    const title = req.body.title?.trim();
    if (!title) {
      return res.status(400).json({ success: false, message: 'Expense reason/title is required' });
    }

    const entry = {
      id: new ObjectId().toString(),
      title,
      amount,
      date: req.body.date || new Date().toISOString().slice(0, 10),
      category: req.body.category?.trim() || 'Other',
      note: req.body.note?.trim() || '',
    };

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $push: { expenses: entry }, $set: { updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// DELETE a project expense entry
export async function deleteExpense(req, res) {
  try {
    const { id, expenseId } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $pull: { expenses: { id: expenseId } }, $set: { updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// DELETE tracked project
export async function deleteTrackedProject(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID' });
    }

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, message: 'Tracked project deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
