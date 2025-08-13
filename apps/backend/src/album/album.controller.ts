import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { AlbumService } from './album.service';

@Controller('albums')
export class AlbumController {
  constructor(private readonly albumsService: AlbumService) {}

  @Post()
  async createAlbum(@Body() createAlbumDto: any) {
    return this.albumsService.createAlbum(createAlbumDto);
  }

  @Get()
  async findAllAlbums() {
    return this.albumsService.findAllAlbums();
  }

  @Get(':id')
  async findAlbumById(@Param('id') id: string) {
    return this.albumsService.findAlbumById(id);
  }

  @Put(':id')
  async updateAlbum(@Param('id') id: string, @Body() updateAlbumDto: any) {
    return this.albumsService.updateAlbum(id, updateAlbumDto);
  }

  @Delete(':id')
  async deleteAlbum(@Param('id') id: string) {
    return this.albumsService.deleteAlbum(id);
  }

  @Post(':albumId/photos/:photoId')
  async addPhotoToAlbum(
    @Param('albumId') albumId: string,
    @Param('photoId') photoId: string,
  ) {
    return this.albumsService.addPhotoToAlbum(albumId, photoId);
  }

  @Delete(':albumId/photos/:photoId')
  async removePhotoFromAlbum(
    @Param('albumId') albumId: string,
    @Param('photoId') photoId: string,
  ) {
    return this.albumsService.removePhotoFromAlbum(albumId, photoId);
  }
}
