import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Album extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop([{ type: Types.ObjectId, ref: 'Post' }])
  photos: Types.ObjectId[];
}

export const AlbumSchema = SchemaFactory.createForClass(Album);
