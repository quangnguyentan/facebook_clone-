import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { LikeService } from './like.service';

@Controller('likes')
export class LikeController {
  constructor(private readonly likeService: LikeService) {}

  @Post()
  async createLike(
    @Body()
    createDto: {
      targetId: string;
      targetType: string;
      userId: string;
      reactionType?: string;
    },
  ) {
    return this.likeService.createLike(createDto);
  }

  @Get('target')
  async getLikesByTarget(
    @Body() query: { targetId: string; targetType: string },
  ) {
    return this.likeService.getLikesByTarget(query.targetId, query.targetType);
  }

  @Put(':id/reaction')
  async updateReaction(
    @Param('id') id: string,
    @Body() body: { reactionType: string },
  ) {
    return this.likeService.updateReaction(id, body.reactionType);
  }

  @Delete(':id')
  async deleteLike(@Param('id') id: string) {
    return this.likeService.deleteLike(id);
  }
}
