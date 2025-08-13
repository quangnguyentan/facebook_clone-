import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ReelService } from './reel.service';

@Controller('reels')
export class ReelController {
  constructor(private readonly reelsService: ReelService) {}

  @Post()
  async createReel(@Body() createReelDto: any) {
    return this.reelsService.createReel(createReelDto);
  }

  @Get()
  async findAllReels() {
    return this.reelsService.findAllReels();
  }

  @Get(':id')
  async findReelById(@Param('id') id: string) {
    return this.reelsService.findReelById(id);
  }

  @Put(':id')
  async updateReel(@Param('id') id: string, @Body() updateReelDto: any) {
    return this.reelsService.updateReel(id, updateReelDto);
  }

  @Delete(':id')
  async deleteReel(@Param('id') id: string) {
    return this.reelsService.deleteReel(id);
  }

  @Post(':id/view')
  async viewReel(@Param('id') id: string) {
    return this.reelsService.viewReel(id);
  }
}
