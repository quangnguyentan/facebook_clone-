import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Album } from './entities/album.entity';

@Injectable()
export class AlbumService {
  constructor(
    @InjectModel(Album.name) private readonly albumModel: Model<Album>,
  ) {}

  async createAlbum(createAlbumDto: any): Promise<Album> {
    const album = new this.albumModel(createAlbumDto);
    return album.save();
  }

  async findAllAlbums(): Promise<Album[]> {
    return this.albumModel.find().exec();
  }

  async findAlbumById(id: string): Promise<Album> {
    const album = await this.albumModel.findById(id).exec();
    if (!album) throw new NotFoundException('Album not found');
    return album;
  }

  async updateAlbum(id: string, updateAlbumDto: any): Promise<Album> {
    const album = await this.albumModel.findByIdAndUpdate(id, updateAlbumDto, {
      new: true,
    });
    if (!album) throw new NotFoundException('Album not found');
    return album;
  }

  async deleteAlbum(id: string): Promise<void> {
    await this.albumModel.findByIdAndDelete(id);
  }

  async addPhotoToAlbum(albumId: string, photoId: string): Promise<Album> {
    const album = await this.albumModel.findById(albumId);
    if (!album) throw new NotFoundException('Album not found');
    if (album.photos.includes(photoId as unknown as Types.ObjectId))
      throw new BadRequestException('Photo already in album');
    album.photos.push(photoId as unknown as Types.ObjectId);
    return album.save();
  }

  async removePhotoFromAlbum(albumId: string, photoId: string): Promise<Album> {
    const album = await this.albumModel.findById(albumId);
    if (!album) throw new NotFoundException('Album not found');
    album.photos = album.photos.filter((p) => p.toString() !== photoId);
    return album.save();
  }
}
