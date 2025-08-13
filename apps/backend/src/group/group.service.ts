import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Group } from './entities/group.entity';

@Injectable()
export class GroupService {
  constructor(
    @InjectModel(Group.name) private readonly groupModel: Model<Group>,
  ) {}

  async createGroup(createGroupDto: any): Promise<Group> {
    const group = new this.groupModel(createGroupDto);
    return group.save();
  }

  async findAllGroups(): Promise<Group[]> {
    return this.groupModel.find().exec();
  }

  async findGroupById(id: string): Promise<Group> {
    const group = await this.groupModel.findById(id).exec();
    if (!group) throw new NotFoundException('Group not found');
    return group;
  }

  async updateGroup(id: string, updateGroupDto: any): Promise<Group> {
    const group = await this.groupModel.findByIdAndUpdate(id, updateGroupDto, {
      new: true,
    });
    if (!group) throw new NotFoundException('Group not found');
    return group;
  }

  async deleteGroup(id: string): Promise<void> {
    await this.groupModel.findByIdAndDelete(id);
  }

  async joinGroup(
    groupId: string,
    userId: string,
    role: string = 'member',
  ): Promise<Group> {
    const group = await this.groupModel.findById(groupId);
    if (!group) throw new NotFoundException('Group not found');
    const existingMember = group.members.find(
      (m) => (m.userId as unknown as Types.ObjectId).toString() === userId,
    );
    if (existingMember) throw new BadRequestException('Already a member');
    group.members.push({ userId: new Types.ObjectId(userId), role });
    return group.save();
  }

  async leaveGroup(groupId: string, userId: string): Promise<Group> {
    const group = await this.groupModel.findById(groupId);
    if (!group) throw new NotFoundException('Group not found');
    group.members = group.members.filter((m) => m.userId.toString() !== userId);
    return group.save();
  }
}
