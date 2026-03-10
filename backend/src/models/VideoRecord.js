import mongoose from 'mongoose';

const videoRecordSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  publicId: { type: String, required: true },
  url: { type: String, required: true },
  title: { type: String, default: 'Untitled' },
  duration: { type: Number, default: 0 },
  order: { type: Number, default: 0 },
}, { timestamps: true });

videoRecordSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    ret.courseId = ret.courseId?.toString?.() ?? ret.courseId;
    ret.createdAt = ret.createdAt?.toISOString?.() ?? ret.createdAt;
    delete ret._id;
    delete ret.__v;
    delete ret.updatedAt;
    return ret;
  },
});

export default mongoose.model('VideoRecord', videoRecordSchema);
