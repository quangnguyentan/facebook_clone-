import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Story } from './entities/story.entity';

@Injectable()
export class StoryService {
  constructor(
    @InjectModel(Story.name) private readonly storyModel: Model<Story>,
  ) {}

  async createStory(createStoryDto: any): Promise<Story> {
    const story = new this.storyModel(createStoryDto);
    return story.save();
  }

  async findAllStories(): Promise<Story[]> {
    return this.storyModel.find({ expiresAt: { $gt: new Date() } }).exec(); // Only active stories
  }

  async findStoryById(id: string): Promise<Story> {
    const story = await this.storyModel.findById(id).exec();
    if (!story) throw new NotFoundException('Story not found');
    return story;
  }

  async deleteStory(id: string): Promise<void> {
    await this.storyModel.findByIdAndDelete(id);
  }

  async viewStory(id: string, userId: string): Promise<Story> {
    const story = await this.storyModel.findById(id);
    if (!story) throw new NotFoundException('Story not found');
    if (!story.views.includes(userId as unknown as Types.ObjectId)) {
      story.views.push(userId as unknown as Types.ObjectId);
      await story.save();
    }
    return story;
  }
}
