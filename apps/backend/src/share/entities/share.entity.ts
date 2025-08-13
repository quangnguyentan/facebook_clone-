import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Share extends Document {
  @Prop({ type: Types.ObjectId, ref: 'Post', required: true })
  originalPostId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop()
  content: string;

  @Prop({ enum: ['public', 'friends', 'private'], default: 'public' })
  visibility: string;
}

export const ShareSchema = SchemaFactory.createForClass(Share);
