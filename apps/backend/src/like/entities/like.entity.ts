import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Like extends Document {
  @Prop({
    type: Types.ObjectId,
    refPath: 'targetType',
    required: true,
  })
  targetId: Types.ObjectId;

  @Prop({ enum: ['Post', 'Comment', 'Reel'], required: true })
  targetType: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({
    enum: ['like', 'love', 'haha', 'wow', 'sad', 'angry'],
    default: 'like',
  })
  reactionType: string;
}

export const LikeSchema = SchemaFactory.createForClass(Like);
LikeSchema.index({ targetId: 1, targetType: 1, userId: 1 }, { unique: true });
