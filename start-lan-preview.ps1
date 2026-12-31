$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$connection=Get-NetIPConfiguration | Where-Object {
    $_.IPv4DefaultGateway -and $_.IPv4Address -and $_.NetAdapter.Status -eq 'Up'
} | Sort-Object @{Expression={if($_.InterfaceAlias -match 'Wi-Fi|Ethernet'){0}else{1}}} | Select-Object -First 1
if(-not $connection){throw 'No active private network connection found.'}
$address=$connection.IPv4Address | Select-Object -First 1
$ip=$address.IPAddress
if($ip -notmatch '^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)'){throw 'The active connection is not on a private IPv4 network.'}
& (Join-Path $root 'start-services.ps1')
$existing=Get-NetTCPConnection -LocalAddress $ip -LocalPort 8788 -State Listen -ErrorAction SilentlyContinue
if($existing){throw 'Port 8788 is already in use. Stop the previous preview first.'}
$env:LAN_BIND=$ip
$env:LAN_PREFIX=[string]$address.PrefixLength
$log=Join-Path $root 'logs'
New-Item -ItemType Directory -Path $log -Force | Out-Null
$proc=Start-Process -FilePath (Get-Command node).Source -ArgumentList 'lan-preview.mjs' -WorkingDirectory $root -WindowStyle Hidden -RedirectStandardOutput (Join-Path $log 'lan-preview.out.log') -RedirectStandardError (Join-Path $log 'lan-preview.err.log') -PassThru
Start-Sleep -Seconds 1
if($proc.HasExited){throw 'LAN preview failed. Check logs/lan-preview.err.log.'}
Set-Content (Join-Path $log 'lan-preview.pid') $proc.Id
Write-Output "Open http://${ip}:8788 on a device on the same network. Voice requires HTTPS or localhost."
