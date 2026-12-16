Get-Process MathSonic -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 3
Get-Process | Where-Object { $_.ProcessName -like '*Mathsonic*' -or $_.ProcessName -like '*electron*' } | Select-Object ProcessName, Id
