@echo off
cd /d "%~dp0"
title Govt IT Live MCQ
echo Starting... keep this window open while you study.
where py >nul 2>nul && (py -3 serve.py) || (python serve.py)
pause
