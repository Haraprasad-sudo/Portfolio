import { z } from 'zod';

// Contact form validation schema
export const contactFormSchema = z.object({
  user_name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  user_email: z.string().email({ message: 'Please enter a valid email address' }),
  user_phone: z.string().optional(),
  message: z.string().min(10, { message: 'Message must be at least 10 characters' })
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
