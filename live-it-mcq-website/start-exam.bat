@echo off
cd /d "%~dp0"
title Live IT Written & MCQ Test
echo Starting... keep this window open while you study.
where py >nul 2>nul && (py -3 serve.py) || (python serve.py)
pause
