import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Post extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  authorId: Types.ObjectId;

  @Prop()
  content: string;

  @Prop([{ type: { type: String, enum: ['image', 'video'] }, url: String }])
  media: { type: string; url: string }[];

  @Prop({ enum: ['public', 'friends', 'private'], default: 'public' })
  visibility: string;

  @Prop()
  location: string;

  @Prop([String])
  tags: string[];

  @Prop({ default: 0 })
  likesCount: number;

  @Prop({ default: 0 })
  commentsCount: number;

  @Prop({ default: 0 })
  sharesCount: number;
}

export const PostSchema = SchemaFactory.createForClass(Post);
