import { Skeleton } from '../ui/skeleton';

function LoadingSingleProduct() {
    return (
        <div>
            <section>
                <div className="mt-6 grid gap-y-8 lg:grid-cols-2 lg:gap-x-16">
                    {/* IMG FIRST COL */}
                    <div>
                        <Skeleton className="w-full h-full" />
                    </div>
                    {/* PRODUCT INFO SECOND COL */}
                    <div>
                        <Skeleton className="mb-6 h-9" />
                        <Skeleton className="mt-2 h-7" />
                        <Skeleton className="mt-16 h-56" />
                        <Skeleton className="mt-8 w-31 h-10" />
                    </div>
                </div>
            </section>
        </div>
    );
}

export default LoadingSingleProduct;
