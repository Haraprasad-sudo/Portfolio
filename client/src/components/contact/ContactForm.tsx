import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { sendEmail } from '@/utils/emailService';
import { useToast } from '@/hooks/use-toast';

const contactFormSchema = z.object({
  user_name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  user_email: z.string().email({ message: 'Please enter a valid email address' }),
  user_phone: z.string().optional(),
  message: z.string().min(10, { message: 'Message must be at least 10 characters' })
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      user_name: '',
      user_email: '',
      user_phone: '',
      message: ''
    }
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    
    try {
      // EmailJS credentials are now hardcoded in emailService.ts
      console.log("Starting to send email with data:", {
        name: data.user_name,
        email: data.user_email,
        phone: data.user_phone,
        messageLength: data.message.length
      });
      
      await sendEmail(data);
      console.log("Email sent successfully");
      
      toast({
        title: "Message sent!",
        description: "Thanks for reaching out, I'll get back to you soon.",
        variant: "default",
      });
      
      reset();
    } catch (error) {
      console.error('Failed to send email:', error);
      
      toast({
        title: "Message failed to send",
        description: "There was an error sending your message. Please try again or contact directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-heading font-bold text-gray-800 mb-6">Send Me a Message</h2>
      <motion.form 
        ref={formRef}
        className="space-y-6" 
        onSubmit={handleSubmit(onSubmit)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <input 
            type="text" 
            id="name" 
            {...register('user_name')}
            className={`w-full px-4 py-3 border ${errors.user_name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors`} 
          />
          {errors.user_name && (
            <p className="mt-1 text-sm text-red-500">{errors.user_name.message}</p>
          )}
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input 
            type="email" 
            id="email" 
            {...register('user_email')}
            className={`w-full px-4 py-3 border ${errors.user_email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors`} 
          />
          {errors.user_email && (
            <p className="mt-1 text-sm text-red-500">{errors.user_email.message}</p>
          )}
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone (Optional)</label>
          <input 
            type="tel" 
            id="phone" 
            {...register('user_phone')}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors" 
          />
        </div>
        
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
          <textarea 
            id="message" 
            {...register('message')}
            rows={5} 
            className={`w-full px-4 py-3 border ${errors.message ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors resize-none`} 
          ></textarea>
          {errors.message && (
            <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
          )}
        </div>
        
        <div>
          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full px-6 py-3 bg-primary hover:bg-primary-700 text-white font-medium rounded-lg transition-colors flex justify-center items-center ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
              </>
            ) : 'Send Message'}
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default ContactForm;
