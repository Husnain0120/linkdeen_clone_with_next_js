'use server';

import { AddPostRequestBody } from '@/app/api/posts/route';
import { containerName, generateSASToken } from '@/lib/generateSASToken';
import { Post } from '@/mongodb/models/post.models';
import { IUser } from '@/types/user.type';
import { BlobServiceClient } from '@azure/storage-blob';
import { auth, currentUser } from '@clerk/nextjs/server';
import { randomUUID } from 'crypto';
import { revalidatePath } from 'next/cache';

export default async function createPostAction(formData: FormData) {
  // Get the authenticated user session (Clerk)
  const user2 = await auth();
  console.log(user2);

  // Get the full current user object from Clerk
  const user = await currentUser();
  console.log('User: ', user);

  // Guard against unauthenticated users.
  // This also narrows `user` from `User | null` to `User`,
  // so `user.id` is `string` (not `string | undefined`).
  if (!user) {
    throw new Error('User not Authenticated');
  }

  // Extract form fields
  const postInput = formData.get('postInput') as string;
  const image = formData.get('image') as File;

  let image_Url: string | undefined;

  // Nothing to post if there is no text
  if (!postInput) {
    return;
  }

  // Build the user object stored with the post
  // (user is guaranteed non-null here after the guard above)
  const userDB: IUser = {
    userId: user.id,
    userImage: user.imageUrl || '',
    firstName: user.firstName || '',
    lastName: user.lastName || '',
  };

  try {
    if (image && image.size > 0) {
      // ------------------------------------------------------------
      // 1. Upload image to Azure Blob Storage (only if an image exists)
      // ------------------------------------------------------------
      console.log('Uploading image to Azure Blob Storage...', image);

      const accountName = process.env.AZURE_STORAGE_NAME;
      const sasToken = await generateSASToken(); // Get the SAS token

      if (!sasToken) {
        throw new Error('Failed to generate SAS token');
      }

      // BlobServiceClient with SAS token appended to the URL
      const blobServiceClient = new BlobServiceClient(
        `https://${accountName}.blob.core.windows.net?${sasToken}`
      );

      const containerClient =
        blobServiceClient.getContainerClient(containerName);

      // Unique file name using UUID + timestamp
      const timestamp = new Date().getTime();
      const file_name = `${randomUUID()}_${timestamp}.png`;

      const blockBlobClient = containerClient.getBlockBlobClient(file_name);

      // Convert File -> ArrayBuffer for upload
      const imageBuffer = await image.arrayBuffer();

      // Upload the image with the correct content type
      const res = await blockBlobClient.uploadData(imageBuffer, {
        blobHTTPHeaders: {
          blobContentType: image.type, // Set the correct MIME type
        },
      });

      // The URL of the uploaded image
      image_Url = res._response.request.url;

      console.log('File uploaded successfully!', image_Url);

      // ------------------------------------------------------------
      // 2. Create the post in the database (with image)
      // ------------------------------------------------------------
      // Use `satisfies` instead of a type annotation so TS keeps the
      // inferred type (string | undefined) rather than widening to
      // (string | null | undefined), which Mongoose rejects.
      const body = {
        text: postInput,
        imageUrl: image_Url,
        user: userDB,
      } satisfies AddPostRequestBody;

      await Post.create(body);
    } else {
      // ------------------------------------------------------------
      // 1. Create the post in the database (without an image)
      // ------------------------------------------------------------
      // Use `satisfies` here too so the shape is validated against
      // AddPostRequestBody without widening the inferred type.
      const body = {
        user: userDB,
        text: postInput,
      } satisfies AddPostRequestBody;

      await Post.create(body);
    }
  } catch (error) {
    // Log the real error for debugging
    console.error('Failed to create post', error);
    // Throw a generic error for the user
    throw new Error('Failed to create Post');
  }

  // Revalidate the home page so the new post appears
  revalidatePath('/');
}
