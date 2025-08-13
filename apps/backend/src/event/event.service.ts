import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Event } from './entities/event.entity';

@Injectable()
export class EventService {
  constructor(
    @InjectModel(Event.name) private readonly eventModel: Model<Event>,
  ) {}

  async createEvent(createEventDto: any): Promise<Event> {
    const event = new this.eventModel(createEventDto);
    return event.save();
  }

  async findAllEvents(): Promise<Event[]> {
    return this.eventModel.find().exec();
  }

  async findEventById(id: string): Promise<Event> {
    const event = await this.eventModel.findById(id).exec();
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  async updateEvent(id: string, updateEventDto: any): Promise<Event> {
    const event = await this.eventModel.findByIdAndUpdate(id, updateEventDto, {
      new: true,
    });
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  async deleteEvent(id: string): Promise<void> {
    await this.eventModel.findByIdAndDelete(id);
  }

  async attendEvent(eventId: string, userId: string): Promise<Event> {
    const event = await this.eventModel.findById(eventId);
    if (!event) throw new NotFoundException('Event not found');
    if (event.attendees.includes(userId as unknown as Types.ObjectId))
      throw new BadRequestException('Already attending');
    event.attendees.push(userId as unknown as Types.ObjectId);
    return event.save();
  }

  async unattendEvent(eventId: string, userId: string): Promise<Event> {
    const event = await this.eventModel.findById(eventId);
    if (!event) throw new NotFoundException('Event not found');
    event.attendees = event.attendees.filter((a) => a.toString() !== userId);
    return event.save();
  }
}
