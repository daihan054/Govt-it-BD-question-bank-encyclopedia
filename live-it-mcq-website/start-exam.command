#!/bin/bash
cd "$(dirname "$0")" || exit 1
printf '\033]0;Live IT Written & MCQ Test\007'
echo "Starting... keep this window open while you study. Close it or press Ctrl+C to stop."

PY=""
for c in python3 /opt/homebrew/bin/python3 /usr/local/bin/python3 /usr/bin/python3; do
  if command -v "$c" >/dev/null 2>&1 && "$c" -c 'import sys; sys.exit(sys.version_info < (3, 7))' >/dev/null 2>&1; then
    PY="$c"
    break
  fi
done

if [ -z "$PY" ]; then
  echo
  echo "Python 3.7 or newer was not found."
  echo "Install it from https://www.python.org/downloads/macos/ (or run: xcode-select --install),"
  echo "then double-click start-exam.command again."
  read -r -p "Press Return to close this window." _
  exit 1
fi

"$PY" -u serve.py "$@"
status=$?
if [ "$status" -ne 0 ] && [ "$status" -ne 130 ]; then
  echo
  read -r -p "The app stopped with an error (code $status). Press Return to close this window." _
fi
exit "$status"
