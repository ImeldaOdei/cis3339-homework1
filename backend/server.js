
const express = require('express');
const cors = require('cors');
const path = require('path');
const { MongoClient } = require('mongodb');

require('dotenv').config({
    path: path.join(__dirname, '.env')
});

const app = express();
app.use(cors());
app.use(express.json());

const client = new MongoClient(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000
});

let students, courses, enrollments;

// Handle errors from asynchronous endpoints
function handle(fn) {
    return async (req, res) => {
        try {
            await fn(req, res);
        } catch (error) {
            if (error.code === 11000) {
                return res.status(409).json({
                    error: 'Duplicate record already exists'
                });
            }

            console.error(error.message);
            res.status(500).json({
                error: 'Database or server error'
            });
        }
    };
}

function valid(value) {
    return typeof value === 'string' && value.trim() !== '';
}

// STUDENT MANAGEMENT

app.get('/api/students', handle(async (req, res) => {
    res.json(await students.find().toArray());
}));

app.post('/api/students', handle(async (req, res) => {
    const { name, id, phone, zip } = req.body;

    if (![name, id, phone, zip].every(valid)) {
        return res.status(400).json({
            error: 'All student fields are required'
        });
    }

    const student = {
        name: name.trim(),
        id: id.trim(),
        phone: phone.trim(),
        zip: zip.trim()
    };

    await students.insertOne(student);

    res.status(201).json({
        message: 'Student added successfully',
        student
    });
}));

app.get('/api/students/search', handle(async (req, res) => {
    const name = req.query.name;

    if (!valid(name)) {
        return res.status(400).json({
            error: 'Student name is required'
        });
    }

    const results = await students.find({
        name: name.trim()
    }).collation({ locale: 'en', strength: 2 }).toArray();

    if (!results.length) {
        return res.status(404).json({
            error: 'Student not found'
        });
    }

    res.json(results);
}));

app.delete('/api/students/:id', handle(async (req, res) => {
    const id = req.params.id;

    const result = await students.deleteOne({ id });

    if (!result.deletedCount) {
        return res.status(404).json({
            error: 'Student not found'
        });
    }

    await enrollments.deleteMany({ studentId: id });

    res.json({
        message: 'Student and related enrollments deleted'
    });
}));

// COURSE MANAGEMENT

app.get('/api/courses', handle(async (req, res) => {
    res.json(await courses.find().toArray());
}));

app.post('/api/courses', handle(async (req, res) => {
    const { courseId, courseName } = req.body;

    if (![courseId, courseName].every(valid)) {
        return res.status(400).json({
            error: 'Course ID and name are required'
        });
    }

    const course = {
        courseId: courseId.trim(),
        courseName: courseName.trim()
    };

    await courses.insertOne(course);

    res.status(201).json({
        message: 'Course added successfully',
        course
    });
}));

app.delete('/api/courses/:id', handle(async (req, res) => {
    const courseId = req.params.id;

    const result = await courses.deleteOne({ courseId });

    if (!result.deletedCount) {
        return res.status(404).json({
            error: 'Course not found'
        });
    }

    await enrollments.deleteMany({ courseId });

    res.json({
        message: 'Course and related enrollments deleted'
    });
}));

// ENROLLMENT MANAGEMENT

app.post('/api/enrollments', handle(async (req, res) => {
    const { studentId, courseId } = req.body;

    if (![studentId, courseId].every(valid)) {
        return res.status(400).json({
            error: 'Select a student and a course'
        });
    }

    const student = await students.findOne({ id: studentId });
    const course = await courses.findOne({ courseId });

    if (!student || !course) {
        return res.status(404).json({
            error: 'Student or course does not exist'
        });
    }

    await enrollments.insertOne({
        studentId,
        courseId
    });

    res.status(201).json({
        message: 'Student enrolled successfully'
    });
}));

app.get('/api/enrollments/:courseId', handle(async (req, res) => {
    const courseId = req.params.courseId;

    const course = await courses.findOne({ courseId });

    if (!course) {
        return res.status(404).json({
            error: 'Course not found'
        });
    }

    const records = await enrollments.find({
        courseId
    }).toArray();

    const studentIds = records.map(record => record.studentId);

    const roster = await students.find({
        id: { $in: studentIds }
    }).toArray();

    res.json(roster);
}));

// Handle unknown API routes
app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// SERVE VUE PRODUCTION BUILD

const dist = path.join(__dirname, '../frontend-vue/dist');

app.use(express.static(dist));

app.get(/^\/(students|courses|enrollments)?\/?$/, (req, res) => {
    res.sendFile(path.join(dist, 'index.html'));
});

// DATABASE INITIALIZATION

async function start() {
    try {
        await client.connect();

        const db = client.db();

        students = db.collection('students');
        courses = db.collection('courses');
        enrollments = db.collection('enrollments');

        // Automatically create indexes and prevent duplicates
        await students.createIndex({ id: 1 }, { unique: true });

        await courses.createIndex(
            { courseId: 1 },
            { unique: true }
        );

        await enrollments.createIndex(
            { studentId: 1, courseId: 1 },
            { unique: true }
        );

        console.log('Connected to MongoDB');

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        await client.close();
        process.exit(1);
    }
}

start();
