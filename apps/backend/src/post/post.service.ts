import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post } from './entities/post.entity';
import { Comment } from 'src/comment/entities/comment.entity';
import { Like } from 'src/like/entities/like.entity';
import { Tag } from 'src/tag/entities/tag.entity';
import { Share } from 'src/share/entities/share.entity';

@Injectable()
export class PostService {
  constructor(
    @InjectModel(Post.name) private readonly postModel: Model<Post>,
    @InjectModel(Comment.name) private readonly commentModel: Model<Comment>,
    @InjectModel(Like.name) private readonly likeModel: Model<Like>,
    @InjectModel(Tag.name) private readonly tagModel: Model<Tag>,
    @InjectModel(Share.name) private readonly shareModel: Model<Share>,
  ) {}

  async createPost(createPostDto: any): Promise<Post> {
    const post = new this.postModel(createPostDto);
    return post.save();
  }

  async findAllPosts(): Promise<Post[]> {
    return this.postModel.find().exec();
  }

  async findPostById(id: string): Promise<Post> {
    const post = await this.postModel.findById(id).exec();
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async updatePost(id: string, updatePostDto: any): Promise<Post> {
    const post = await this.postModel.findByIdAndUpdate(id, updatePostDto, {
      new: true,
    });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async deletePost(id: string): Promise<void> {
    await this.postModel.findByIdAndDelete(id);
  }

  // Comment functions
  async addComment(postId: string, createCommentDto: any): Promise<Comment> {
    const comment = new this.commentModel({ postId, ...createCommentDto });
    await this.postModel.findByIdAndUpdate(postId, {
      $inc: { commentsCount: 1 },
    });
    return comment.save();
  }

  async replyComment(commentId: string, createReplyDto: any): Promise<Comment> {
    const parentComment = await this.commentModel.findById(commentId);
    if (!parentComment) throw new NotFoundException('Parent comment not found');
    const reply = new this.commentModel({
      parentCommentId: commentId,
      postId: parentComment.postId,
      ...createReplyDto,
    });
    await this.postModel.findByIdAndUpdate(parentComment.postId, {
      $inc: { commentsCount: 1 },
    });
    return reply.save();
  }

  // Like functions
  async likeTarget(
    targetId: string,
    targetType: string,
    userId: string,
    reactionType: string,
  ): Promise<Like> {
    const existing = await this.likeModel.findOne({
      targetId,
      targetType,
      userId,
    });
    if (existing) throw new BadRequestException('Already liked');
    const like = new this.likeModel({
      targetId,
      targetType,
      userId,
      reactionType,
    });
    // Update count
    if (targetType === 'Post')
      await this.postModel.findByIdAndUpdate(targetId, {
        $inc: { likesCount: 1 },
      });
    else if (targetType === 'Comment')
      await this.commentModel.findByIdAndUpdate(targetId, {
        $inc: { likesCount: 1 },
      });
    // Add for Reel if needed
    return like.save();
  }

  async unlikeTarget(
    targetId: string,
    targetType: string,
    userId: string,
  ): Promise<void> {
    const like = await this.likeModel.findOneAndDelete({
      targetId,
      targetType,
      userId,
    });
    if (!like) throw new BadRequestException('Not liked');
    // Update count
    if (targetType === 'Post')
      await this.postModel.findByIdAndUpdate(targetId, {
        $inc: { likesCount: -1 },
      });
    else if (targetType === 'Comment')
      await this.commentModel.findByIdAndUpdate(targetId, {
        $inc: { likesCount: -1 },
      });
  }

  // Tag functions
  async addTag(createTagDto: any): Promise<Tag> {
    const tag = new this.tagModel(createTagDto);
    return tag.save();
  }

  // Share functions
  async sharePost(originalPostId: string, createShareDto: any): Promise<Share> {
    const share = new this.shareModel({ originalPostId, ...createShareDto });
    await this.postModel.findByIdAndUpdate(originalPostId, {
      $inc: { sharesCount: 1 },
    });
    return share.save();
  }
}
