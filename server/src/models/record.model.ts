import mongoose, { Document, Schema } from 'mongoose';

export interface IRecord extends Document {
  userId: string;
  title: string;
  category: string;
  status: 'pending' | 'verified' | 'rejected';
  details: string;
  verifiedAt: Date | null;
  createdAt: Date;
}

const recordSchema = new Schema<IRecord>(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Employment',
        'Education',
        'Identity',
        'Address',
        'Criminal',
        'Reference',
      ],
    },
    status: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
    },
    details: { type: String, default: '' },
    verifiedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const Record = mongoose.model<IRecord>('Record', recordSchema);
