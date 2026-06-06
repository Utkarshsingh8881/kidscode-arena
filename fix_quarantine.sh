#!/bin/bash
# ============================================================
# Fix macOS Quarantine on node_modules
# Run this in Terminal.app (not inside an IDE terminal):
#   cd ~/Desktop/coding_kids && bash fix_quarantine.sh
# ============================================================

echo "🔧 Fixing macOS quarantine on node_modules..."
echo ""

# Method 1: Try xattr
echo "Trying xattr removal..."
xattr -cr ./frontend/node_modules 2>/dev/null
xattr -cr ./backend/node_modules 2>/dev/null

# Method 2: If xattr fails, try with find
echo "Running deep removal..."
find ./frontend/node_modules -exec xattr -d com.apple.provenance {} 2>/dev/null \;
find ./frontend/node_modules -exec xattr -d com.apple.quarantine {} 2>/dev/null \;
find ./backend/node_modules -exec xattr -d com.apple.provenance {} 2>/dev/null \;
find ./backend/node_modules -exec xattr -d com.apple.quarantine {} 2>/dev/null \;

echo ""
echo "✅ Done! Now try:"
echo "   cd ~/Desktop/coding_kids"
echo "   bash fix_and_run.sh"
