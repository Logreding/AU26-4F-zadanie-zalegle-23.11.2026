const tasksModel = require('../models/tasksModel');

async function index(req,res) {
    const tasks = await tasksModel.getAllTasks();
    res.render('pages/index', { tasks });
}

function newForm(req,res) {
    res.render("pages/new");
}

async function add(req,res) {
    const {title, description} = req.body;
    await tasksModel.addTask(title, description);
    res.redirect('/');
}

async function deleteTask(req,res) {
    const id = req.params.id;
    await tasksModel.deleteTask(id);
    res.redirect('/');
}

async function editForm(req, res){
    const task = await tasksModel.getTaskById(req.params.id);
    res.render('pages/edit', { task });
}

async function edit(req, res) {
    const {title, description, status} = req.body;
    await tasksModel.editTask(req.params.id, title, description, status);
    res.redirect('/');
}

module.exports = {index, newForm, add, deleteTask, editForm, edit}