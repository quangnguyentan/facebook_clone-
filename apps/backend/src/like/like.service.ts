import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Like } from './entities/like.entity';

@Injectable()
export class LikeService {
  constructor(
    @InjectModel(Like.name) private readonly likeModel: Model<Like>,
  ) {}

  async createLike(createDto: {
    targetId: string;
    targetType: string;
    userId: string;
    reactionType?: string;
  }): Promise<Like> {
    const existing = await this.likeModel.findOne({
      targetId: createDto.targetId,
      targetType: createDto.targetType,
      userId: createDto.userId,
    });
    if (existing) throw new BadRequestException('Already liked');
    const like = new this.likeModel(createDto);
    return like.save();
  }

  async getLikesByTarget(
    targetId: string,
    targetType: string,
  ): Promise<Like[]> {
    return this.likeModel
      .find({ targetId, targetType })
      .populate('userId', 'username profilePicture')
      .exec();
  }

  async updateReaction(id: string, reactionType: string): Promise<Like> {
    const like = await this.likeModel.findByIdAndUpdate(
      id,
      { reactionType },
      { new: true },
    );
    if (!like) throw new NotFoundException('Like not found');
    return like;
  }

  async deleteLike(id: string): Promise<void> {
    await this.likeModel.findByIdAndDelete(id);
  }
}
