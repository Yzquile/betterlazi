#!/bin/bash
# Format all files with Prettier using 2-space indentation

echo "Formatting all files with Prettier..."
pnpm exec prettier --write .
echo "Formatting complete!"
