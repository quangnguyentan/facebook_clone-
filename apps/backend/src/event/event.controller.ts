import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { EventService } from './event.service';

@Controller('events')
export class EventController {
  constructor(private readonly eventsService: EventService) {}

  @Post()
  async createEvent(@Body() createEventDto: any) {
    return this.eventsService.createEvent(createEventDto);
  }

  @Get()
  async findAllEvents() {
    return this.eventsService.findAllEvents();
  }

  @Get(':id')
  async findEventById(@Param('id') id: string) {
    return this.eventsService.findEventById(id);
  }

  @Put(':id')
  async updateEvent(@Param('id') id: string, @Body() updateEventDto: any) {
    return this.eventsService.updateEvent(id, updateEventDto);
  }

  @Delete(':id')
  async deleteEvent(@Param('id') id: string) {
    return this.eventsService.deleteEvent(id);
  }

  @Post(':eventId/attend/:userId')
  async attendEvent(
    @Param('eventId') eventId: string,
    @Param('userId') userId: string,
  ) {
    return this.eventsService.attendEvent(eventId, userId);
  }

  @Delete(':eventId/unattend/:userId')
  async unattendEvent(
    @Param('eventId') eventId: string,
    @Param('userId') userId: string,
  ) {
    return this.eventsService.unattendEvent(eventId, userId);
  }
}
