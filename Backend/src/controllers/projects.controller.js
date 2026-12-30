import { ObjectId } from 'mongodb';
import { getOrConnectDB } from '../config/db.js';

const COLLECTION = 'projects';

// GET all projects
export async function getProjects(req, res) {
  try {
    const db = await getOrConnectDB();
    const { category, featured } = req.query;
    const filter = {};

    if (category && category !== 'All') filter.category = category;
    if (featured !== undefined) filter.featured = featured === 'true';

    const projects = await db
      .collection(COLLECTION)
      .find(filter)
      .sort({ order: 1, createdAt: -1 })
      .toArray();

    res.json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// GET single project by ID
export async function getProjectById(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID format' });
    }

    const db = await getOrConnectDB();
    const project = await db.collection(COLLECTION).findOne({ _id: new ObjectId(id) });

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// CREATE new project
export async function createProject(req, res) {
  try {
    const {
      title,
      description,
      category,
      year,
      client,
      domain,
      order,
      metrics,
      challenge,
      solution,
      keyFeatures,
      tags,
      liveUrl,
      githubUrl,
      imageUrl,
      featured,
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Title and description are required' });
    }

    const db = await getOrConnectDB();
    const existingCount = await db.collection(COLLECTION).countDocuments();
    const parsedOrder = Number(order);
    const finalOrder = Number.isFinite(parsedOrder) && parsedOrder > 0 ? parsedOrder : existingCount + 1;

    const newProject = {
      order: finalOrder,
      index: String(finalOrder).padStart(2, '0'),
      title,
      description,
      category: category || 'E-Commerce',
      year: year || '2026',
      client: client || 'Global Enterprise Client',
      domain: domain || '',
      metrics: metrics || '+140% Performance Boost',
      challenge:
        challenge ||
        'Legacy architecture suffered from high latency, poor mobile conversion, and manual operational bottlenecks.',
      solution:
        solution ||
        'Engineered a high-throughput MERN stack platform with native MongoDB connection pooling, Three.js interactive visuals, and automated workflows.',
      keyFeatures: Array.isArray(keyFeatures)
        ? keyFeatures
        : keyFeatures
        ? keyFeatures.split(',').map((f) => f.trim()).filter(Boolean)
        : ['Real-Time Analytics Dashboard', 'Role-Based Access Control', 'Automated Payment & Webhook Sync'],
      tags: Array.isArray(tags)
        ? tags
        : tags
        ? tags.split(',').map((t) => t.trim()).filter(Boolean)
        : ['React 18', 'Node.js', 'MongoDB Native', 'Tailwind CSS'],
      liveUrl: liveUrl || '',
      githubUrl: githubUrl || 'https://github.com/akweb69',
      imageUrl:
        imageUrl ||
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1400&auto=format&fit=crop&q=80',
      featured: Boolean(featured),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection(COLLECTION).insertOne(newProject);

    res.status(201).json({
      success: true,
      message: 'Project created successfully in MongoDB Atlas',
      data: { _id: result.insertedId, ...newProject },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// UPDATE project
export async function updateProject(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID format' });
    }

    const updates = { ...req.body, updatedAt: new Date() };
    delete updates._id;

    if (updates.order !== undefined && updates.order !== '') {
      const parsedOrder = Number(updates.order);
      if (Number.isFinite(parsedOrder) && parsedOrder > 0) {
        updates.order = parsedOrder;
        updates.index = String(parsedOrder).padStart(2, '0');
      } else {
        delete updates.order;
      }
    }
    if (updates.tags && !Array.isArray(updates.tags)) {
      updates.tags = updates.tags.split(',').map((t) => t.trim()).filter(Boolean);
    }
    if (updates.keyFeatures && !Array.isArray(updates.keyFeatures)) {
      updates.keyFeatures = updates.keyFeatures.split(',').map((f) => f.trim()).filter(Boolean);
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

    res.json({ success: true, message: 'Project updated successfully', data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// DELETE project
export async function deleteProject(req, res) {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid project ID format' });
    }

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
