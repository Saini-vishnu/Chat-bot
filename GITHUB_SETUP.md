# GitHub Setup Instructions

## Prerequisites
- Git installed: https://git-scm.com/download/win
- GitHub account: https://github.com

## Quick Setup (Copy & Paste)

### Step 1: Open PowerShell in the Chat folder
```powershell
cd "C:\Users\ADMIN\OneDrive\Desktop\INternship project\Chat"
```

### Step 2: Initialize and commit
```powershell
# Initialize git
git init

# Configure git (first time only)
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Add all files
git add .

# Create commit
git commit -m "Initial commit: Real-time chat application with React and WebSockets"
```

### Step 3: Create GitHub Repository
1. Visit: https://github.com/new
2. Repository name: `chate`
3. Description: "Real-time Chat Application using WebSockets and React.js"
4. Choose: Public or Private
5. **DO NOT** check "Initialize this repository with a README"
6. Click **Create repository**
7. Copy the HTTPS URL shown

### Step 4: Push to GitHub
Replace `YOUR_USERNAME` with your GitHub username:

```powershell
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/chate.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 5: Verify
Visit `https://github.com/YOUR_USERNAME/chate` in your browser to see your repository!

## Troubleshooting

### Git not recognized?
- Reinstall git: https://git-scm.com/download/win
- Close and reopen PowerShell after installation
- Or use Git Bash (included with git installation)

### Permission denied?
- Make sure you're logged in to GitHub
- Use Personal Access Token instead of password:
  - Go to: https://github.com/settings/tokens
  - Generate new token (classic) with `repo` scope
  - Use token as password when prompted

### Already have a repo?
```powershell
# Remove old remote
git remote remove origin

# Add new remote
git remote add origin https://github.com/YOUR_USERNAME/chate.git

# Push
git push -u origin main
```

## What Gets Pushed

✅ Source code (backend & frontend)
✅ Configuration files
✅ Documentation (README, QUICKSTART, ARCHITECTURE)
✅ Setup scripts (install.bat, start.bat)

❌ node_modules (ignored)
❌ .env files (ignored for security)
❌ Database files (ignored)

## Next Steps

1. Share the repo link: `https://github.com/YOUR_USERNAME/chate`
2. Add collaborators if needed (Settings → Collaborators)
3. Enable GitHub Pages for documentation (Settings → Pages)
4. Set up GitHub Actions for CI/CD (optional)

---

**Happy deploying!** 🚀
