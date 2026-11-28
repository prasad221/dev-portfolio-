#!/bin/zsh
# Generates public/Prasad_Gollu_Resume.pdf from resume/resume.html using Chrome.
cd "$(dirname "$0")"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --no-pdf-header-footer --print-to-pdf="$PWD/public/Prasad_Gollu_Resume.pdf" "file://$PWD/resume/resume.html"
cp public/Prasad_Gollu_Resume.pdf Prasad_Gollu_Resume.pdf
echo "Created: $PWD/public/Prasad_Gollu_Resume.pdf"
