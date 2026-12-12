@echo off
setlocal
where wt.exe >nul 2>&1
if errorlevel 1 (
  wsl.exe -d Ubuntu-22.04
) else (
  start "Ubuntu Linux Practice" wt.exe wsl.exe -d Ubuntu-22.04
)
endlocal
