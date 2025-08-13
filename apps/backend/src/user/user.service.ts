import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User } from './entities/user.entity';
import { Friend } from 'src/friend/entities/friend.entity';
import { Follow } from 'src/follow/entities/follow.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    @InjectModel(Friend.name) private readonly friendModel: Model<Friend>,
    @InjectModel(Follow.name) private readonly followModel: Model<Follow>,
  ) {}

  async createUser(createUserDto: any): Promise<User> {
    const user = new this.userModel(createUserDto);
    return user.save();
  }

  async findAllUsers(): Promise<User[]> {
    return this.userModel.find().exec();
  }

  async findUserById(id: string): Promise<User> {
    const user = await this.userModel.findById(id).exec();
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateUser(id: string, updateUserDto: any): Promise<User> {
    const user = await this.userModel.findByIdAndUpdate(id, updateUserDto, {
      new: true,
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async deleteUser(id: string): Promise<void> {
    await this.userModel.findByIdAndDelete(id);
  }

  async sendFriendRequest(
    requesterId: string,
    receiverId: string,
  ): Promise<Friend> {
    if (requesterId === receiverId)
      throw new BadRequestException('Cannot add yourself');
    const existing = await this.friendModel.findOne({
      $or: [
        { requesterId, receiverId },
        { requesterId: receiverId, receiverId: requesterId },
      ],
    });
    if (existing)
      throw new BadRequestException('Friend request already exists');
    return new this.friendModel({ requesterId, receiverId }).save();
  }

  async acceptFriendRequest(
    friendId: string,
    receiverId: string,
  ): Promise<Friend> {
    const friend = await this.friendModel.findById(friendId);
    if (
      !friend ||
      (friend.receiverId as unknown as Types.ObjectId).toString() !== receiverId
    )
      throw new BadRequestException('Invalid request');
    friend.status = 'accepted';
    await this.userModel.findByIdAndUpdate(receiverId, {
      $push: { friends: friend.requesterId },
    });
    await this.userModel.findByIdAndUpdate(friend.requesterId, {
      $push: { friends: receiverId },
    });
    return friend.save();
  }

  async cancelFriend(requesterId: string, receiverId: string): Promise<void> {
    const friend = await this.friendModel.findOneAndDelete({
      $or: [
        { requesterId, receiverId },
        { requesterId: receiverId, receiverId: requesterId },
      ],
    });
    if (!friend) throw new BadRequestException('Friend not found');
    await this.userModel.findByIdAndUpdate(requesterId, {
      $pull: { friends: receiverId },
    });
    await this.userModel.findByIdAndUpdate(receiverId, {
      $pull: { friends: requesterId },
    });
  }

  async follow(followerId: string, followingId: string): Promise<Follow> {
    if (followerId === followingId)
      throw new BadRequestException('Cannot follow yourself');
    const existing = await this.followModel.findOne({
      followerId,
      followingId,
    });
    if (existing) throw new BadRequestException('Already following');
    const follow = new this.followModel({ followerId, followingId });
    await this.userModel.findByIdAndUpdate(followerId, {
      $push: { following: followingId },
    });
    await this.userModel.findByIdAndUpdate(followingId, {
      $push: { followers: followerId },
    });
    return follow.save();
  }

  async unfollow(followerId: string, followingId: string): Promise<void> {
    const follow = await this.followModel.findOneAndDelete({
      followerId,
      followingId,
    });
    if (!follow) throw new BadRequestException('Not following');
    await this.userModel.findByIdAndUpdate(followerId, {
      $pull: { following: followingId },
    });
    await this.userModel.findByIdAndUpdate(followingId, {
      $pull: { followers: followerId },
    });
  }
}
