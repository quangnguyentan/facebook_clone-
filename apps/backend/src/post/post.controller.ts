import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { PostService } from './post.service';

@Controller('posts')
export class PostController {
  constructor(private readonly postsService: PostService) {}

  @Post()
  async createPost(@Body() createPostDto: any) {
    return this.postsService.createPost(createPostDto);
  }

  @Get()
  async findAllPosts() {
    return this.postsService.findAllPosts();
  }

  @Get(':id')
  async findPostById(@Param('id') id: string) {
    return this.postsService.findPostById(id);
  }

  @Put(':id')
  async updatePost(@Param('id') id: string, @Body() updatePostDto: any) {
    return this.postsService.updatePost(id, updatePostDto);
  }

  @Delete(':id')
  async deletePost(@Param('id') id: string) {
    return this.postsService.deletePost(id);
  }

  @Post(':postId/comments')
  async addComment(
    @Param('postId') postId: string,
    @Body() createCommentDto: any,
  ) {
    return this.postsService.addComment(postId, createCommentDto);
  }

  @Post('comments/:commentId/reply')
  async replyComment(
    @Param('commentId') commentId: string,
    @Body() createReplyDto: any,
  ) {
    return this.postsService.replyComment(commentId, createReplyDto);
  }

  @Post('likes')
  async likeTarget(
    @Body()
    likeDto: {
      targetId: string;
      targetType: string;
      userId: string;
      reactionType: string;
    },
  ) {
    return this.postsService.likeTarget(
      likeDto.targetId,
      likeDto.targetType,
      likeDto.userId,
      likeDto.reactionType,
    );
  }

  @Delete('likes')
  async unlikeTarget(
    @Body() unlikeDto: { targetId: string; targetType: string; userId: string },
  ) {
    return this.postsService.unlikeTarget(
      unlikeDto.targetId,
      unlikeDto.targetType,
      unlikeDto.userId,
    );
  }

  @Post('tags')
  async addTag(@Body() createTagDto: any) {
    return this.postsService.addTag(createTagDto);
  }

  @Post(':originalPostId/shares')
  async sharePost(
    @Param('originalPostId') originalPostId: string,
    @Body() createShareDto: any,
  ) {
    return this.postsService.sharePost(originalPostId, createShareDto);
  }
}
