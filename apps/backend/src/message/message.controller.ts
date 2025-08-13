import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { MessageService } from './message.service';

@Controller('messages')
export class MessageController {
  constructor(private readonly messagesService: MessageService) {}

  @Post('conversations')
  async createConversation(@Body() createConversationDto: any) {
    return this.messagesService.createConversation(createConversationDto);
  }

  @Get('conversations/:id')
  async findConversationById(@Param('id') id: string) {
    return this.messagesService.findConversationById(id);
  }

  @Post('conversations/:conversationId/messages')
  async addMessage(
    @Param('conversationId') conversationId: string,
    @Body() createMessageDto: any,
  ) {
    return this.messagesService.addMessage(conversationId, createMessageDto);
  }

  @Get('conversations/:conversationId/messages')
  async findMessagesByConversation(
    @Param('conversationId') conversationId: string,
  ) {
    return this.messagesService.findMessagesByConversation(conversationId);
  }

  @Post('messages/:id/read')
  async markMessageAsRead(@Param('id') id: string) {
    return this.messagesService.markMessageAsRead(id);
  }
}
