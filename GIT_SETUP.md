# Git Setup Guide
## Obvious AI Website Repository

This guide will help you initialize git and configure a new account for this repository.

---

## Current Git Configuration

Your current global git configuration:
- **Name:** Utsav Chindalia
- **Email:** utsav1999@gmail.com

We'll configure a **new account for this repository only** (local config), which won't affect your global settings.

---

## Step-by-Step Setup

### Step 1: Initialize Git Repository

```bash
cd /Users/utsavchindalia/Documents/Obvious/Website
git init
```

### Step 2: Configure New Account for This Repository Only

Set the user name and email **locally** (only for this repository):

```bash
# Set new name (replace with your new account name)
git config user.name "Your New Name"

# Set new email (replace with your new account email)
git config user.email "your-new-email@example.com"
```

**Example:**
```bash
git config user.name "Obvious AI"
git config user.email "obvious-ai@example.com"
```

### Step 3: Verify Local Configuration

Check that the local config is set correctly:

```bash
# Verify name
git config user.name

# Verify email
git config user.email

# View all local config
git config --local --list
```

**Note:** These settings are **local to this repository only** and won't affect your global git configuration.

### Step 4: Create .gitignore File

Create a `.gitignore` file to exclude unnecessary files:

```bash
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
coverage/

# Next.js
.next/
out/
build/
dist/

# Production
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Videos (source files - don't commit large video files)
videos/
optimized/

# Temporary files
*.tmp
.cache/
EOF
```

### Step 5: Initial Commit

Stage and commit your initial files:

```bash
# Stage all files
git add .

# Create initial commit
git commit -m "Initial commit: Obvious AI website setup"
```

### Step 6: Set Up Remote Repository (Optional)

If you want to push to a remote repository (GitHub, GitLab, etc.):

```bash
# Add remote repository
git remote add origin https://github.com/your-username/obvious-ai-website.git

# Or if using SSH
git remote add origin git@github.com:your-username/obvious-ai-website.git

# Verify remote
git remote -v
```

### Step 7: Push to Remote (Optional)

```bash
# Push to main branch
git branch -M main
git push -u origin main
```

---

## Quick Reference Commands

### View Configuration

```bash
# View local config (this repository only)
git config --local --list

# View global config (all repositories)
git config --global --list

# View all config (local + global)
git config --list
```

### Change Local Config Later

```bash
# Change name
git config user.name "New Name"

# Change email
git config user.email "new-email@example.com"
```

### Remove Local Config (use global instead)

```bash
# Remove local name (will use global)
git config --local --unset user.name

# Remove local email (will use global)
git config --local --unset user.email
```

---

## Important Notes

1. **Local vs Global Config:**
   - `git config user.name` (without flags) = sets local config for this repo
   - `git config --global user.name` = sets global config for all repos
   - Local config overrides global config

2. **Your Global Config Remains Unchanged:**
   - The local config we set only affects this repository
   - Your global settings (Utsav Chindalia / utsav1999@gmail.com) remain unchanged

3. **Multiple Accounts:**
   - You can have different git accounts for different repositories
   - Each repository can have its own local config

---

## Troubleshooting

### Check if git is initialized
```bash
git status
```

### Re-initialize if needed
```bash
rm -rf .git
git init
```

### Verify local config is set
```bash
git config --local user.name
git config --local user.email
```

---

## Next Steps

After setting up git:

1. ✅ Initialize repository
2. ✅ Configure new account (local)
3. ✅ Create .gitignore
4. ✅ Make initial commit
5. ⬜ Set up remote repository (if needed)
6. ⬜ Push to remote (if needed)

---

**Ready to proceed?** Run the commands in Step 1-3 to get started!

