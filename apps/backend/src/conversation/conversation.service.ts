import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Conversation } from './entities/conversation.entity';

@Injectable()
export class ConversationService {
  constructor(
    @InjectModel(Conversation.name)
    private readonly conversationModel: Model<Conversation>,
  ) {}

  async createConversation(createDto: {
    participants: string[];
    lastMessageId?: string;
  }): Promise<Conversation> {
    const conversation = new this.conversationModel(createDto);
    return conversation.save();
  }

  async getConversationById(id: string): Promise<Conversation> {
    const conversation = await this.conversationModel
      .findById(id)
      .populate('participants lastMessageId')
      .exec();
    if (!conversation) throw new NotFoundException('Conversation not found');
    return conversation;
  }

  async getConversationsByUser(userId: string): Promise<Conversation[]> {
    return this.conversationModel
      .find({ participants: userId })
      .populate('lastMessageId')
      .exec();
  }

  async updateConversation(
    id: string,
    updateDto: { lastMessageId: string },
  ): Promise<Conversation> {
    const conversation = await this.conversationModel.findByIdAndUpdate(
      id,
      updateDto,
      { new: true },
    );
    if (!conversation) throw new NotFoundException('Conversation not found');
    return conversation;
  }

  async deleteConversation(id: string): Promise<void> {
    await this.conversationModel.findByIdAndDelete(id);
  }
}
