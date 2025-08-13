import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { StoryService } from './story.service';

@Controller('stories')
export class StoryController {
  constructor(private readonly storiesService: StoryService) {}

  @Post()
  async createStory(@Body() createStoryDto: any) {
    return this.storiesService.createStory(createStoryDto);
  }

  @Get()
  async findAllStories() {
    return this.storiesService.findAllStories();
  }

  @Get(':id')
  async findStoryById(@Param('id') id: string) {
    return this.storiesService.findStoryById(id);
  }

  @Delete(':id')
  async deleteStory(@Param('id') id: string) {
    return this.storiesService.deleteStory(id);
  }

  @Post(':id/view/:userId')
  async viewStory(@Param('id') id: string, @Param('userId') userId: string) {
    return this.storiesService.viewStory(id, userId);
  }
}
