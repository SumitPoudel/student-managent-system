@echo off
echo 🔧 Fixing frontend dependencies...
cd "C:\Users\HP\Downloads\sms using deepseek\frontend"

echo 📦 Installing missing packages...
npm install react-router-dom axios react-icons

echo 🔄 Restarting dev server...
npm run dev
pause