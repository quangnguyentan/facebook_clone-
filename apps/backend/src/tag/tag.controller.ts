import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { TagService } from './tag.service';

@Controller('tags')
export class TagController {
  constructor(private readonly tagService: TagService) {}

  @Post()
  async createTag(
    @Body()
    createDto: {
      postId: string;
      targetType: string;
      userId: string;
      position?: { x: number; y: number };
    },
  ) {
    return this.tagService.createTag(createDto);
  }

  @Get('target')
  async getTagsByTarget(@Body() query: { postId: string; targetType: string }) {
    return this.tagService.getTagsByTarget(query.postId, query.targetType);
  }

  @Get(':id')
  async getTagById(@Param('id') id: string) {
    return this.tagService.getTagById(id);
  }

  @Delete(':id')
  async deleteTag(@Param('id') id: string) {
    return this.tagService.deleteTag(id);
  }
}
