$ErrorActionPreference='Stop'
$pidFile=Join-Path $PSScriptRoot 'logs\lan-preview.pid'
if(-not (Test-Path -LiteralPath $pidFile)){Write-Output 'No preview PID file.';return}
$previewId=[int](Get-Content -LiteralPath $pidFile)
$process=Get-CimInstance Win32_Process -Filter "ProcessId=$previewId"
if($process -and $process.Name -eq 'node.exe' -and $process.CommandLine -match 'lan-preview\.mjs'){
    Stop-Process -Id $previewId
    Write-Output 'LAN preview stopped.'
} else {Write-Output 'Preview process is no longer running.'}
Remove-Item -LiteralPath $pidFile
