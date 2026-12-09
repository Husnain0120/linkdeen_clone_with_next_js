import NetworkStatus from '@/components/NetworkStatus';
import PostFeed from '@/components/PostFeed';
import PostForm from '@/components/PostForm';
import ReloadPostsButton from '@/components/ReloadPostsButton';
import UserInformation from '@/components/UserInformation';
import Widget from '@/components/widget';
import connectDB from '@/mongodb/db';
import { Post } from '@/mongodb/models/post.models';
import { Show } from '@clerk/nextjs';

export const revalidate = 0;

export default async function Feed() {
  await connectDB();
  const posts = await Post.getAllPost();

  return (
    // ✅ MAGIC FIX: 'items-start' add kiya gaya hai taaki sidebars stretch na hon aur sticky properly kaam kare.
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 lg:gap-6 pt-4 pb-12 items-start w-full">
      {/* ============ LEFT SIDEBAR — User Info ============ */}
      {/* ✅ Left Sidebar bhi sticky hai */}
      <aside className="hidden md:block md:col-span-3 sticky top-20 h-fit">
        <div className="space-y-3">
          <Show when={'signed-in'}>
            <UserInformation posts={posts} />
          </Show>
        </div>
      </aside>

      {/* ============ CENTER — Feed ============ */}
      <div className="col-span-1 md:col-span-9 lg:col-span-6 flex flex-col gap-3 min-w-0">
        <NetworkStatus />

        <Show when={'signed-in'}>
          <div>
            <PostForm />
          </div>
        </Show>

        <PostFeed posts={posts} />

        <ReloadPostsButton />
      </div>

      {/* ============ RIGHT SIDEBAR — Widget ============ */}
      {/* ✅ Right Sidebar bhi sticky hai, aur inner scroll hata diya gaya hai */}
      <aside className="hidden lg:block lg:col-span-3 sticky top-20 h-fit">
        <div className="space-y-3 pb-6">
          <Widget />
        </div>
      </aside>
    </div>
  );
}
