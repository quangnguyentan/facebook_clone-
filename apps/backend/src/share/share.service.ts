import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Share } from './entities/share.entity';

@Injectable()
export class ShareService {
  constructor(
    @InjectModel(Share.name) private readonly shareModel: Model<Share>,
  ) {}

  async createShare(createDto: {
    originalPostId: string;
    userId: string;
    content?: string;
    visibility: string;
  }): Promise<Share> {
    const share = new this.shareModel(createDto);
    return share.save();
  }

  async getSharesByPost(originalPostId: string): Promise<Share[]> {
    return this.shareModel
      .find({ originalPostId })
      .populate('userId', 'username profilePicture')
      .exec();
  }

  async getShareById(id: string): Promise<Share> {
    const share = await this.shareModel.findById(id).populate('userId').exec();
    if (!share) throw new NotFoundException('Share not found');
    return share;
  }

  async deleteShare(id: string): Promise<void> {
    await this.shareModel.findByIdAndDelete(id);
  }
}
