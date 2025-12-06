#!/bin/bash
# Fix for "too many open files" error on macOS
ulimit -n 4096

# Start Expo
npm start

