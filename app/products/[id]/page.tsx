import EmptyList from '@/components/global/EmptyList';
import FavoriteToggleButton from '@/components/products/FavoriteToggleButton';
import AddToCart from '@/components/single-product/AddToCart';
import BreadCrumbs from '@/components/single-product/BreadCrumbs';
import ProductRating from '@/components/single-product/ProductRating';
import { fetchSingleProduct } from '@/utils/actions';
import { formatCurrency } from '@/utils/format';
import Image from 'next/image';

async function SingleProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const resolvedParams = await params;
    const product = await fetchSingleProduct(resolvedParams.id);

    if (!product) {
        return <EmptyList />;
    }

    const { name, image, company, description, price } = product;
    const dollarsAmount = formatCurrency(price);

    return (
        <section>
            <BreadCrumbs name={name} />
            <div className="mt-6 grid gap-y-8 lg:grid-cols-2 lg:gap-x-16">
                {/* IMG FIRST COL */}
                <div className="relative h-full">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                        priority
                        className="w-full rounded object-cover"
                    />
                </div>
                {/* PRODUCT INFO SECOND COL */}
                <div>
                    <div className="flex gap-x-8 items-center">
                        <h1 className="text-3xl font-bold capitalize">
                            {name}
                        </h1>
                        <FavoriteToggleButton productId={resolvedParams.id} />
                    </div>
                    <ProductRating productId={resolvedParams.id} />
                    <h4 className="text-xl mt-2">{company}</h4>
                    <p className="mt-3 text-md bg-muted inline-block p-2 rounded">
                        {dollarsAmount}
                    </p>
                    <p className="mt-6 leading-8 text-muted-foreground">
                        {description}
                    </p>
                    <AddToCart productId={resolvedParams.id} />
                </div>
            </div>
        </section>
    );
}

export default SingleProductPage;
