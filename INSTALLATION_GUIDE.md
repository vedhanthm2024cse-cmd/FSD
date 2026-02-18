# Installation & Testing Guide

## 🚀 Getting Started

### Step 1: Navigate to Project Directory
```bash
cd "/home/vedhu/FSD PROJECT/waste-management-system"
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- React 18.2.0
- React Router DOM 6.20.0
- Tailwind CSS 3.3.6
- Recharts 2.10.3
- React Icons 4.12.0
- Axios 1.6.2
- Vite 5.0.8
- And all other dependencies

**Expected time**: 2-3 minutes

### Step 3: Start Development Server
```bash
npm run dev
```

**Expected output**:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h to show help
```

### Step 4: Open in Browser
Navigate to: `http://localhost:5173`

---

## 🧪 Testing the Application

### Test 1: Login as Admin
1. Open `http://localhost:5173`
2. Enter any email (e.g., `admin@test.com`)
3. Enter any password (e.g., `password`)
4. Select role: **Admin**
5. Click **Login**
6. ✅ Should redirect to `/admin/dashboard`

**What to verify**:
- Dashboard cards showing statistics
- Monthly waste collection chart
- Recent complaints section
- Critical alerts section

### Test 2: Admin Navigation
Click through all admin menu items:

1. **Dashboard** (`/admin/dashboard`)
   - ✅ 4 stat cards visible
   - ✅ Bar chart rendering
   - ✅ Recent complaints showing
   - ✅ Critical alerts displaying

2. **Smart Bins** (`/admin/bins`)
   - ✅ 8 bin cards in grid
   - ✅ Color-coded status (green/yellow/red)
   - ✅ Fill percentage bars
   - ✅ Last updated timestamps

3. **Trucks** (`/admin/trucks`)
   - ✅ 5 truck cards
   - ✅ Driver names visible
   - ✅ Route information
   - ✅ Status badges (Active/Idle)

4. **Complaints** (`/admin/complaints`)
   - ✅ Table with all complaints
   - ✅ Status dropdown working
   - ✅ Assign driver dropdown populated
   - ✅ Update buttons present

5. **Reports** (`/admin/reports`)
   - ✅ Efficiency percentage (87%)
   - ✅ Pie chart for area distribution
   - ✅ Bar chart for monthly collection
   - ✅ Summary statistics cards
   - ✅ Download button visible

6. **Alerts** (`/admin/alerts`)
   - ✅ Critical alerts section (>90%)
   - ✅ Warning alerts section (80-90%)
   - ✅ Dispatch/Schedule buttons

### Test 3: Notification Badge
1. Look at the navbar bell icon
2. ✅ Should show badge with number (bins >90%)
3. Badge should be red with white text

### Test 4: Logout
1. Click **Logout** button in navbar
2. ✅ Should redirect to `/login`
3. ✅ localStorage should be cleared

### Test 5: Login as Driver
1. Login with role: **Driver**
2. ✅ Should redirect to `/driver/dashboard`

**What to verify**:
- Truck status card with dropdown
- Route information card
- Assigned bins list (4 bins)
- "Mark Collected" buttons
- Map placeholder section

### Test 6: Driver Functionality
1. Change truck status dropdown
   - ✅ Should toggle between Active/Idle
   - ✅ Badge color should change

2. Click "Mark Collected" button
   - ✅ Should show alert message

### Test 7: Login as Citizen
1. Logout and login with role: **Citizen**
2. ✅ Should redirect to `/citizen/dashboard`

**What to verify**:
- Complaint form on left
- My Complaints section on right
- Status tracking visual at bottom

### Test 8: Citizen Functionality
1. Fill out complaint form:
   - Area: "Test Area"
   - Description: "Test complaint"
2. Click **Submit Complaint**
   - ✅ Should show success alert
   - ✅ Form should clear

3. Check complaint status badges
   - ✅ Color-coded (yellow/blue/green)

### Test 9: Protected Routes
1. Logout from application
2. Try to access: `http://localhost:5173/admin/dashboard`
3. ✅ Should redirect to `/login`
4. Try other protected routes
5. ✅ All should redirect to login

### Test 10: Responsive Design
1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test different screen sizes:

**Mobile (375px)**:
- ✅ Sidebar should be hidden/adapted
- ✅ Cards stack vertically
- ✅ Single column layout

**Tablet (768px)**:
- ✅ 2-column grid
- ✅ Sidebar visible
- ✅ Proper spacing

**Desktop (1920px)**:
- ✅ Full layout with sidebar
- ✅ Multi-column grids
- ✅ All features visible

---

## 🎨 Visual Testing Checklist

### Colors
- ✅ Primary green (#10b981) used correctly
- ✅ Secondary blue (#3b82f6) for accents
- ✅ Warning yellow (#f59e0b) for alerts
- ✅ Danger red (#ef4444) for critical items

### Typography
- ✅ Headings are bold and clear
- ✅ Body text is readable
- ✅ Font sizes are appropriate

### Spacing
- ✅ Consistent padding and margins
- ✅ Cards have proper spacing
- ✅ No overlapping elements

### Icons
- ✅ All icons rendering correctly
- ✅ Icons match their context
- ✅ Proper sizes and colors

### Charts
- ✅ Bar chart renders in admin dashboard
- ✅ Pie chart renders in reports
- ✅ Bar chart renders in reports
- ✅ Tooltips work on hover
- ✅ Data displays correctly

---

## 🐛 Troubleshooting

### Issue: npm command not found
**Solution**: Install Node.js from https://nodejs.org

### Issue: Port 5173 already in use
**Solution**: Vite will automatically use next available port (5174, 5175, etc.)

### Issue: Dependencies fail to install
**Solution**:
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Issue: Styles not loading
**Solution**:
```bash
npm install -D tailwindcss postcss autoprefixer
npm run dev
```

### Issue: Charts not rendering
**Solution**: Check browser console for errors. Recharts requires proper data format.

### Issue: Blank page after build
**Solution**: Check browser console. Ensure all imports are correct.

---

## 📊 Performance Testing

### Load Time
- Initial load: < 2 seconds
- Route changes: Instant
- Chart rendering: < 500ms

### Bundle Size
Run: `npm run build`

Expected output:
```
dist/index.html                   0.46 kB
dist/assets/index-[hash].css     [size] kB
dist/assets/index-[hash].js      [size] kB
```

---

## ✅ Final Checklist

Before considering the project complete, verify:

- [ ] All dependencies installed successfully
- [ ] Development server starts without errors
- [ ] Login page loads correctly
- [ ] All three roles can login
- [ ] Admin dashboard displays all sections
- [ ] All admin pages are accessible
- [ ] Driver dashboard works correctly
- [ ] Citizen dashboard works correctly
- [ ] Logout functionality works
- [ ] Protected routes redirect to login
- [ ] Notification badge shows correct count
- [ ] All charts render properly
- [ ] Forms submit successfully
- [ ] Dropdowns work correctly
- [ ] Buttons trigger appropriate actions
- [ ] Responsive design works on all screen sizes
- [ ] No console errors
- [ ] All colors match the theme
- [ ] Icons display correctly
- [ ] Mock data loads properly

---

## 🎯 Next Steps After Testing

1. **Customize Branding**
   - Update colors in `tailwind.config.js`
   - Add your logo
   - Modify text content

2. **Add Real Data**
   - Replace mock data with API calls
   - Implement backend integration
   - Add authentication API

3. **Deploy**
   - Build: `npm run build`
   - Deploy `dist/` folder to hosting service
   - Configure environment variables

4. **Enhance Features**
   - Add real-time updates
   - Integrate Google Maps
   - Implement push notifications
   - Add more analytics

---

## 📞 Support

If you encounter any issues:

1. Check browser console for errors
2. Verify Node.js version: `node --version` (should be v16+)
3. Clear browser cache
4. Try in incognito/private mode
5. Check network tab for failed requests

---

## 🎉 Success Criteria

Your installation is successful if:
- ✅ Server starts without errors
- ✅ Login page loads
- ✅ All three dashboards are accessible
- ✅ Charts render correctly
- ✅ No console errors
- ✅ Responsive design works

**Congratulations! Your Smart Waste Management System is ready to use! 🚀**
