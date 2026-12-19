const express = require('express');
const { pool } = require('../db');

const router = express.Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateStudent(body) {
  const { name, email, age, course } = body;
  if (!name || !email || age === undefined || !course) {
    return 'name, email, age and course are required';
  }
  if (!EMAIL_REGEX.test(email)) return 'Invalid email format';
  if (!Number.isInteger(Number(age)) || Number(age) < 1 || Number(age) > 120) {
    return 'age must be a valid number between 1 and 120';
  }
  return null;
}

// CREATE - Register a student
router.post('/', async (req, res, next) => {
  const error = validateStudent(req.body);
  if (error) return res.status(400).json({ success: false, message: error });

  const { name, email, age, course } = req.body;
  try {
    const [result] = await pool.execute(
      'INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)',
      [name.trim(), email.trim(), Number(age), course.trim()]
    );
    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      data: { id: result.insertId, name, email, age: Number(age), course },
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ success: false, message: 'Email already exists' });
    }
    next(err);
  }
});

// READ - Get all students
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM students ORDER BY id');
    res.status(200).json({ success: true, count: rows.length, data: rows });
  } catch (err) {
    next(err);
  }
});

// READ - Get one student by id
router.get('/:id', async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(200).json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
});

// UPDATE - Update a student
router.put('/:id', async (req, res, next) => {
  const error = validateStudent(req.body);
  if (error) return res.status(400).json({ success: false, message: error });

  const { name, email, age, course } = req.body;
  try {
    const [result] = await pool.execute(
      'UPDATE students SET name = ?, email = ?, age = ?, course = ? WHERE id = ?',
      [name.trim(), email.trim(), Number(age), course.trim(), req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: { id: Number(req.params.id), name, email, age: Number(age), course },
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ success: false, message: 'Email already exists' });
    }
    next(err);
  }
});

// DELETE - Delete a student
router.delete('/:id', async (req, res, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(200).json({ success: true, message: 'Student deleted successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
