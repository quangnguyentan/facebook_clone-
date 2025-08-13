import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Friend } from './entities/friend.entity';

@Injectable()
export class FriendService {
  constructor(
    @InjectModel(Friend.name) private readonly friendModel: Model<Friend>,
  ) {}

  async sendRequest(createDto: {
    requesterId: string;
    receiverId: string;
  }): Promise<Friend> {
    if (createDto.requesterId === createDto.receiverId)
      throw new BadRequestException('Cannot add yourself');
    const existing = await this.friendModel.findOne({
      $or: [
        {
          requesterId: createDto.requesterId,
          receiverId: createDto.receiverId,
        },
        {
          requesterId: createDto.receiverId,
          receiverId: createDto.requesterId,
        },
      ],
    });
    if (existing) throw new BadRequestException('Request already exists');
    const friend = new this.friendModel(createDto);
    return friend.save();
  }

  async acceptRequest(id: string, receiverId: string): Promise<Friend> {
    const friend = await this.friendModel.findById(id);
    if (!friend || friend.receiverId.toString() !== receiverId)
      throw new BadRequestException('Invalid request');
    friend.status = 'accepted';
    return friend.save();
  }

  async getFriends(userId: string): Promise<Friend[]> {
    return this.friendModel
      .find({
        $or: [
          { requesterId: userId, status: 'accepted' },
          { receiverId: userId, status: 'accepted' },
        ],
      })
      .populate('requesterId receiverId', 'username profilePicture')
      .exec();
  }

  async deleteFriend(id: string): Promise<void> {
    await this.friendModel.findByIdAndDelete(id);
  }

  async rejectRequest(id: string, receiverId: string): Promise<void> {
    const friend = await this.friendModel.findById(id);
    if (!friend || friend.receiverId.toHexString() !== receiverId)
      throw new BadRequestException('Invalid request');
    await this.friendModel.findByIdAndDelete(id);
  }
}
