import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Page } from './entities/page.entity';

@Injectable()
export class PageService {
  constructor(
    @InjectModel(Page.name) private readonly pageModel: Model<Page>,
  ) {}

  async createPage(createPageDto: any): Promise<Page> {
    const page = new this.pageModel(createPageDto);
    return page.save();
  }

  async findAllPages(): Promise<Page[]> {
    return this.pageModel.find().exec();
  }

  async findPageById(id: string): Promise<Page> {
    const page = await this.pageModel.findById(id).exec();
    if (!page) throw new NotFoundException('Page not found');
    return page;
  }

  async updatePage(id: string, updatePageDto: any): Promise<Page> {
    const page = await this.pageModel.findByIdAndUpdate(id, updatePageDto, {
      new: true,
    });
    if (!page) throw new NotFoundException('Page not found');
    return page;
  }

  async deletePage(id: string): Promise<void> {
    await this.pageModel.findByIdAndDelete(id);
  }

  async followPage(pageId: string, userId: string): Promise<Page> {
    const page = await this.pageModel.findById(pageId);
    if (!page) throw new NotFoundException('Page not found');
    if (page.followers.includes(userId as unknown as Types.ObjectId))
      throw new BadRequestException('Already following');
    page.followers.push(userId as unknown as Types.ObjectId);
    return page.save();
  }

  async unfollowPage(pageId: string, userId: string): Promise<Page> {
    const page = await this.pageModel.findById(pageId);
    if (!page) throw new NotFoundException('Page not found');
    page.followers = page.followers.filter((f) => f.toString() !== userId);
    return page.save();
  }
}
