import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Reel extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  authorId: Types.ObjectId;

  @Prop({ required: true })
  videoUrl: string;

  @Prop()
  caption: string;

  @Prop()
  duration: number;

  @Prop({ enum: ['public', 'friends', 'private'], default: 'public' })
  visibility: string;

  @Prop([String])
  tags: string[];

  @Prop({ default: 0 })
  likesCount: number;

  @Prop({ default: 0 })
  commentsCount: number;

  @Prop({ default: 0 })
  viewsCount: number;
}

export const ReelSchema = SchemaFactory.createForClass(Reel);
