'use server';

import { ICommentBase } from '@/mongodb/models/comment.models';
import { Post } from '@/mongodb/models/post.models';
import { IUser } from '@/types/user.type';
import { currentUser } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';

export default async function createCommentAction(
  postId: string,
  formData: FormData
) {
  try {
    const user = await currentUser();

    if (!user?.id) {
      throw new Error('User not authenticated');
    }

    const commentInput = formData.get('commentInput') as string;

    if (!postId) {
      throw new Error('Post id is required');
    }

    if (!commentInput?.trim()) {
      throw new Error('Comment input is required');
    }

    const userDB: IUser = {
      userId: user.id,
      userImage: user.imageUrl || '',
      firstName: user.firstName || '',
      lastName: user.lastName || '',
    };

    const post = await Post.findById(postId);

    if (!post) {
      throw new Error('Post not found');
    }

    const comment: ICommentBase = {
      user: userDB,
      text: commentInput.trim(),
    };

    await post.commentOnPost(comment);

    revalidatePath('/');

    return {
      success: true,
      message: 'Comment added successfully',
    };
  } catch (error: unknown) {
    console.error('Create Comment Error:', error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : 'An unexpected error occurred while adding the comment',
    };
  }
}
