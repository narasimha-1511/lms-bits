import mongoose from 'mongoose';

const enrollmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  enrolledAt: { type: Date, default: Date.now },
});

enrollmentSchema.index({ userId: 1, courseId: 1 }, { unique: true });

enrollmentSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    ret.userId = ret.userId?.toString?.() ?? ret.userId;
    ret.courseId = ret.courseId?.toString?.() ?? ret.courseId;
    ret.enrolledAt = ret.enrolledAt?.toISOString?.() ?? ret.enrolledAt;
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model('Enrollment', enrollmentSchema);
