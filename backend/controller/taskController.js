import Task from '../models/Task.js'
import User from '../models/User.js';
import mongoose from 'mongoose';

// Create task
export const createTask = async (req, res) => {
    try {
        const { title, description, dueDate, priority, assignedTo } = req.body;
        const task = await Task.create({
            title,
            description,
            dueDate: dueDate || null,
            priority: priority || 'medium',
            assignedTo: assignedTo || null,
            createdBy: req.user.id
        });
        res.json(task);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
}

export const getAllTask = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 3; 
    const skip = (page - 1) * limit;

    const currentUser = req.user;
console.log(currentUser);

    let filter = {};
    
    if (!currentUser.isAdmin) {
      filter = { assignedTo: currentUser.id };
    }
    console.log(filter);
    

    const tasks = await Task.find(filter)
      .populate('createdBy', 'name email')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalTasks = await Task.countDocuments(filter);
    const totalPages = Math.ceil(totalTasks / limit);

    res.json({
      tasks,
      totalPages,
      currentPage: page,
      totalTasks
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single task
export const getTask = async (req, res) => {
    const task = await Task.findById(req.params.id).populate('assignedTo', 'name email');
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
}


// Update task
export const updateTask = async (req, res) => {
    try {
        const { title, description, dueDate, priority, status, assignedTo } = req.body;
        const updates = { title, description, dueDate, priority, status, assignedTo };

        const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true });
        if (!task) return res.status(404).json({ message: 'Task not found' });

        res.json(task);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
}

// Assign task to user
export const assignTask = async (req, res) => {
    try {
        const { assignedTo } = req.body;
        const taskId = req.params.id;
        console.log(taskId);


        // Validate task ID
        if (!mongoose.Types.ObjectId.isValid(taskId)) {
            return res.status(400).json({ message: 'Invalid task ID' });
        }
        if (assignedTo && !mongoose.Types.ObjectId.isValid(assignedTo)) {
            return res.status(400).json({ message: 'Invalid user ID' });
        }

        if (assignedTo) {
            const user = await User.findById(assignedTo);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
        }

        const task = await Task.findByIdAndUpdate(
            taskId,
            { assignedTo: assignedTo || null }, // Allow null to unassign
            { new: true }
        ).populate('assignedTo', 'name email'); // Populate assigned user details

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json({
            message: assignedTo ? 'Task assigned successfully' : 'Task unassigned successfully',
            task
        });

    } catch (err) {
        console.error('Error assigning task:', err);
        res.status(500).json({ message: 'Server error' });
    }
}



// Delete taske
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });

        if (task.createdBy.toString() !== req.user.id && !req.user.isAdmin) {
            return res.status(403).json({ message: 'Not allowed' });
        }

        await task.deleteOne();
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        console.error('Error deleting task:', error.message);
        res.status(500).json({ message: 'Server error' });
    }
}
