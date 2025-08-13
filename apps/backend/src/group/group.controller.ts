import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { GroupService } from './group.service';

@Controller('groups')
export class GroupController {
  constructor(private readonly groupsService: GroupService) {}

  @Post()
  async createGroup(@Body() createGroupDto: any) {
    return this.groupsService.createGroup(createGroupDto);
  }

  @Get()
  async findAllGroups() {
    return this.groupsService.findAllGroups();
  }

  @Get(':id')
  async findGroupById(@Param('id') id: string) {
    return this.groupsService.findGroupById(id);
  }

  @Put(':id')
  async updateGroup(@Param('id') id: string, @Body() updateGroupDto: any) {
    return this.groupsService.updateGroup(id, updateGroupDto);
  }

  @Delete(':id')
  async deleteGroup(@Param('id') id: string) {
    return this.groupsService.deleteGroup(id);
  }

  @Post(':groupId/join/:userId')
  async joinGroup(
    @Param('groupId') groupId: string,
    @Param('userId') userId: string,
    @Body() body: { role?: string },
  ) {
    return this.groupsService.joinGroup(groupId, userId, body.role);
  }

  @Delete(':groupId/leave/:userId')
  async leaveGroup(
    @Param('groupId') groupId: string,
    @Param('userId') userId: string,
  ) {
    return this.groupsService.leaveGroup(groupId, userId);
  }
}
