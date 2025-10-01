import mongoose from "mongoose";


const taskSchema = new mongoose.Schema({
title: { type: String, required: true },
description: { type: String },
dueDate: { type: Date },
status: { type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' },
priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' , lowercase: true},
createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
assignedTo: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User'
  }
}, { timestamps: true });


const Task = mongoose.model('Task', taskSchema);
export default Task;


