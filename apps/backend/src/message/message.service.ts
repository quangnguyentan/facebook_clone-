import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Conversation } from 'src/conversation/entities/conversation.entity';
import { Message } from './entities/message.entity';

@Injectable()
export class MessageService {
  constructor(
    @InjectModel(Conversation.name)
    private readonly conversationModel: Model<Conversation>,
    @InjectModel(Message.name) private readonly messageModel: Model<Message>,
  ) {}

  async createConversation(createConversationDto: any): Promise<Conversation> {
    const conversation = new this.conversationModel(createConversationDto);
    return conversation.save();
  }

  async findConversationById(id: string): Promise<Conversation> {
    const conversation = await this.conversationModel.findById(id).exec();
    if (!conversation) throw new NotFoundException('Conversation not found');
    return conversation;
  }

  async addMessage(
    conversationId: string,
    createMessageDto: any,
  ): Promise<Message> {
    const conversation = await this.conversationModel.findById(conversationId);
    if (!conversation) throw new NotFoundException('Conversation not found');
    const message = new this.messageModel({
      conversationId,
      ...createMessageDto,
    });
    await this.conversationModel.findByIdAndUpdate(conversationId, {
      lastMessageId: message._id,
    });
    return message.save();
  }

  async findMessagesByConversation(conversationId: string): Promise<Message[]> {
    return this.messageModel.find({ conversationId }).exec();
  }

  async markMessageAsRead(id: string): Promise<Message> {
    const message = await this.messageModel.findByIdAndUpdate(
      id,
      { read: true },
      { new: true },
    );
    if (!message) throw new NotFoundException('Message not found');
    return message;
  }
}
