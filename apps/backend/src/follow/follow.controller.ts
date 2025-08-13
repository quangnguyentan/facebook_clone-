import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { FollowService } from './follow.service';

@Controller('follows')
export class FollowController {
  constructor(private readonly followService: FollowService) {}

  @Post()
  async createFollow(
    @Body() createDto: { followerId: string; followingId: string },
  ) {
    return this.followService.createFollow(createDto);
  }

  @Get('followers/:userId')
  async getFollowers(@Param('userId') userId: string) {
    return this.followService.getFollowers(userId);
  }

  @Get('following/:userId')
  async getFollowing(@Param('userId') userId: string) {
    return this.followService.getFollowing(userId);
  }

  @Get('check/:followerId/:followingId')
  async checkFollow(
    @Param('followerId') followerId: string,
    @Param('followingId') followingId: string,
  ) {
    return {
      isFollowing: await this.followService.checkFollow(
        followerId,
        followingId,
      ),
    };
  }

  @Delete(':followerId/:followingId')
  async deleteFollow(
    @Param('followerId') followerId: string,
    @Param('followingId') followingId: string,
  ) {
    return this.followService.deleteFollow(followerId, followingId);
  }
}
