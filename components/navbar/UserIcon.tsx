import { LuUser } from 'react-icons/lu';
import { currentUser, auth } from '@clerk/nextjs/server';
//auth is a sync way to get only the user ID
import Image from 'next/image';

async function UserIcon() {
    const user = await currentUser();
    const profileImage = user?.imageUrl;

    if (profileImage) {
        return (
            <Image
                src={profileImage}
                alt="user-image"
                width={58}
                height={58}
                className="w-4 h-4 rounded-full object-cover"
                priority
            />
        );
    }

    return <LuUser className="w-6 h-6 bg-primary rounded-full text-white" />;
}

export default UserIcon;
