import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Event extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  creatorId: Types.ObjectId;

  @Prop()
  description: string;

  @Prop()
  location: string;

  @Prop({ required: true })
  startTime: Date;

  @Prop()
  endTime: Date;

  @Prop([{ type: Types.ObjectId, ref: 'User' }])
  attendees: Types.ObjectId[];

  @Prop({ enum: ['public', 'private'], default: 'public' })
  visibility: string;
}

export const EventSchema = SchemaFactory.createForClass(Event);
