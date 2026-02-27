# 🚀 How to Run Your Dashboard

You are almost there! Follow these simple steps to start your application.

## 1. Configure Backend Credentials (CRITICAL)

The backend needs your Supabase password to connect.

1. Open the file `backend/.env`
2. Find the line: `DB_PASSWORD=your-database-password`
3. Replace `your-database-password` with your **actual** Supabase database password.
   - *If you forgot it, reset it here:* [Supabase Database Settings](https://supabase.com/dashboard/project/_/settings/database)

## 2. Start the Backend Server

Open a new terminal and run:

```bash
cd backend
# Make sure your virtual env is active or packages are installed
pip install -r requirements.txt  # (If you haven't already)
python manage.py runserver
```

You should see: `Starting development server at http://127.0.0.1:8000/`

## 3. Start the Frontend Server

Open a **second** terminal and run:

```bash
cd frontend
npm run dev
```

You should see: `Ready in [...] http://localhost:3000`

## 4. Open Dashboard

Open your browser and go to: **[http://localhost:3000](http://localhost:3000)**

---

## 🛠 Troubleshooting

**Backend Error: "connection to server ... failed"**
- Check your `backend/.env` file again.
- Ensure `DB_HOST` is correct (it should be `db.your-project.supabase.co`).
- Ensure `DB_PASSWORD` is correct.

**Frontend Error: "Network Error"**
- Ensure the backend server is running on port 8000.
- Check browser console for CORS errors (CORS is configured to allow localhost:3000).

**Data looks empty?**
- Check if you ran the Import Script (`python database/import_data.py`).
- Check `backend/.env` connection.
