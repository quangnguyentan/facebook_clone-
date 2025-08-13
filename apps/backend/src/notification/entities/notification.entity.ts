import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Notification extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  recipientId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  senderId: Types.ObjectId;

  @Prop({
    enum: [
      'like',
      'comment',
      'friend_request',
      'group_invite',
      'message',
      'tag',
    ],
    required: true,
  })
  type: string;

  @Prop({ type: Types.ObjectId, refPath: 'targetType' })
  targetId: Types.ObjectId;

  @Prop({ enum: ['Post', 'Comment', 'Reel', 'Group'], required: true })
  targetType: string;

  @Prop({ default: false })
  read: boolean;
}

export const NotificationSchema = SchemaFactory.createForClass(Notification);
