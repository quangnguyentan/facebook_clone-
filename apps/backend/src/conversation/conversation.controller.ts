import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ConversationService } from './conversation.service';

@Controller('conversations')
export class ConversationController {
  constructor(private readonly conversationService: ConversationService) {}

  @Post()
  async createConversation(
    @Body() createDto: { participants: string[]; lastMessageId?: string },
  ) {
    return this.conversationService.createConversation(createDto);
  }

  @Get(':id')
  async getConversationById(@Param('id') id: string) {
    return this.conversationService.getConversationById(id);
  }

  @Get('user/:userId')
  async getConversationsByUser(@Param('userId') userId: string) {
    return this.conversationService.getConversationsByUser(userId);
  }

  @Put(':id')
  async updateConversation(
    @Param('id') id: string,
    @Body() updateDto: { lastMessageId: string },
  ) {
    return this.conversationService.updateConversation(id, updateDto);
  }

  @Delete(':id')
  async deleteConversation(@Param('id') id: string) {
    return this.conversationService.deleteConversation(id);
  }
}
