# Manual Azure Deployment Steps

## Step 1: Create tar file (run in PowerShell)
tar -czf cortex-ai.tar.gz backend/ frontend/

## Step 2: Upload to VM
scp cortex-ai.tar.gz cortexai@40.81.244.163:/home/cortexai/

## Step 3: Connect to VM and extract
ssh cortexai@40.81.244.163
tar -xzf cortex-ai.tar.gz

## Step 4: Install dependencies and run backend
cd backend
pip3 install -r requirements.txt --break-system-packages
python3 server.py

## Step 5: In another terminal, run frontend
cd frontend
npm install
npm run build
npm start

## Your app will be available at:
# Backend: http://40.81.244.163:8001
# Frontend: http://40.81.244.163:3000
