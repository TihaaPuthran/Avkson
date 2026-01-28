# EmailJS Setup Instructions for Contact Form

## Step 1: Create EmailJS Account

1. Go to https://www.emailjs.com/
2. Click "Sign Up" (free account)
3. Verify your email

## Step 2: Add Email Service

1. Go to "Email Services" in dashboard
2. Click "Add New Service"
3. Choose "Gmail" (recommended)
4. Connect your Gmail account: **avksonlifescience@gmail.com**
5. Note the **Service ID** (e.g., `service_abc123`)

## Step 3: Create Email Template

1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template:

**Template Name:** contact_form

**Subject:** New Enquiry from {{from_name}}

**Content:**
```
New contact enquiry received:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}

Message:
{{message}}

---
This enquiry was sent from AVKSON Lifescience website.
```

**To Email:** 
- Add: avksonlifescience@gmail.com
- Add: plantavksonlifescience@gmail.com

4. Save and note the **Template ID** (e.g., `template_xyz789`)

## Step 4: Get Public Key

1. Go to "Account" → "General"
2. Copy your **Public Key** (e.g., `AbCdEfGhIjKlMnOp`)

## Step 5: Update Your Code

Open: `AvksonBlazorApp/AvksonLifescience/wwwroot/index.html`

Replace these values:

```javascript
emailjs.init({
    publicKey: "YOUR_PUBLIC_KEY", // Replace with your actual public key
});

window.sendEmail = function(name, email, phone, message) {
    return emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        // Replace SERVICE_ID and TEMPLATE_ID
```

**Example:**
```javascript
emailjs.init({
    publicKey: "AbCdEfGhIjKlMnOp",
});

window.sendEmail = function(name, email, phone, message) {
    return emailjs.send("service_abc123", "template_xyz789", {
```

## Step 6: Test

1. Stop the running app (Ctrl+C)
2. Restart: `dotnet run`
3. Go to Contact page
4. Fill form and submit
5. Check both email inboxes

## Troubleshooting

**If emails not received:**
- Check spam folder
- Verify Service ID, Template ID, and Public Key are correct
- Check EmailJS dashboard for send logs
- Ensure Gmail account is connected properly

**Free Tier Limits:**
- 200 emails/month
- Upgrade if you need more

## Alternative: SMTP (No EmailJS)

If you prefer direct SMTP without EmailJS, let me know and I'll provide that solution instead.
