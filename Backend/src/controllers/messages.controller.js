import { ObjectId } from 'mongodb';
import { getOrConnectDB } from '../config/db.js';

const COLLECTION = 'messages';

// GET all contact messages / client leads
export async function getMessages(req, res) {
  try {
    const db = await getOrConnectDB();
    const messages = await db
      .collection(COLLECTION)
      .find()
      .sort({ createdAt: -1 })
      .toArray();

    res.json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// CREATE new message / project inquiry (Contact Form submission)
export async function createMessage(req, res) {
  try {
    const {
      name,
      email,
      phone,
      company,
      budget,
      timeline,
      projectTitle,
      projectCategory,
      subject,
      message,
    } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required fields',
      });
    }

    const newMessage = {
      name: name.trim(),
      email: email.trim(),
      phone: phone ? phone.trim() : '',
      company: company ? company.trim() : '',
      budget: budget || 'Flexible / To Be Discussed',
      timeline: timeline || '1 - 3 Months',
      projectTitle: projectTitle || '',
      projectCategory: projectCategory || 'General Inquiry',
      subject:
        subject ||
        (projectTitle ? `Project Inquiry: ${projectTitle}` : 'Portfolio Project Inquiry'),
      message: message.trim(),
      status: 'New',
      read: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).insertOne(newMessage);

    res.status(201).json({
      success: true,
      message: 'Your inquiry has been submitted directly to our database!',
      data: { _id: result.insertedId, ...newMessage },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// UPDATE message status / read flag (Admin management)
export async function updateMessage(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid message ID' });
    }

    const { status, read, adminNotes } = req.body;
    const updates = { updatedAt: new Date() };
    if (status !== undefined) updates.status = status;
    if (read !== undefined) updates.read = Boolean(read);
    if (adminNotes !== undefined) updates.adminNotes = adminNotes;

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updates },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }

    res.json({
      success: true,
      message: 'Inquiry updated successfully',
      data: result,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// DELETE a message
export async function deleteMessage(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid message ID' });
    }

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }

    res.json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
