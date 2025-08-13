import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Story extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  authorId: Types.ObjectId;

  @Prop({ type: { type: String, enum: ['image', 'video'] }, url: String })
  media: { type: string; url: string };

  @Prop([{ type: Types.ObjectId, ref: 'User' }])
  views: Types.ObjectId[];

  @Prop({ required: true })
  expiresAt: Date;
}

export const StorySchema = SchemaFactory.createForClass(Story);
