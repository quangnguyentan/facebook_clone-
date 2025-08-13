import { Module } from '@nestjs/common';
import { PostService } from './post.service';
import { PostController } from './post.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Post, PostSchema } from './entities/post.entity';
import { Comment, CommentSchema } from 'src/comment/entities/comment.entity';
import { Like, LikeSchema } from 'src/like/entities/like.entity';
import { Tag, TagSchema } from 'src/tag/entities/tag.entity';
import { Share, ShareSchema } from 'src/share/entities/share.entity';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Post.name, schema: PostSchema },
      { name: Comment.name, schema: CommentSchema },
      { name: Like.name, schema: LikeSchema },
      { name: Tag.name, schema: TagSchema },
      { name: Share.name, schema: ShareSchema },
    ]),
  ],
  controllers: [PostController],
  providers: [PostService],
})
export class PostModule {}
