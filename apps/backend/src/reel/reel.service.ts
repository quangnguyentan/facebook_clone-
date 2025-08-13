import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Reel } from './entities/reel.entity';

@Injectable()
export class ReelService {
  constructor(
    @InjectModel(Reel.name) private readonly reelModel: Model<Reel>,
  ) {}

  async createReel(createReelDto: any): Promise<Reel> {
    const reel = new this.reelModel(createReelDto);
    return reel.save();
  }

  async findAllReels(): Promise<Reel[]> {
    return this.reelModel.find().exec();
  }

  async findReelById(id: string): Promise<Reel> {
    const reel = await this.reelModel.findById(id).exec();
    if (!reel) throw new NotFoundException('Reel not found');
    return reel;
  }

  async updateReel(id: string, updateReelDto: any): Promise<Reel> {
    const reel = await this.reelModel.findByIdAndUpdate(id, updateReelDto, {
      new: true,
    });
    if (!reel) throw new NotFoundException('Reel not found');
    return reel;
  }

  async deleteReel(id: string): Promise<void> {
    await this.reelModel.findByIdAndDelete(id);
  }

  async viewReel(id: string): Promise<Reel> {
    const reel = await this.reelModel.findByIdAndUpdate(
      id,
      { $inc: { viewsCount: 1 } },
      { new: true },
    );
    if (!reel) throw new NotFoundException('Reel not found');
    return reel;
  }
}
