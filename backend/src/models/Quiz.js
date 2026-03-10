import mongoose from 'mongoose';

const quizItemSchema = new mongoose.Schema({
  time: { type: Number, required: true },
  question: { type: String, required: true },
  options: { type: [String], required: true, validate: v => v.length === 4 },
  answer: { type: Number, required: true, min: 0, max: 3 },
});

const quizSchema = new mongoose.Schema({
  videoId: { type: String, required: true, unique: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  quizzes: [quizItemSchema],
}, { timestamps: true });

quizSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    ret.courseId = ret.courseId?.toString?.() ?? ret.courseId;
    delete ret._id;
    delete ret.__v;
    if (ret.quizzes) {
      ret.quizzes = ret.quizzes.map(q => {
        const obj = { ...q };
        obj.id = obj._id?.toString?.();
        delete obj._id;
        return obj;
      });
    }
    return ret;
  },
});

export default mongoose.model('Quiz', quizSchema);
