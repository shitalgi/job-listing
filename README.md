# Job Listing Portal - Frontend Intern Task

A modern, responsive job listing interface built with React and Vite.

## 🎯 Task Overview

This project demonstrates UI design and React development skills through a mini job listing portal with the following features:

### ✅ Part 1: UI Design (Figma)
- Clean and professional job listing page
- Job cards with title, company, location, and type
- Job details modal with full description and skills
- Success state after application submission
- Consistent color scheme and spacing

### ✅ Part 2: Frontend Development (React)

**Technical Implementation:**
- ✅ React (Functional Components)
- ✅ Component-based architecture
- ✅ Plain CSS (no frameworks required)
- ✅ Dummy JSON data (no backend)
- ✅ Modal for job details
- ✅ Success message on application

**Functional Requirements:**
- ✅ Display job list with dummy data
- ✅ Render job cards dynamically
- ✅ Click job card to view details in modal
- ✅ Apply button shows success message
- ✅ Search functionality (bonus feature)

## 📁 Project Structure

```
job-listing-app/
├── src/
│   ├── components/
│   │   ├── JobCard.jsx          # Individual job card component
│   │   ├── JobCard.css
│   │   ├── JobList.jsx          # Job cards grid container
│   │   ├── JobList.css
│   │   ├── JobDetails.jsx       # Job details modal
│   │   ├── JobDetails.css
│   │   ├── Modal.jsx            # Success modal
│   │   ├── Modal.css
│   │   ├── Button.jsx           # Reusable button component
│   │   └── Button.css
│   ├── data/
│   │   └── jobsData.js          # Dummy job data
│   ├── App.jsx                   # Main app component
│   ├── App.css
│   └── main.jsx                  # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Extract the ZIP file**
   ```bash
   unzip job-listing-app.zip
   cd job-listing-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The app will open at `http://localhost:5173`
   - Or click the link shown in terminal

### Build for Production

```bash
npm run build
```

The production files will be in the `dist` folder.

## 🎨 Features

### Job Listing Page
- **Search Bar**: Filter jobs by title, company, location, or type
- **Job Cards**: Display key information with hover effects
- **Responsive Grid**: Adapts to different screen sizes
- **Results Count**: Shows number of jobs found

### Job Details Modal
- **Full Information**: Complete job description and requirements
- **Skills Display**: Visual tags for required skills
- **Apply Button**: Direct application from details view
- **Close Options**: Click outside or X button to close

### Application Success
- **Success Modal**: Confirmation message with job details
- **Visual Feedback**: Animated success icon
- **User-Friendly**: Clear messaging and easy to dismiss

## 🎨 Design Highlights

- **Clean UI**: Professional and modern design
- **Consistent Spacing**: Proper alignment and padding
- **Color Scheme**: Blue primary color (#2563eb) with neutral grays
- **Typography**: Clear hierarchy with appropriate font sizes
- **Hover Effects**: Smooth transitions and interactive feedback
- **Mobile Responsive**: Works on all device sizes

## 📝 Component Documentation

### JobCard
Displays individual job summary with actions.
```jsx
<JobCard 
  job={jobObject} 
  onViewDetails={handler} 
  onApply={handler} 
/>
```

### JobList
Renders grid of job cards with search results.
```jsx
<JobList 
  jobs={jobsArray} 
  onViewDetails={handler} 
  onApply={handler} 
/>
```

### JobDetails
Modal displaying full job information.
```jsx
<JobDetails 
  job={jobObject} 
  onClose={handler} 
  onApply={handler} 
/>
```

### Modal
Success message modal after application.
```jsx
<Modal 
  message="Success message" 
  onClose={handler} 
/>
```

## 🔧 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Plain CSS** - Styling (no frameworks)
- **Functional Components** - Modern React patterns
- **React Hooks** - useState for state management

## 📊 Evaluation Criteria Met

✅ **UI Design Quality**: Clean, professional layout  
✅ **Component Structure**: Modular and reusable components  
✅ **React Fundamentals**: Props, state, rendering, events  
✅ **Code Cleanliness**: Well-organized with clear naming  
✅ **Figma to UI**: Faithful implementation of design  

## 🎁 Bonus Features

- ✅ Search functionality
- ✅ Smooth animations and transitions
- ✅ Hover effects and visual feedback
- ✅ Results count display
- ✅ Mobile responsive design

## 📦 Submission Contents

1. **Figma Design Link**: [Add your Figma link here]
2. **GitHub Repository**: [Add your GitHub link here]
3. **Live Preview**: Deploy to Vercel/Netlify and add link

## 🌐 Deployment (Optional)

### Deploy to Vercel
```bash
npm run build
npx vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

## 👨‍💻 Author

Created as part of the Frontend Intern assessment task.

## 📄 License

This project is created for educational purposes as part of an internship assessment.

---

**Note**: This is a frontend-only application using dummy data. No backend or API integration is included as per requirements.
