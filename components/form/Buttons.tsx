'use client';

import { Spinner } from '@/components/ui/spinner';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { SignInButton } from '@clerk/nextjs';
import { FaRegHeart, FaHeart } from 'react-icons/fa';
import { LuTrash2, LuSquarePen } from 'react-icons/lu';

type BtnSize = 'default' | 'lg' | 'sm';

type SubmitButtonProps = {
    className?: string;
    text?: string;
    size?: BtnSize;
};

export function SubmitButton({
    className = '',
    text = 'submit',
    size = 'lg',
}: SubmitButtonProps) {
    const { pending } = useFormStatus();

    return (
        <Button
            type="submit"
            size={size}
            disabled={pending}
            className={cn('capitalize hover:cursor-pointer', className)}
        >
            {pending ? (
                <>
                    <Spinner />
                    Please wait...
                </>
            ) : (
                text
            )}
        </Button>
    );
}

type ActionType = 'edit' | 'delete';

export function IconButton({ actionType }: { actionType: ActionType }) {
    const { pending } = useFormStatus();
    const renderIcon = () => {
        switch (actionType) {
            case 'edit':
                return <LuSquarePen />;
            case 'delete':
                return <LuTrash2 />;
            default:
                const never: never = actionType;
                throw new Error(`Invalid action type: ${never}`);
        }
    };

    return (
        <Button
            type="submit"
            size="icon"
            variant="link"
            className="p-2 cursor-pointer"
        >
            {pending ? <Spinner /> : renderIcon()}
        </Button>
    );
}

export function CardSignInButton() {
    return (
        <SignInButton mode="modal">
            <Button
                type="button"
                variant="outline"
                size="icon"
                className="p-2 cursor-pointer"
                asChild
            >
                <FaRegHeart />
            </Button>
        </SignInButton>
    );
}

export function CardSubmitButton({ isFavorite }: { isFavorite: boolean }) {
    const { pending } = useFormStatus();

    return (
        <Button
            type="submit"
            variant="outline"
            size="icon"
            className="p-2 cursor-pointer"
        >
            {pending ? <Spinner /> : isFavorite ? <FaHeart /> : <FaRegHeart />}
        </Button>
    );
}

export function ProductSignInButton() {
    return (
        <SignInButton mode="modal">
            <Button
                type="button"
                className="mt-8 capitalize hover:cursor-pointer"
            >
                sign in
            </Button>
        </SignInButton>
    );
}
