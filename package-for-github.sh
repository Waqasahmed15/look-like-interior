#!/bin/bash

echo "========================================"
echo " LUXURY INTERIORS - PACKAGE SCRIPT"
echo "========================================"
echo ""
echo "Creating package for GitHub upload..."
echo ""

# Get the directory where the script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Create a temporary directory for packaging
TEMP_DIR="../luxury-interiors-temp"
ZIP_FILE="../luxury-interiors-package.zip"

# Remove old package if exists
rm -f "$ZIP_FILE"

echo "Packaging files..."

# Create zip file excluding .git, node_modules, and .next
zip -r "$ZIP_FILE" . -x "*.git*" "*node_modules*" "*.next*" "*package-for-github.bat" "*package-for-github.sh" 2>/dev/null

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================"
    echo " SUCCESS! Package created!"
    echo "========================================"
    echo ""
    echo "Package location: $(cd .. && pwd)/luxury-interiors-package.zip"
    echo ""
    echo "NEXT STEPS:"
    echo ""
    echo "1. Go to: https://github.com/Waqasahmed15/look-like-interior"
    echo "2. Click 'Add file' → 'Upload files'"
    echo "3. Drag and drop the luxury-interiors-package.zip file"
    echo "4. Click 'Commit changes'"
    echo ""
    echo "OR manually upload all files:"
    echo "1. Go to: https://github.com/Waqasahmed15/look-like-interior"
    echo "2. Click 'Add file' → 'Upload files'"
    echo "3. Drag all files from: $SCRIPT_DIR"
    echo "4. Click 'Commit changes'"
    echo ""
    echo "After upload, deploy to Vercel:"
    echo "- Go to: https://vercel.com/new"
    echo "- Import your repository"
    echo "- Click Deploy"
    echo ""
else
    echo ""
    echo "ERROR: Failed to create package"
    echo "Please manually copy files to GitHub"
    echo ""
fi

read -p "Press Enter to continue..."
