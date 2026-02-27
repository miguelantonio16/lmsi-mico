# LMSI Project Setup Guide

## Recent Updates

### 1. **New SVG Logo**
- Replaced the old image logo with a custom SVG logo
- Logo features: Red/Orange rays, Purple center with vertical stripes, Gold diamond accents
- Integrated into Header, Footer, and Reviews section

### 2. **Updated Color Palette**
- **Primary**: Red/Orange (#D32F2F - roughly 0 72% 44%)
- **Secondary**: Deep Purple (#4A148C - roughly 270 56% 28%)
- **Accent**: Gold (#FFC107 - roughly 45 100% 52%)
- All components now use this color scheme for better visual consistency

### 3. **Enhanced Reviews Section**
- Added company logo badges next to reviewer names
- Logos display initials with color-coded backgrounds
- Better visual hierarchy with logo, name, and company information

### 4. **Email Functionality for Inquire Section**
The inquiry form now sends emails to: **micoosayson1@gmail.com**

### Setup Instructions for EmailJS

To enable email functionality, follow these steps:

#### Step 1: Create an EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up for a free account
3. Verify your email

#### Step 2: Set Up Email Service
1. In the EmailJS dashboard, go to "Email Services"
2. Click "Add Service"
3. Choose your email provider (Gmail recommended)
4. Follow the instructions to connect your email
5. Note your **Service ID** (looks like: `service_xxxxxxxxxx`)

#### Step 3: Create Email Template
1. Go to "Email Templates" in the dashboard
2. Click "Create New Template"
3. Name it: `template_lmsi_inquiry`
4. Use the following template:

```
Subject: New Inquiry from {{from_name}}

From: {{from_name}} <{{from_email}}>
Company: {{company}}

Message:
{{message}}
```

4. Note your **Template ID** (looks like: `template_xxxxxxxxxx`)

#### Step 4: Get Your Public Key
1. Go to "Account" > "API Keys"
2. Copy your **Public Key** (looks like: `xxxxxxxxxxxxxxxxxxxxxxxx`)

#### Step 5: Update the Code
Open `src/components/InquireSection.tsx` and replace:
- `"YOUR_PUBLIC_KEY_HERE"` with your actual public key
- `"service_lmsi"` with your Service ID
- `"template_lmsi_inquiry"` with your Template ID

Example:
```typescript
emailjs.init("abc123xyz456789abc123xyz456789");

// In handleSubmit function:
await emailjs.send(
  "service_abc123xyz", // Your Service ID
  "template_xyz789abc", // Your Template ID
  {
    to_email: "micoosayson1@gmail.com",
    from_name: formData.name,
    from_email: formData.email,
    company: formData.company || "Not provided",
    message: formData.message,
  }
);
```

#### Step 6: Test the Form
1. Run `npm run dev`
2. Navigate to the "Inquire With Us" section
3. Fill out the form and click "Send Inquiry"
4. Check the email inbox for the inquiry

### Files Modified
- ✅ `src/components/LMSILogo.tsx` - New SVG logo component
- ✅ `src/index.css` - Updated color variables
- ✅ `src/components/Header.tsx` - Using new logo
- ✅ `src/components/Footer.tsx` - Using new logo
- ✅ `src/components/ReviewsCarousel.tsx` - Added company logos
- ✅ `src/components/InquireSection.tsx` - Added email functionality

### Features Added
- 🎨 Brand-aligned color palette
- 📧 Working email inquiry system
- 🏢 Company logo badges in reviews
- ✨ Enhanced visual design with new SVG logo
- 📱 Responsive design maintained
- ⚡ Loading states and error handling in forms

### Notes
- Free tier of EmailJS allows 200 emails/month
- For production, consider upgrading to paid plan
- Make sure to keep your Public Key and credentials secure
