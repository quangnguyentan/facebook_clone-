import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { ShareService } from './share.service';

@Controller('shares')
export class ShareController {
  constructor(private readonly shareService: ShareService) {}

  @Post()
  async createShare(
    @Body()
    createDto: {
      originalPostId: string;
      userId: string;
      content?: string;
      visibility: string;
    },
  ) {
    return this.shareService.createShare(createDto);
  }

  @Get('post/:originalPostId')
  async getSharesByPost(@Param('originalPostId') originalPostId: string) {
    return this.shareService.getSharesByPost(originalPostId);
  }

  @Get(':id')
  async getShareById(@Param('id') id: string) {
    return this.shareService.getShareById(id);
  }

  @Delete(':id')
  async deleteShare(@Param('id') id: string) {
    return this.shareService.deleteShare(id);
  }
}
