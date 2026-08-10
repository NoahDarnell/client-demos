@echo off
set PATH=C:\Users\ndarn\AppData\Local\Programs\nodejs;%PATH%
cd /d "%~dp0"
call npx --yes serve -l 5180 .
