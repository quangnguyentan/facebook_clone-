import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import { FollowModule } from './follow/follow.module';
import { ReelModule } from './reel/reel.module';
import { FriendModule } from './friend/friend.module';
import { PostModule } from './post/post.module';
import { CommentModule } from './comment/comment.module';
import { LikeModule } from './like/like.module';
import { TagModule } from './tag/tag.module';
import { ShareModule } from './share/share.module';
import { GroupModule } from './group/group.module';
import { NotificationModule } from './notification/notification.module';
import { ConversationModule } from './conversation/conversation.module';
import { MessageModule } from './message/message.module';
import { StoryModule } from './story/story.module';
import { PageModule } from './page/page.module';
import { EventModule } from './event/event.module';
import { AlbumModule } from './album/album.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '.env.local'],
    }),
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017',
      {
        dbName: process.env.MONGODB_DBNAME || 'facebook_clone',
      },
    ),

    UserModule,
    FollowModule,
    ReelModule,
    FriendModule,
    PostModule,
    CommentModule,
    LikeModule,
    TagModule,
    ShareModule,
    GroupModule,
    NotificationModule,
    ConversationModule,
    MessageModule,
    StoryModule,
    PageModule,
    EventModule,
    AlbumModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
