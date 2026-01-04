import Link from 'next/link';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from '../ui/dropdown-menu';
import { Button } from '../ui/button';
import { LuAlignLeft } from 'react-icons/lu';
import { links } from '@/utils/links';
import SignOutLink from './SignOutLink';
import UserIcon from './UserIcon';
import { SignedIn, SignedOut, SignInButton, SignUpButton } from '@clerk/nextjs';
import { auth } from '@clerk/nextjs/server';

async function LinksDropdown() {
    const { userId } = await auth();
    const isAdmin = userId === process.env.ADMIN_USER_ID;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild className="hover:cursor-pointer">
                <Button variant="outline" className="flex gap-4 max-w-25">
                    <LuAlignLeft className="w-6 h-6" />
                    <UserIcon />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-40" align="start" sideOffset={10}>
                <SignedOut>
                    <DropdownMenuItem>
                        <SignInButton mode="modal">
                            <button className="w-full text-left hover:cursor-pointer">
                                Login
                            </button>
                        </SignInButton>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                        <SignUpButton mode="modal">
                            <button className="w-full text-left hover:cursor-pointer">
                                Register
                            </button>
                        </SignUpButton>
                    </DropdownMenuItem>
                </SignedOut>
                <SignedIn>
                    {links.map((link) => {
                        if (link.label === 'dashboard' && !isAdmin) {
                            return null;
                        }

                        return (
                            <DropdownMenuItem key={link.href}>
                                <Link
                                    href={link.href}
                                    className="capitalize w-full"
                                >
                                    {link.label}
                                </Link>
                            </DropdownMenuItem>
                        );
                    })}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                        <SignOutLink />
                    </DropdownMenuItem>
                </SignedIn>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export default LinksDropdown;
