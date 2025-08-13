import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tag } from './entities/tag.entity';

@Injectable()
export class TagService {
  constructor(@InjectModel(Tag.name) private readonly tagModel: Model<Tag>) {}

  async createTag(createDto: {
    postId: string;
    targetType: string;
    userId: string;
    position?: { x: number; y: number };
  }): Promise<Tag> {
    const tag = new this.tagModel(createDto);
    return tag.save();
  }

  async getTagsByTarget(postId: string, targetType: string): Promise<Tag[]> {
    return this.tagModel
      .find({ postId, targetType })
      .populate('userId', 'username profilePicture')
      .exec();
  }

  async getTagById(id: string): Promise<Tag> {
    const tag = await this.tagModel.findById(id).populate('userId').exec();
    if (!tag) throw new NotFoundException('Tag not found');
    return tag;
  }

  async deleteTag(id: string): Promise<void> {
    await this.tagModel.findByIdAndDelete(id);
  }
}
