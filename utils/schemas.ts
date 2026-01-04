import { z } from 'zod';

export const productSchema = z.object({
    name: z
        .string()
        .min(4, {
            error: 'Name must be at least 2 characters',
        })
        .max(100, {
            error: 'Name must be less than 100 characters',
        }),
    company: z.string().min(4),
    description: z.string().refine(
        (description) => {
            const wordCount = description.split(' ').length;

            return wordCount >= 10 && wordCount <= 1000;
        },
        {
            error: 'Description must be between 10 and 1000 words',
        }
    ),
    featured: z.coerce.boolean(),
    price: z.coerce.number().int().min(0, {
        error: 'Price must be a positive number',
    }),
});

export const imageSchema = z.object({
    image: validateImageFile(),
});

export const reviewSchema = z.object({
    productId: z.string().refine((value) => value !== '', {
        error: 'Product ID cannot be empty',
    }),
    authorName: z.string().refine((value) => value !== '', {
        error: 'Author name cannot be empty',
    }),
    authorImageUrl: z.string().refine((value) => value !== '', {
        error: 'Author image URL cannot be empty',
    }),
    rating: z.coerce
        .number()
        .int()
        .min(1, { error: 'Rating must be at least 1' })
        .max(5, { error: 'Rating must be at most 5' }),
    comment: z
        .string()
        .min(10, { error: 'Comment must be at least 10 characters long' })
        .max(1000, { error: 'Comment must be at most 1000 characters long' }),
});

// helper functions
export function customValidateShema<T>(shema: z.ZodType<T>, data: unknown): T {
    const result = shema.safeParse(data);

    if (!result.success) {
        const errors = result.error.issues.map((issue) => issue.message);

        throw new Error(errors.join(', ') + '.');
    }

    return result.data;
}

function validateImageFile() {
    const maxUploadSize = 1024 * 1024;
    const acceptedFileTypes = ['image/'];

    return z
        .instanceof(File)
        .refine((file) => {
            return !file || file.size <= maxUploadSize;
        }, 'File size must be less than 1MB')
        .refine((file) => {
            return (
                !file ||
                acceptedFileTypes.some((type) => file.type.startsWith(type))
            );
        }, 'File must be an image');
}
//
