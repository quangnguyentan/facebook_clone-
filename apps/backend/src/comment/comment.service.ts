import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Comment } from './entities/comment.entity';

@Injectable()
export class CommentService {
  constructor(
    @InjectModel(Comment.name) private readonly commentModel: Model<Comment>,
  ) {}

  async createComment(createCommentDto: {
    postId: string;
    authorId: string;
    content: string;
    parentCommentId?: string;
  }): Promise<Comment> {
    const comment = new this.commentModel(createCommentDto);
    return comment.save();
  }

  async getCommentsByPost(postId: string): Promise<Comment[]> {
    return this.commentModel
      .find({ postId })
      .populate('authorId', 'username profilePicture')
      .exec();
  }

  async getCommentById(id: string): Promise<Comment> {
    const comment = await this.commentModel
      .findById(id)
      .populate('authorId')
      .exec();
    if (!comment) throw new NotFoundException('Comment not found');
    return comment;
  }

  async updateComment(
    id: string,
    updateDto: { content: string },
  ): Promise<Comment> {
    const comment = await this.commentModel.findByIdAndUpdate(id, updateDto, {
      new: true,
    });
    if (!comment) throw new NotFoundException('Comment not found');
    return comment;
  }

  async deleteComment(id: string): Promise<void> {
    const comment = await this.commentModel.findById(id);
    if (!comment) throw new NotFoundException('Comment not found');
    await this.commentModel.findByIdAndDelete(id);
  }

  async likeComment(id: string): Promise<Comment> {
    const comment = await this.commentModel.findByIdAndUpdate(
      id,
      { $inc: { likesCount: 1 } },
      { new: true },
    );
    if (!comment) throw new NotFoundException('Comment not found');
    return comment;
  }
}
