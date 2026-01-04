import { formatCurrency } from '@/utils/format';
import Image from 'next/image';
import Link from 'next/link';

export const FirstColumn = ({
    image,
    name,
}: {
    image: string;
    name: string;
}) => {
    return (
        <div className="w-24 h-24 relative sm:w-32 sm:h-32">
            <Image
                src={image}
                alt={name}
                fill
                sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33nw"
                priority
                className="w-full rounded-md object-cover"
            />
        </div>
    );
};

export const SecondColumn = ({
    name,
    company,
    productId,
}: {
    name: string;
    company: string;
    productId: string;
}) => {
    return (
        <div className="sm:w-48">
            <Link href={`/products/${productId}`}>
                <h3 className="capitalize font-medium hover:underline">
                    {name}
                </h3>
                <h4 className="mt-2 capitalize text-xs">{company}</h4>
            </Link>
        </div>
    );
};

export const FourthColumn = ({ price }: { price: number }) => {
    return <p className="font-medium md:ml-auto">{formatCurrency(price)}</p>;
};
