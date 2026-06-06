#!/bin/bash
# ============================================================
# KidsCode Arena - Fix & Run Script
# Fixes macOS quarantine issue and starts the project
# ============================================================

set -e

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "🔧 KidsCode Arena - Fix & Run Script"
echo "====================================="
echo ""

# Step 1: Remove quarantine from everything
echo "🛡️  Step 1: Removing macOS quarantine flags..."
xattr -r -d com.apple.provenance "$PROJECT_DIR" 2>/dev/null || true
xattr -r -d com.apple.quarantine "$PROJECT_DIR" 2>/dev/null || true
echo "   ✅ Quarantine flags removed"

# Step 2: Kill any existing processes on our ports
echo ""
echo "🔌 Step 2: Freeing ports..."
lsof -ti:5001 | xargs kill -9 2>/dev/null || true
lsof -ti:5173 | xargs kill -9 2>/dev/null || true
lsof -ti:5174 | xargs kill -9 2>/dev/null || true
sleep 1
echo "   ✅ Ports 5001, 5173, 5174 cleared"

# Step 3: Check if node_modules exist, install if not
echo ""
echo "📦 Step 3: Checking dependencies..."

if [ ! -d "$PROJECT_DIR/frontend/node_modules" ]; then
    echo "   Installing frontend dependencies..."
    (cd "$PROJECT_DIR/frontend" && npm install)
else
    echo "   ✅ Frontend dependencies found"
fi

if [ ! -d "$PROJECT_DIR/backend/node_modules" ]; then
    echo "   Installing backend dependencies..."
    (cd "$PROJECT_DIR/backend" && npm install)
else
    echo "   ✅ Backend dependencies found"
fi

# Install tsx if not present
if [ ! -f "$PROJECT_DIR/backend/node_modules/.bin/tsx" ]; then
    echo "   Installing tsx for backend..."
    (cd "$PROJECT_DIR/backend" && npm install)
fi

echo ""
echo "✅ All dependencies ready!"
echo ""

# Step 4: Start the app
echo "🚀 Step 4: Starting KidsCode Arena..."
echo ""

echo "   Starting backend on http://localhost:5001..."
(cd "$PROJECT_DIR/backend" && npm run dev) &
BACKEND_PID=$!

sleep 3

echo "   Starting frontend on http://localhost:5173..."
(cd "$PROJECT_DIR/frontend" && npm run dev) &
FRONTEND_PID=$!

sleep 3

echo ""
echo "====================================="
echo "🎮 KidsCode Arena is running!"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:5001"
echo ""
echo "   Quick Demo Login:"
echo "   🎓 Student: demo@student.com"
echo "   🛡️  Admin:   admin@kidscode.com"
echo "   ⚙️  Dev:     dev@kidscode.com"
echo ""
echo "Press Ctrl+C to stop both servers"
echo "====================================="

# Wait for both processes
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait
