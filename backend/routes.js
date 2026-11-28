const express = require('express');
const { Student, Course, Enrollment } = require('./models');

const router = express.Router();
const httpError = (status, message) => Object.assign(new Error(message), { status });
const checkId = (id) => {
  if (!/^[a-f\d]{24}$/i.test(String(id))) throw httpError(400, 'Invalid id');
  return id;
};
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// ---- Students ----
router.get('/students', async (req, res) => {
  const q = String(req.query.search || '').trim();
  const filter = q ? { $or: [{ name: new RegExp(escapeRegex(q), 'i') }, { studentId: q }] } : {};
  res.json(await Student.find(filter).sort({ name: 1 }));
});

router.post('/students', async (req, res) => {
  const { name, studentId, phone, zip } = req.body ?? {};
  const student = await Student.create({ name, studentId, phone, zip });
  res.status(201).json(student);
});

router.delete('/students/:id', async (req, res) => {
  const id = checkId(req.params.id);
  const student = await Student.findByIdAndDelete(id);
  if (!student) throw httpError(404, 'Student not found');
  await Enrollment.deleteMany({ student: id });
  res.json({ message: 'Student deleted', student });
});

// ---- Courses ----
router.get('/courses', async (req, res) => {
  res.json(await Course.find().sort({ courseId: 1 }));
});

router.post('/courses', async (req, res) => {
  const { courseId, name } = req.body ?? {};
  res.status(201).json(await Course.create({ courseId, name }));
});

router.delete('/courses/:id', async (req, res) => {
  const id = checkId(req.params.id);
  const course = await Course.findByIdAndDelete(id);
  if (!course) throw httpError(404, 'Course not found');
  await Enrollment.deleteMany({ course: id });
  res.json({ message: 'Course deleted', course });
});

// ---- Enrollments ----
router.get('/enrollments', async (req, res) => {
  const filter = req.query.course ? { course: checkId(req.query.course) } : {};
  const list = await Enrollment.find(filter).populate('student').populate('course');
  res.json(list.filter((e) => e.student && e.course));
});

router.post('/enrollments', async (req, res) => {
  const { studentId, courseId } = req.body ?? {};
  if (!studentId || !courseId) throw httpError(400, 'Select both a student and a course');
  checkId(studentId); checkId(courseId);
  const [student, course] = await Promise.all([Student.findById(studentId), Course.findById(courseId)]);
  if (!student) throw httpError(404, 'Student not found');
  if (!course) throw httpError(404, 'Course not found');
  const enrollment = await Enrollment.create({ student: studentId, course: courseId });
  res.status(201).json(enrollment);
});

router.delete('/enrollments/:id', async (req, res) => {
  const found = await Enrollment.findByIdAndDelete(checkId(req.params.id));
  if (!found) throw httpError(404, 'Enrollment not found');
  res.json({ message: 'Enrollment removed' });
});

router.use((req, res) => res.status(404).json({ error: 'Endpoint not found' }));

module.exports = router;
