const task = require("../schema/taskSchema");

const createTask = async (req, res)=>{
    const {label, description, startDate, deadline} = req.body;
    if (!label || !description) {
        return res.status(400).json({message: "label and description are required"})
    };
    if (new Date(startDate) > new Date(deadline)) {
        return res.status(400).json({message: "start date can't be after deadline"})
    }
    const User = req.user;
    try {
        const Task = new task({ ...req.body, userid: User._id });
        await Task.save();
        res.status(200).json(Task);
    } catch (error) {
        console.log(error)
        res.status(500).json({message: "internal server error"})
    }
}

const getAllTask = async (req, res)=>{
    try {
       const Task = await task.find();
       res.status(200).json(Task); 
    } catch (error) {
        console.log(error)
        res.status(500).json({message: "internal server error"})
    }
}

const getTask = async (req, res)=>{
    const {id} = req.params;

    try {
        const Task = await task.findById(id);
        if (!Task) {
            res.status(400).json({message: "task with this ID is not found"});
        }
        res.status(200).json(Task);
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "internal server error"})
    }
}

const updateTask = async (req, res)=>{
    const User = req.user;
    const {label, description} = req.body;
    const {id} = req.params;
    const Task = await task.findById(id, {label, description}, {new: true});
        if(!Task){
            res.status(400).json({message: "task with this ID not found"})
        }
    try {
        if (Task.userid !== User._id) {
            res.status(401).json({message: "you are not authorized to update this task"})
        }

        await Task.updateOne();
        res.status(200).json(Task);
    } catch (error) {
        
    }
}

const deleteTask = async ()=>{
    const User = req.user;
    const {id} = req.params;

    const Task = await task.findById(id);
    if (!Task) {
        res.status(400).json({message:"task with this ID not found"})
    };

    try {
       if (Task.userid !== User._id) {
        res.status(401).json({message: "you are not authorized to delete this task"})
       } 
       await Task.deleteOne();
       res.status(200).json(Task);
    } catch (error) {
        
    }
}
module.exports = {createTask, getAllTask, getTask, updateTask, deleteTask};