const mongoose = require('mongoose');
const { Schema } = mongoose;

const required = (label) => [true, `${label} is required`];

const Student = mongoose.model('Student', new Schema({
  name: { type: String, required: required('Name'), trim: true },
  studentId: { type: String, required: required('Student ID'), trim: true, unique: true },
  phone: { type: String, required: required('Phone'), trim: true },
  zip: {
    type: String, required: required('ZIP code'), trim: true,
    match: [/^\d{5}(-\d{4})?$/, 'ZIP code must be 5 digits (or ZIP+4)'],
  },
}, { timestamps: true }));

const Course = mongoose.model('Course', new Schema({
  courseId: { type: String, required: required('Course ID'), trim: true, unique: true },
  name: { type: String, required: required('Course name'), trim: true },
}, { timestamps: true }));

const enrollmentSchema = new Schema({
  student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
  course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
}, { timestamps: true });
enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });
const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

module.exports = { Student, Course, Enrollment };
