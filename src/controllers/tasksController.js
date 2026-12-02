const tasksModel = require('../models/tasksModel');

function index(req,res) {
    tasksModel.getAllTasks((error, tasks) => {
        if (error) {
            return res.status(500).send(
                'Error retrieving tasks' + error
            );
        }
        res.render("pages/index", {tasks});
    });
}

function newForm(req,res) {
    res.render("pages/new");
}

function add(req,res) {
    const {title, description} = req.body;
    tasksModel.addTask(title, description, (error) => {
        if (error) {
            return res.status(500).send(
                'Error adding task: ' + error
            );
        }
        res.status(300).redirect("/");
    });
}

function deleteTask(req,res) {
    const id = req.params.id;
    tasksModel.deleteTask(id, (error) => {
        if (error) {
            return res.status(500).send(
                'Error deleting task: ' + error
            );
        }
        res.status(300).redirect("/");
    });
}

function editForm(req, res){
    tasksModel.getAllTasks((error, tasks) => {
        if (error) {
            return res.status(500).send(
                'Error retrieving tasks' + error
            );
        }
        res.render("pages/edit", { id: req.params.id, tasks: tasks});
    });
}

function edit(req, res) {
    const {title, description, status} = req.body;
    const id = req.params.id;
    tasksModel.editTask(id, title, description, status, (error) => {
        if (error) {
            return res.status(500).send(
                'Error editing task: ' + error
            );
        }
        res.status(300).redirect("/");
    });
}

module.exports = {index, newForm, add, deleteTask, editForm, edit}