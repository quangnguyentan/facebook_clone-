import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Tag extends Document {
  @Prop({
    type: Types.ObjectId,
    refPath: 'targetType',
    required: true,
  })
  postId: Types.ObjectId;

  @Prop({ enum: ['Post', 'Reel'], required: true })
  targetType: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: { x: Number, y: Number } })
  position: { x: number; y: number };
}

export const TagSchema = SchemaFactory.createForClass(Tag);
