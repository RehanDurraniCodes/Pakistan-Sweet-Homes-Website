# Pakistan Sweet Home - Responsive Website

A fully functional, responsive front-end website for Pakistan Sweet Home, an NGO providing care and support for orphaned children in Pakistan.

## 📋 Project Overview

This website demonstrates professional web design with all modern front-end technologies and best practices. It showcases the mission, programs, and ways to get involved with Pakistan Sweet Home.

## 📁 Project Structure

```
pakistan sweet home/
│
├── html/
│   └── index.html          # Main HTML file with all sections
│
├── css/
│   └── styles.css          # Complete styling and responsive design
│
├── js/
│   └── script.js           # JavaScript for interactivity and validation
│
├── images/                 # Folder for images (placeholder icons used)
│
└── README.md               # This file
```

## ✨ Features Implemented

### 1. **Responsive Design**
- Mobile-first approach
- Breakpoints at 768px and 480px
- Flexible grid layouts
- Responsive images and icons
- Works perfectly on desktop, tablet, and mobile

### 2. **Navigation Bar**
- Fixed navigation with logo and menu
- Hamburger menu for mobile devices
- Smooth hover effects and transitions
- Smooth scrolling between sections
- Active section highlighting

### 3. **Multiple Sections/Pages**
- **Home** - Hero section with call-to-action buttons
- **About** - Mission statement with statistics
- **Programs** - 6 service cards showcasing different programs
- **Gallery** - Children's success stories
- **Donate** - Donation form with validation
- **Sponsor** - Sponsorship registration with password rules
- **Contact** - Contact information and details
- **Footer** - Social media links and copyright info

### 4. **Form Validation**

#### Donation Form
- ✓ Full name (minimum 3 characters)
- ✓ Email validation (RFC format)
- ✓ Amount validation (minimum PKR 100)
- ✓ Phone number validation
- ✓ Optional message field
- ✓ Real-time error messages

#### Sponsorship Form
- ✓ Full name validation
- ✓ Email validation
- ✓ Password requirements (real-time feedback):
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one number
  - At least one special character
- ✓ Confirm password matching
- ✓ Sponsorship amount selection
- ✓ Success confirmation messages

### 5. **Interactive Features**
- Smooth scrolling navigation
- Hover effects on cards and buttons
- Button animations (lift effect)
- Form animations
- Image placeholder animations
- Intersection Observer for fade-in animations
- Hamburger menu toggle
- Interactive password strength indicator

### 6. **Professional Styling**
- Color Scheme:
  - Primary: #C72C48 (Rose Red)
  - Secondary: #FF6B9D (Coral Pink)
  - Accent: #FFD700 (Gold)
  - Dark: #2C3E50 (Dark Slate)
  - Light: #ECF0F1 (Off White)
- Consistent typography
- Box shadows and depth effects
- Gradient backgrounds
- Smooth transitions (0.3s ease-in-out)
- Professional spacing and alignment

### 7. **Footer Section**
- Quick links organized in sections
- Social media icons (Facebook, Instagram, YouTube, TikTok, LinkedIn)
- Contact information
- Copyright notice
- Hover effects on social links
- Responsive footer layout

## 🚀 How to Use

### Opening the Website

1. Navigate to the `html` folder
2. Open `index.html` in any modern web browser
3. The website will load with all styling and functionality

### File Paths

All resources are properly linked using relative paths:
- CSS: `../css/styles.css`
- JavaScript: `../js/script.js`
- Font Awesome Icons: CDN link

### Testing Features

1. **Navigation**: Click on menu items to scroll to sections
2. **Responsive Design**: Resize browser window or test on mobile
3. **Forms**: Try submitting with missing fields to see validation
4. **Password Validation**: Watch real-time feedback in sponsor form
5. **Hover Effects**: Hover over cards, buttons, and links
6. **Mobile Menu**: Resize below 768px to see hamburger menu

## 🎨 Design Highlights

### Color Psychology
- **Red/Pink**: Represents compassion, care, and love for children
- **Gold**: Represents success, hope, and achievement
- **Professional neutrals**: Dark text on light backgrounds for readability

### Typography
- Sans-serif font (Segoe UI) for clean, modern appearance
- Clear hierarchy with h1-h4 tags
- Proper line-height for readability

### User Experience
- Clear call-to-action buttons
- Easy-to-scan sections with headings
- Proper spacing and white space
- Accessible color contrast ratios
- Loading animations and transitions

## 📱 Responsive Breakpoints

### Desktop (1200px+)
- Full layout with multiple columns
- All navigation visible
- Large card sizes

### Tablet (768px-1199px)
- Adjusted grid layouts
- Maintained functionality
- Optimized touch targets

### Mobile (below 768px)
- Single column layouts
- Hamburger menu for navigation
- Larger touch targets
- Simplified forms
- Stacked sections

## ✅ All Requirements Met

| Requirement | Status | Details |
|---|---|---|
| Responsive Design | ✓ | Mobile, tablet, desktop responsive |
| Navigation Bar | ✓ | Functional menu with smooth scrolling |
| Multiple Sections | ✓ | 8+ sections (Home, About, Programs, etc.) |
| Form Validation | ✓ | 2 forms with comprehensive validation |
| Interactive Features | ✓ | Animations, hover effects, menu toggle |
| Styling | ✓ | Professional colors, typography, transitions |
| Footer Section | ✓ | Social icons, contact, copyright |
| File Organization | ✓ | Separate /html, /css, /js, /images folders |

## 🔧 Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with gradients, animations
- **JavaScript (Vanilla)**: No dependencies, pure JS
- **Font Awesome Icons**: CDN for icons
- **Responsive Design**: Media queries and flexible layouts

## 🎯 JavaScript Features

### Functions Implemented

1. **Navigation**
   - `hamburgerMenu()` - Toggle mobile menu
   - `smoothScroll()` - Smooth navigation scrolling

2. **Form Validation**
   - `validateDonationForm()` - Donation form validation
   - `validateSponsorshipForm()` - Sponsor registration validation
   - `validatePassword()` - Real-time password strength check
   - `submitDonationForm()` - Handle donation submission
   - `submitSponsorshipForm()` - Handle sponsorship submission

3. **Utilities**
   - `showError()` - Display error messages
   - `clearErrorMessages()` - Clear all error states
   - `removeErrorClasses()` - Clean up error styling

4. **Observers**
   - Intersection Observer for scroll animations
   - Active section highlighting on scroll

## 💡 Customization Tips

### To Change Colors
Edit variables in `styles.css`:
```css
:root {
    --primary-color: #YOUR_COLOR;
    --secondary-color: #YOUR_COLOR;
    /* ... etc */
}
```

### To Add Images
1. Place images in `/images` folder
2. Replace `.image-placeholder` divs with `<img>` tags
3. Update background styles if needed

### To Modify Content
Edit text and HTML directly in `index.html`

### To Add More Forms
1. Create new form in HTML
2. Add validation function in `script.js`
3. Add styles in `styles.css`

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Educational Value

This project demonstrates:
- ✓ HTML semantic structure
- ✓ CSS Grid and Flexbox layouts
- ✓ Mobile-first responsive design
- ✓ Form validation patterns
- ✓ JavaScript event handling
- ✓ DOM manipulation
- ✓ Intersection Observer API
- ✓ Professional web design practices

## 📞 Contact Information

For Pakistan Sweet Home (Real Organization):
- **Website**: https://www.pakistansweethome.org.pk
- **Email**: info@pakistansweethome.org.pk
- **Phone**: (051) 4865856 / +92 335 1118477

## ⚖️ License & Attribution

This is an educational project created as a demonstration of front-end web development skills. Pakistan Sweet Home is a real NGO supporting orphans in Pakistan.

---

**Created**: 2026
**Purpose**: Educational & Demonstration
**Status**: Complete ✅
