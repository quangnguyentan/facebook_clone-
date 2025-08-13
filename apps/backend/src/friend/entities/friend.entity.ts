import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Friend extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  requesterId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  receiverId: Types.ObjectId;

  @Prop({ enum: ['pending', 'accepted', 'blocked'], default: 'pending' })
  status: string;

  @Prop({ default: 0 })
  mutualFriendsCount: number;
}

export const FriendSchema = SchemaFactory.createForClass(Friend);
FriendSchema.index({ requesterId: 1, receiverId: 1 }, { unique: true });
