# Darden Site Selector — Railway Hosted (Password-Protected)

Single-file static app served behind HTTP Basic Auth. Each browser keeps its own data in localStorage.

## Stack
- Express static-file server
- `express-basic-auth` for a single shared username/password
- Railway Hobby plan (~$5/mo)

## Deploy

### 1. Push this folder to GitHub
Create an empty private repo at https://github.com/new (name it `darden-map`). Then from this folder:

```powershell
git remote add origin https://github.com/<your-username>/darden-map.git
git branch -M main
git push -u origin main
```

### 2. Deploy on Railway
1. https://railway.app → **New Project → Deploy from GitHub** → pick the repo
2. Wait ~2 min for first deploy
3. Click the service → **Variables** tab → add:
   - `AUTH_USER` — e.g. `darden`
   - `AUTH_PASS` — strong password you'll share with your friend
4. **Settings → Networking → Generate Domain** → copy the URL

### 3. Lock down the Google Maps key
The key is embedded in `public/index.html`. Restrict it so only your Railway domain can use it:

1. https://console.cloud.google.com → APIs & Services → Credentials → click the key
2. **Application restrictions → HTTP referrers** → add `https://*.up.railway.app/*` (and any custom domain)
3. **API restrictions → Restrict key** → Maps JavaScript API + Geocoding API
4. Save (~5 min to propagate)

### 4. Share
Send the URL + username + password to your friend. He'll see a browser-native login prompt.

## Local dev

```powershell
npm install
$env:AUTH_USER = "test"
$env:AUTH_PASS = "test"
npm start
```

Then http://localhost:3000.

## Rotating the password
Railway → Variables → edit `AUTH_PASS` → service auto-redeploys (~30s).
