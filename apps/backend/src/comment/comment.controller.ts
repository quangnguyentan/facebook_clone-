import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { CommentService } from './comment.service';

@Controller('comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post()
  async createComment(
    @Body()
    createCommentDto: {
      postId: string;
      authorId: string;
      content: string;
      parentCommentId?: string;
    },
  ) {
    return this.commentService.createComment(createCommentDto);
  }

  @Get('post/:postId')
  async getCommentsByPost(@Param('postId') postId: string) {
    return this.commentService.getCommentsByPost(postId);
  }

  @Get(':id')
  async getCommentById(@Param('id') id: string) {
    return this.commentService.getCommentById(id);
  }

  @Put(':id')
  async updateComment(
    @Param('id') id: string,
    @Body() updateDto: { content: string },
  ) {
    return this.commentService.updateComment(id, updateDto);
  }

  @Delete(':id')
  async deleteComment(@Param('id') id: string) {
    return this.commentService.deleteComment(id);
  }

  @Post(':id/like')
  async likeComment(@Param('id') id: string) {
    return this.commentService.likeComment(id);
  }
}
