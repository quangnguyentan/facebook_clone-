import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { PageService } from './page.service';

@Controller('pages')
export class PageController {
  constructor(private readonly pagesService: PageService) {}

  @Post()
  async createPage(@Body() createPageDto: any) {
    return this.pagesService.createPage(createPageDto);
  }

  @Get()
  async findAllPages() {
    return this.pagesService.findAllPages();
  }

  @Get(':id')
  async findPageById(@Param('id') id: string) {
    return this.pagesService.findPageById(id);
  }

  @Put(':id')
  async updatePage(@Param('id') id: string, @Body() updatePageDto: any) {
    return this.pagesService.updatePage(id, updatePageDto);
  }

  @Delete(':id')
  async deletePage(@Param('id') id: string) {
    return this.pagesService.deletePage(id);
  }

  @Post(':pageId/follow/:userId')
  async followPage(
    @Param('pageId') pageId: string,
    @Param('userId') userId: string,
  ) {
    return this.pagesService.followPage(pageId, userId);
  }

  @Delete(':pageId/unfollow/:userId')
  async unfollowPage(
    @Param('pageId') pageId: string,
    @Param('userId') userId: string,
  ) {
    return this.pagesService.unfollowPage(pageId, userId);
  }
}
