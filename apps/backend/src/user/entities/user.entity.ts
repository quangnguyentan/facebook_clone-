import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ unique: true, required: true })
  username: string;

  @Prop({ required: true })
  password: string;

  @Prop({ unique: true, required: true, match: /.+\@.+\..+/ })
  email: string;

  @Prop({ required: true })
  fullName: string;

  @Prop()
  dateOfBirth: Date;

  @Prop({ enum: ['male', 'female', 'other'] })
  gender: string;

  @Prop()
  profilePicture: string;

  @Prop()
  coverPhoto: string;

  @Prop()
  bio: string;

  @Prop()
  location: string;

  @Prop([{ type: Types.ObjectId, ref: 'User' }])
  friends: Types.ObjectId[];

  @Prop([{ type: Types.ObjectId, ref: 'User' }])
  followers: Types.ObjectId[];

  @Prop([{ type: Types.ObjectId, ref: 'User' }])
  following: Types.ObjectId[];
}

export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.index({ username: 1, email: 1 }, { unique: true });
