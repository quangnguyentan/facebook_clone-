import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Group extends Document {
  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  creatorId: Types.ObjectId;

  @Prop([
    {
      userId: { type: Types.ObjectId, ref: 'User' },
      role: { type: String, enum: ['admin', 'member'] },
    },
  ])
  members: { userId: Types.ObjectId; role: string }[];

  @Prop({ enum: ['public', 'private'], default: 'public' })
  visibility: string;
}

export const GroupSchema = SchemaFactory.createForClass(Group);
