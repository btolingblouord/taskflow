
const express = require("express");

const app = express();
const PORT = 3000;

// JSON verilerini okuyabilmek için
app.use(express.json());
// LOGGER MIDDLEWARE
app.use((req, res, next) => {
    const date = new Date().toISOString();

    console.log(`[${date}] ${req.method} ${req.url}`);

    next();
});

// Görevleri şimdilik bellekte tutuyoruz
let tasks = [];

// Görevlerin ID numarası
let nextId = 1;

// Ana sayfa
app.get("/", (req, res) => {
    res.send("TaskFlow API is running!");
});

// TÜM GÖREVLERİ LİSTELE
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// YENİ GÖREV EKLE
app.post("/tasks", (req, res) => {
    const { title, description, assignee, priority } = req.body;

    const newTask = {
        id: nextId++,
        title,
        description,
        assignee,
        priority,
        status: "pending",
        createdAt: new Date()
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Task created successfully!",
        task: newTask
    });
});
// ID NUMARASINA GÖRE GÖREV GETİR
app.get("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found!"
        });
    }

    res.json(task);
});
// GÖREV GÜNCELLE
app.put("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found!"
        });
    }

    const { title, description, assignee, priority, status } = req.body;

    task.title = title ?? task.title;
    task.description = description ?? task.description;
    task.assignee = assignee ?? task.assignee;
    task.priority = priority ?? task.priority;
    task.status = status ?? task.status;

    res.json({
        message: "Task updated successfully!",
        task: task
    });
});
// GÖREV SİL
app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found!"
        });
    }

    tasks.splice(index, 1);

    res.json({
        message: "Task deleted successfully!"
    });
});
// Sunucuyu başlat
app.listen(PORT, () => {
    console.log(`TaskFlow server is running on port ${PORT}`);
});
