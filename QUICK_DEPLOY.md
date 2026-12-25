# ⚡ QUICK DEPLOY - 15 Minutes

## 🎯 Fastest Way to Deploy Omnivo

Follow these exact steps:

---

## Step 1: Push to GitHub (3 minutes)

```bash
# Open terminal in d:\Projects\Ecommerce-Project-React

# Initialize git if not already
git init

# Add all files
git add .

# Commit
git commit -m "Ready for deployment"

# Create a new repository on GitHub called "omnivo-ecommerce"
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/omnivo-ecommerce.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend on Railway (5 minutes)

1. Go to **https://railway.app** → Sign up with GitHub
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select **omnivo-ecommerce** repository
4. Click **"Add variables"** and add these:

```
DB_TYPE=postgres
RDS_HOSTNAME=db.nmrkvpfkjatnfuqzzskz.supabase.co
RDS_USERNAME=postgres
RDS_PASSWORD=Keshav.Mali@899
RDS_DB_NAME=postgres
RDS_PORT=5432
NODE_ENV=production
```

5. Click **Settings** → Set **Root Directory** to `ecommerce-backend`
6. Wait for deployment (2-3 minutes)
7. **Copy your Railway URL** (looks like: `omnivo-production.up.railway.app`)

---

## Step 3: Deploy Frontend on Vercel (5 minutes)

1. Go to **https://vercel.com** → Sign up with GitHub
2. Click **"Add New Project"** → Import **omnivo-ecommerce**
3. Configure:
   - Framework: **Vite**
   - Root Directory: **ecommerce-project**
   - Build Command: `npm run build`
   - Output Directory: `../ecommerce-backend/dist`

4. Add **Environment Variables**:

```
VITE_API_URL=https://YOUR-RAILWAY-URL.up.railway.app
VITE_SUPABASE_URL=https://nmrkvpfkjatnfuqzzskz.supabase.co
VITE_SUPABASE_KEY=sb_publishable_0HAkwW4jth2-SOpS2VnHiQ_U4FzkCbj
```

5. Click **Deploy**
6. Wait 2-3 minutes
7. **Copy your Vercel URL** (looks like: `omnivo-ecommerce.vercel.app`)

---

## Step 4: Final Configuration (2 minutes)

### Update CORS in Backend:

Go to Railway → Your Project → **Deployments** → **Latest** → Click **"Redeploy"** after updating `server.js`:

Add your Vercel URL to CORS:

```javascript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://YOUR-VERCEL-URL.vercel.app'  // Add this
  ],
  credentials: true
}));
```

Then commit and push:
```bash
git add .
git commit -m "Add production CORS"
git push
```

Railway will auto-deploy!

### Update Supabase:

1. Supabase Dashboard → **Authentication** → **URL Configuration**
2. Site URL: `https://YOUR-VERCEL-URL.vercel.app`
3. Redirect URLs: Add `https://YOUR-VERCEL-URL.vercel.app/**`

---

## ✅ Done!

Visit your live site: **https://YOUR-VERCEL-URL.vercel.app**

Test:
- ✅ Browse products
- ✅ Signup/Login
- ✅ Add to cart
- ✅ Checkout
- ✅ View orders

---

## 🐛 If Something Breaks:

**Backend issues?**
- Check Railway logs: Railway Dashboard → Deployments → Logs

**Frontend issues?**
- Check Vercel logs: Vercel Dashboard → Deployments → Function Logs
- Check browser console (F12)

**CORS errors?**
- Make sure Vercel URL is added to backend CORS config
- Redeploy backend after adding it

**Auth not working?**
- Check Supabase redirect URLs include your Vercel URL

---

## 💡 Pro Tips:

- **Custom Domain:** Buy domain from Namecheap ($10/year) → Add to Vercel
- **Auto Deploy:** Every git push will auto-deploy on Railway & Vercel
- **Environment Variables:** Never commit `.env` files to GitHub!

---

**You're live! 🎉 Share your e-commerce site with the world!**
