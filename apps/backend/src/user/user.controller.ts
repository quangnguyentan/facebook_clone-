import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { UserService } from './user.service';
// Giả sử DTOs: import { CreateUserDto, UpdateUserDto } from './dto';

@Controller('users')
export class UserController {
  constructor(private readonly usersService: UserService) {}

  @Post()
  async createUser(@Body() createUserDto: any) {
    return this.usersService.createUser(createUserDto);
  }

  @Get()
  async findAllUsers() {
    return this.usersService.findAllUsers();
  }

  @Get(':id')
  async findUserById(@Param('id') id: string) {
    return this.usersService.findUserById(id);
  }

  @Put(':id')
  async updateUser(@Param('id') id: string, @Body() updateUserDto: any) {
    return this.usersService.updateUser(id, updateUserDto);
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    return this.usersService.deleteUser(id);
  }

  @Post(':requesterId/friends/request/:receiverId')
  async sendFriendRequest(
    @Param('requesterId') requesterId: string,
    @Param('receiverId') receiverId: string,
  ) {
    return this.usersService.sendFriendRequest(requesterId, receiverId);
  }

  @Post(':receiverId/friends/accept/:friendId')
  async acceptFriendRequest(
    @Param('receiverId') receiverId: string,
    @Param('friendId') friendId: string,
  ) {
    return this.usersService.acceptFriendRequest(friendId, receiverId);
  }

  @Delete(':requesterId/friends/cancel/:receiverId')
  async cancelFriend(
    @Param('requesterId') requesterId: string,
    @Param('receiverId') receiverId: string,
  ) {
    return this.usersService.cancelFriend(requesterId, receiverId);
  }

  @Post(':followerId/follow/:followingId')
  async follow(
    @Param('followerId') followerId: string,
    @Param('followingId') followingId: string,
  ) {
    return this.usersService.follow(followerId, followingId);
  }

  @Delete(':followerId/unfollow/:followingId')
  async unfollow(
    @Param('followerId') followerId: string,
    @Param('followingId') followingId: string,
  ) {
    return this.usersService.unfollow(followerId, followingId);
  }
}
