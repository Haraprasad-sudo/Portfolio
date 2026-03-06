import emailjs from '@emailjs/browser';
import { ContactFormValues } from './formValidation';

// Initialize EmailJS with public key
emailjs.init('upPsz_Au7LM7W3whs');

/**
 * EmailJS Configuration
 * 
 * To set up EmailJS for the contact form:
 * 1. Create an account at https://www.emailjs.com/
 * 2. Set up an email service (Gmail, Outlook, etc.)
 * 3. Create an email template with variables:
 *    - {{user_name}} - The sender's name
 *    - {{user_email}} - The sender's email
 *    - {{user_phone}} - The sender's phone number (optional)
 *    - {{message}} - The message content
 * 4. Get your Service ID, Template ID, and Public Key
 * 5. Add these values to the .env file:
 *    VITE_EMAILJS_SERVICE_ID=your_service_id
 *    VITE_EMAILJS_TEMPLATE_ID=your_template_id
 *    VITE_EMAILJS_PUBLIC_KEY=your_public_key
 */

// EmailJS service configuration
// Hardcoded credentials (for testing only - in production, these should be environment variables)
const SERVICE_ID = 'service_e0xvrir';
const TEMPLATE_ID = 'template_3dm7nu8';
const PUBLIC_KEY = 'upPsz_Au7LM7W3whs';

export const sendEmail = async (data: ContactFormValues): Promise<void> => {
  try {
    // EmailJS is now configured with hardcoded credentials
    console.log("EmailJS Configuration:", {
      SERVICE_ID,
      TEMPLATE_ID,
      PUBLIC_KEY_LENGTH: PUBLIC_KEY.length
    });
    
    console.log("Sending email via EmailJS with parameters");
    
    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      data,
      PUBLIC_KEY
    );
    
    console.log("EmailJS Response:", response);
    
    if (response.status !== 200) {
      throw new Error(`Error ${response.status}: Failed to send email`);
    }
    
    console.log("Email sent successfully with status:", response.status);
    // Success, don't return anything as the function is void
  } catch (error) {
    console.error('Email service error:', error);
    throw error;
  }
};
