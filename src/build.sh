#!/usr/bin/env sh
# Rebuilds ../index.html from the Pocket City base map plus the game modules.
set -e
cd "$(dirname "$0")"
python3 patch2.py
python3 patch3.py
mv index.html ../index.html
echo "Built ../index.html"
