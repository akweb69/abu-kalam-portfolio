import { ObjectId } from 'mongodb';
import { getOrConnectDB } from '../config/db.js';

const COLLECTION = 'skills';

export async function getSkills(req, res) {
  try {
    const db = await getOrConnectDB();
    const skills = await db.collection(COLLECTION).find().sort({ category: 1, name: 1 }).toArray();
    res.json({ success: true, count: skills.length, data: skills });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function createSkill(req, res) {
  try {
    const { name, category, proficiency, icon } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Skill name is required' });
    }

    const newSkill = {
      name,
      category: category || 'Frontend',
      proficiency: Number(proficiency) || 85,
      icon: icon || '',
      createdAt: new Date(),
    };

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).insertOne(newSkill);
    res.status(201).json({
      success: true,
      message: 'Skill added',
      data: { _id: result.insertedId, ...newSkill },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteSkill(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid skill ID' });
    }

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, message: 'Skill not found' });
    }
    res.json({ success: true, message: 'Skill deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
