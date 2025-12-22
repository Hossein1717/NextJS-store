import Link from 'next/link';
import { Button } from '../ui/button';
import { GoHomeFill } from 'react-icons/go';

function Logo() {
    return (
        <Button size="icon" asChild>
            <Link href="/">
                <GoHomeFill className="w-6 h-6" />
            </Link>
        </Button>
    );
}

export default Logo;
