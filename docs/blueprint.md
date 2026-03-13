# **App Name**: CréditoRápido

## Core Features:

- Dynamic Loan Simulator: Allow users to interactively select loan amounts (R$500-R$10.000) and installment plans, with real-time display of calculated payment details based on a 40% compound monthly interest rate.
- Multi-step Application Form: A guided, multi-step registration process collecting user personal, address, and financial data with input validation and clear navigation.
- Address Autofill (ViaCEP Integration): Automatically populate address fields by integrating with the ViaCEP API upon the user entering a postal code (CEP).
- Robust Form Input Handling: Implement client-side input masking for sensitive data (CPF, phone, currency) and comprehensive validation for all form fields to ensure data integrity.
- Application Status Confirmation: After form submission, present a dedicated confirmation page detailing next steps, including instructions for app download and document upload, with visual feedback.
- Responsive Design System: Ensure the entire application's layout adapts seamlessly to different screen sizes, providing an optimal user experience on both mobile and desktop devices.

## Style Guidelines:

- Primary accent color: A deep, professional green (#0A4F2E), selected to convey trust and reliability, standing out against lighter backgrounds.
- Background color: A soft off-white (#F5F5F0), creating a clean, modern, and spacious canvas for the application content.
- Highlight/Detail color: An elegant gold (#C9A84C), used for subtle details, icons, and special calls to action to add a premium touch.
- Headline and body font: 'Raleway' (sans-serif) for its modern, clean, and professional appearance, ensuring high readability across all sections. Note: currently only Google Fonts are supported.
- Utilize a consistent set of minimalist and professional icons, such as checkmarks (✅), security locks (🔒), and a lightning bolt (⚡) for speed, complementing the brand identity.
- A 'mobile-first' responsive layout ensures optimal viewing on all devices, featuring a fixed top navigation bar and a prominent central loan simulator on the homepage, transitioning to a guided multi-step form.
- Implement subtle CSS transitions for smooth state changes, an animated progress bar for form steps, and dynamic feedback such as pulsing checkmark icons and an animated timer to enhance user engagement and provide immediate feedback.