import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Follow } from './entities/follow.entity';

@Injectable()
export class FollowService {
  constructor(
    @InjectModel(Follow.name) private readonly followModel: Model<Follow>,
  ) {}

  async createFollow(createDto: {
    followerId: string;
    followingId: string;
  }): Promise<Follow> {
    if (createDto.followerId === createDto.followingId)
      throw new BadRequestException('Cannot follow yourself');
    const existing = await this.followModel.findOne(createDto);
    if (existing) throw new BadRequestException('Already following');
    const follow = new this.followModel(createDto);
    return follow.save();
  }

  async getFollowers(userId: string): Promise<Follow[]> {
    return this.followModel
      .find({ followingId: userId })
      .populate('followerId', 'username profilePicture')
      .exec();
  }

  async getFollowing(userId: string): Promise<Follow[]> {
    return this.followModel
      .find({ followerId: userId })
      .populate('followingId', 'username profilePicture')
      .exec();
  }

  async checkFollow(followerId: string, followingId: string): Promise<boolean> {
    const follow = await this.followModel.findOne({ followerId, followingId });
    return !!follow;
  }

  async deleteFollow(followerId: string, followingId: string): Promise<void> {
    const follow = await this.followModel.findOneAndDelete({
      followerId,
      followingId,
    });
    if (!follow) throw new NotFoundException('Not following');
  }
}
