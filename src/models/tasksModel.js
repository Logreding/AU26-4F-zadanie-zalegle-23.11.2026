const db = require('../data/connection');

function getAllTasks(callback) {
    db.query('SELECT * FROM tasks', callback);
}

function addTask(title, description, callback) {
    const query = 'INSERT INTO tasks (title, description, status) VALUES (?, ?, "do zrobienia")';
    db.query(query, [title, description], callback);
}

function deleteTask(id, callback) {
    db.query(`DELETE FROM tasks WHERE id=${id}`, callback);
}

function editTask (id, title, description, status, callback) {
    const query = "UPDATE tasks SET title=?, description=?, status=? WHERE id=?";
    db.query(query, [title, description, status, id], callback);
}
module.exports = { getAllTasks, addTask, deleteTask, editTask};