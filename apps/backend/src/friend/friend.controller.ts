import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { FriendService } from './friend.service';

@Controller('friends')
export class FriendController {
  constructor(private readonly friendService: FriendService) {}

  @Post('request')
  async sendRequest(
    @Body() createDto: { requesterId: string; receiverId: string },
  ) {
    return this.friendService.sendRequest(createDto);
  }

  @Post('accept/:id')
  async acceptRequest(
    @Param('id') id: string,
    @Body() body: { receiverId: string },
  ) {
    return this.friendService.acceptRequest(id, body.receiverId);
  }

  @Get('user/:userId')
  async getFriends(@Param('userId') userId: string) {
    return this.friendService.getFriends(userId);
  }

  @Delete(':id')
  async deleteFriend(@Param('id') id: string) {
    return this.friendService.deleteFriend(id);
  }

  @Delete('reject/:id')
  async rejectRequest(
    @Param('id') id: string,
    @Body() body: { receiverId: string },
  ) {
    return this.friendService.rejectRequest(id, body.receiverId);
  }
}
