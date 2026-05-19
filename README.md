# 🎓 NEET Preparer - Google Apps Script Version

A complete NEET mock test platform built with Google Apps Script that runs on any device without GitHub permissions.

## ✨ Features

✅ **Login System** - Name & Email authentication  
✅ **XP System** - 200 XP per level (faster progression!)  
✅ **10 Questions Per Test** - Comprehensive testing  
✅ **Light Green Theme** - Beautiful, calming design  
✅ **2 Tests Per Day Limit** - Daily limit enforced  
✅ **Different Questions Each Attempt** - Randomized questions  
✅ **Statistics Dashboard** - Accuracy, best scores, levels  
✅ **30-Minute Timer** - Realistic exam conditions  
✅ **Instant Results** - Score, XP earned, answer review  
✅ **Data Storage** - All data saved in Google Sheets  
✅ **Mobile Responsive** - Works on all devices  

## 🚀 Quick Setup (5 Minutes)

### Step 1: Create a Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Click **"+ New Spreadsheet"**
3. Name it: **"NEET Preparer"**

### Step 2: Add Google Apps Script
1. Click **Extensions** → **Apps Script**
2. Delete any default code
3. Copy and paste the code from `Code.gs` file
4. Save (Ctrl+S)

### Step 3: Deploy as Web App
1. Click **Deploy** → **New Deployment**
2. Select **Type**: Web app
3. Set **Execute as**: Your account
4. Set **Who has access**: Anyone
5. Click **Deploy**
6. Copy the deployment URL
7. Click **Authorize access** when prompted

### Step 4: Done! 🎉
- Your website is live at the deployment URL
- Share the link with anyone
- No GitHub permissions needed
- Works on any device

## 💾 Data Storage

All user data is automatically saved in Google Sheets:
- **UserData sheet** - User profiles and statistics
- **Responses sheet** - All test responses and answers

You can view the data anytime in your Google Sheet!

## 🎮 How to Use

1. **Login** → Enter name and email
2. **Select Subject** → Physics, Chemistry, or Biology
3. **Take Test** → Answer 10 unique questions in 30 minutes
4. **Get Results** → See score, stats, and XP earned
5. **Track Progress** → Watch your level increase
6. **Repeat** → Take up to 2 tests per day

## 📊 XP & Level System

- **200 XP per level** - Level up faster!
- **XP Calculation** - Score × 0.5
- **Example**: 75% score = 375 XP
- **Daily Limit** - 2 tests per day to maintain consistency

## 🔒 Security & Privacy

- Data stored in your personal Google Sheets
- Only you and authorized users can see responses
- No data shared with third parties
- Change sharing settings anytime

## 📱 Customization

To add more questions:
1. Open `Code.gs`
2. Find the `questions` object
3. Add new questions in the format:
```javascript
{
    text: "Question text here?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: 1  // Index of correct answer (0-3)
}
```
4. Redeploy the app

## 🎓 Subject Coverage

- **Physics** - 10 questions on mechanics, optics, thermodynamics
- **Chemistry** - 10 questions on atoms, compounds, reactions
- **Biology** - 10 questions on cells, genetics, human body

## 📈 Track Progress

Dashboard shows:
- Current level and XP
- Tests completed today (0/2)
- Overall accuracy percentage
- Best test score
- Attempts per subject

## ⏱️ Timer Features

- 30-minute countdown timer
- Real-time remaining time display
- Auto-submit when time expires
- Time tracking for each test

## 🌍 Accessibility

- Works on desktop, tablet, mobile
- No installation required
- Works offline after loading (basic functionality)
- Fast loading and responsive

## ❓ FAQ

**Q: Can I share this with students?**  
A: Yes! Just share the deployment URL. Each student logs in with their email.

**Q: Can I see student responses?**  
A: Yes! Open your Google Sheet to view all responses and statistics.

**Q: Can I change the number of questions?**  
A: Yes! Modify the `questions` object in Code.gs and redeploy.

**Q: Is there a cost?**  
A: No! Completely free using Google's services.

**Q: Can students use it offline?**  
A: After initial load, yes. But data won't sync offline.

## 📞 Support

For issues or questions:
1. Check the Google Apps Script logs (Extensions → Apps Script → Logs)
2. Ensure you've authorized the script
3. Clear browser cache and reload
4. Try a different browser

## 🎯 Next Steps

- [ ] Set up the web app (follow Quick Setup)
- [ ] Customize with your questions
- [ ] Share with students
- [ ] Monitor responses in Google Sheets
- [ ] Add more subjects
- [ ] Track student progress

---

**Happy Learning! 🎓📚**
