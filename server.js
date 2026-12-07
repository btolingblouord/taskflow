
const express = require("express");

const app = express();
const PORT = 3000;

// LOGGER MIDDLEWARE
app.use((req, res, next) => {
    const date = new Date().toISOString();
    console.log(`[${date}] ${req.method} ${req.url}`);
    next();
});

// JSON verilerini okuyabilmek için
app.use(express.json());

// VALIDATION MIDDLEWARE
function validateTask(req, res, next) {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({
            message: "Valid request body is required!"
        });
    }

    const { title, description, assignee, priority, status } = req.body;
    const isCreate = req.method === "POST";

    if (isCreate || title !== undefined) {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Title is required!"
            });
        }
    }

    if (isCreate || description !== undefined) {
        if (typeof description !== "string" || !description.trim()) {
            return res.status(400).json({
                message: "Description is required!"
            });
        }
    }

    if (isCreate || assignee !== undefined) {
        if (typeof assignee !== "string" || !assignee.trim()) {
            return res.status(400).json({
                message: "Assignee is required!"
            });
        }
    }

    if (isCreate || priority !== undefined) {
        if (!["low", "medium", "high"].includes(priority)) {
            return res.status(400).json({
                message: "Priority must be low, medium or high!"
            });
        }
    }

    if (status !== undefined) {
        if (!["pending", "completed"].includes(status)) {
            return res.status(400).json({
                message: "Status must be pending or completed!"
            });
        }

        if (isCreate && status !== "pending") {
            return res.status(400).json({
                message: "New tasks must have pending status!"
            });
        }
    }

    if (
        !isCreate &&
        [title, description, assignee, priority, status]
            .every(value => value === undefined)
    ) {
        return res.status(400).json({
            message: "At least one task field is required!"
        });
    }

    next();
}

// Görevleri bellekte tutuyoruz
let tasks = [];

// Görevlerin ID numarası
let nextId = 1;

// ANA SAYFA
app.get("/", (req, res) => {
    res.send("TaskFlow API is running!");
});

// GÖREVLERİ LİSTELE, FİLTRELE, SIRALA VE SAYFALA
app.get("/tasks", (req, res) => {
    const { status, priority, page, limit, sort } = req.query;

    let filteredTasks = [...tasks];

    // Duruma göre filtreleme
    if (status !== undefined) {
        if (!["pending", "completed"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status!"
            });
        }

        filteredTasks = filteredTasks.filter(
            task => task.status === status
        );
    }

    // Önceliğe göre filtreleme
    if (priority !== undefined) {
        if (!["low", "medium", "high"].includes(priority)) {
            return res.status(400).json({
                message: "Invalid priority!"
            });
        }

        filteredTasks = filteredTasks.filter(
            task => task.priority === priority
        );
    }

    // Oluşturulma tarihine göre sıralama
    if (sort !== undefined) {
        if (sort !== "createdAt") {
            return res.status(400).json({
                message: "Invalid sort field!"
            });
        }

        filteredTasks.sort(
            (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
        );
    }

    // Sayfalama
    if (page !== undefined || limit !== undefined) {
        const currentPage = Number(page ?? 1);
        const pageLimit = Number(limit ?? 10);

        if (
            (page !== undefined && typeof page !== "string") ||
            (limit !== undefined && typeof limit !== "string") ||
            !Number.isSafeInteger(currentPage) ||
            !Number.isSafeInteger(pageLimit) ||
            currentPage < 1 ||
            pageLimit < 1
        ) {
            return res.status(400).json({
                message: "Invalid page or limit!"
            });
        }

        const startIndex = (currentPage - 1) * pageLimit;
        const endIndex = startIndex + pageLimit;

        return res.json({
            totalTasks: filteredTasks.length,
            currentPage: currentPage,
            totalPages: Math.ceil(filteredTasks.length / pageLimit),
            tasks: filteredTasks.slice(startIndex, endIndex)
        });
    }

    res.json(filteredTasks);
});

// YENİ GÖREV EKLE
app.post("/tasks", validateTask, (req, res) => {
    const { title, description, assignee, priority } = req.body;

    const newTask = {
        id: nextId++,
        title: title.trim(),
        description: description.trim(),
        assignee: assignee.trim(),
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

// GÖREV ARAMA
app.get("/tasks/search", (req, res) => {
    const { keyword } = req.query;

    if (typeof keyword !== "string" || !keyword.trim()) {
        return res.status(400).json({
            message: "Search keyword is required!"
        });
    }

    const searchTerm = keyword.trim().toLowerCase();

    const results = tasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm) ||
        task.description.toLowerCase().includes(searchTerm)
    );

    res.json(results);
});

// KULLANICI BAZLI GÖREV LİSTELEME
app.get("/tasks/assignee/:name", (req, res) => {
    const name = req.params.name.trim().toLowerCase();

    const results = tasks.filter(task =>
        task.assignee.toLowerCase() === name
    );

    res.json(results);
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
app.put("/tasks/:id", validateTask, (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found!"
        });
    }

    const { title, description, assignee, priority, status } = req.body;

    task.title = title?.trim() ?? task.title;
    task.description = description?.trim() ?? task.description;
    task.assignee = assignee?.trim() ?? task.assignee;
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

// TAMAMLANAN GÖREVLER RAPORU
app.get("/reports/completed", (req, res) => {
    const completedTasks = tasks.filter(
        task => task.status === "completed"
    );

    res.json({
        totalCompleted: completedTasks.length,
        tasks: completedTasks
    });
});

// BEKLEYEN GÖREVLER RAPORU
app.get("/reports/pending", (req, res) => {
    const pendingTasks = tasks.filter(
        task => task.status === "pending"
    );

    res.json({
        totalPending: pendingTasks.length,
        tasks: pendingTasks
    });
});

// GENEL GÖREV RAPORU
app.get("/reports/summary", (req, res) => {
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        task => task.status === "completed"
    ).length;

    const pendingTasks = tasks.filter(
        task => task.status === "pending"
    ).length;

    const completionRate = totalTasks === 0
        ? 0
        : Number(((completedTasks / totalTasks) * 100).toFixed(2));

    res.json({
        totalTasks,
        completedTasks,
        pendingTasks,
        completionRate,
        priorities: {
            low: tasks.filter(task => task.priority === "low").length,
            medium: tasks.filter(task => task.priority === "medium").length,
            high: tasks.filter(task => task.priority === "high").length
        }
    });
});

// HATALI JSON VERİLERİNİ YAKALA
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON format!"
        });
    }

    next(err);
});

// SUNUCUYU BAŞLAT
app.listen(PORT, () => {
    console.log(`TaskFlow server is running on port ${PORT}`);
});
