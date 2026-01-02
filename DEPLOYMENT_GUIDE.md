# GitHub Pages Deployment Guide

## Prerequisites
- GitHub account
- Git installed on your local machine
- Basic knowledge of Git commands

## Step-by-Step Deployment Process

### Option 1: Using Your Username Repository (Recommended)

This will make your site available at `https://<your-username>.github.io/`

1. **Create a new repository on GitHub**
   - Repository name: `<your-username>.github.io` (e.g., `sudeshk.github.io`)
   - Make it public
   - Don't initialize with README (we already have files)

2. **Initialize Git in your project folder**
   ```bash
   cd /Users/sudeshkrishnamoorthy/Documents/IBM/2026/resumeportfolio
   git init
   ```

3. **Add all files to Git**
   ```bash
   git add .
   git commit -m "Initial commit: Resume website"
   ```

4. **Connect to GitHub repository**
   ```bash
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git branch -M main
   git push -u origin main
   ```

5. **Your site will be live at:**
   - `https://<your-username>.github.io/`
   - Usually takes 1-2 minutes to deploy

### Option 2: Using a Project Repository

This will make your site available at `https://<your-username>.github.io/resumeportfolio/`

1. **Create a new repository on GitHub**
   - Repository name: `resumeportfolio` (or any name you prefer)
   - Make it public
   - Don't initialize with README

2. **Initialize Git in your project folder**
   ```bash
   cd /Users/sudeshkrishnamoorthy/Documents/IBM/2026/resumeportfolio
   git init
   ```

3. **Add all files to Git**
   ```bash
   git add .
   git commit -m "Initial commit: Resume website"
   ```

4. **Connect to GitHub repository**
   ```bash
   git remote add origin https://github.com/<your-username>/resumeportfolio.git
   git branch -M main
   git push -u origin main
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Under "Source", select "main" branch
   - Select "/ (root)" folder
   - Click "Save"

6. **Your site will be live at:**
   - `https://<your-username>.github.io/resumeportfolio/`
   - Usually takes 1-2 minutes to deploy

## Custom Domain Setup (Optional)

If you want to use a custom domain like `sudeshkrishnamoorthy.com`:

1. **Purchase a domain** from providers like:
   - Namecheap
   - GoDaddy
   - Google Domains
   - Cloudflare

2. **Add CNAME file to your repository**
   Create a file named `CNAME` (no extension) with your domain:
   ```
   sudeshkrishnamoorthy.com
   ```

3. **Configure DNS settings** at your domain provider:
   
   For apex domain (sudeshkrishnamoorthy.com):
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   Value: 185.199.109.153
   Value: 185.199.110.153
   Value: 185.199.111.153
   ```

   For www subdomain:
   ```
   Type: CNAME
   Name: www
   Value: <your-username>.github.io
   ```

4. **Enable HTTPS** in GitHub Pages settings (recommended)

## Updating Your Website

After making changes to your website:

```bash
# Stage all changes
git add .

# Commit with a descriptive message
git commit -m "Update: Description of changes"

# Push to GitHub
git push origin main
```

Changes will be live in 1-2 minutes.

## Troubleshooting

### Site not loading
- Wait 2-5 minutes after first deployment
- Check GitHub Pages settings are correct
- Ensure repository is public
- Clear browser cache

### 404 Error
- Verify `index.html` is in the root directory
- Check file names are correct (case-sensitive)
- Ensure all links use relative paths

### CSS/JS not loading
- Check file paths in HTML are relative (e.g., `./css/style.css`)
- Verify files are committed and pushed to GitHub
- Check browser console for errors

### Custom domain not working
- Verify DNS settings (can take 24-48 hours to propagate)
- Check CNAME file is in repository root
- Ensure HTTPS is enabled in GitHub settings

## Best Practices

1. **Always test locally** before pushing to GitHub
2. **Use meaningful commit messages** for tracking changes
3. **Keep repository organized** with proper folder structure
4. **Optimize images** before uploading (compress, resize)
5. **Test on multiple devices** and browsers
6. **Monitor site performance** using Google PageSpeed Insights
7. **Keep dependencies minimal** for faster loading

## Useful Git Commands

```bash
# Check status of files
git status

# View commit history
git log --oneline

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Discard all local changes
git reset --hard HEAD

# Create a new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Pull latest changes
git pull origin main
```

## Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Git Documentation](https://git-scm.com/doc)
- [Custom Domain Setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [Markdown Guide](https://www.markdownguide.org/)

## Support

If you encounter issues:
1. Check GitHub Pages status: https://www.githubstatus.com/
2. Review GitHub Pages documentation
3. Search GitHub Community forums
4. Check repository Actions tab for build errors

---

**Note**: This guide assumes you're using the default GitHub Pages setup. For advanced configurations (custom build processes, Jekyll, etc.), refer to GitHub's official documentation.