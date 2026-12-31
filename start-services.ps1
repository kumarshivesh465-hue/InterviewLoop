$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$logDir = Join-Path $root 'logs'
New-Item -ItemType Directory -Path $logDir -Force | Out-Null

function Test-InterviewLoopServer {
    try {
        $response = Invoke-RestMethod 'http://127.0.0.1:8787/api/bootstrap' -TimeoutSec 2
        return [bool]($response.plan -and $response.plan[0].id -eq 'intro')
    } catch { return $false }
}

if (-not (Test-InterviewLoopServer)) {
    $node = (Get-Command node -ErrorAction Stop).Source
    Start-Process -FilePath $node -ArgumentList 'server.mjs' -WorkingDirectory $root -WindowStyle Hidden `
        -RedirectStandardOutput (Join-Path $logDir 'server.out.log') `
        -RedirectStandardError (Join-Path $logDir 'server.err.log') | Out-Null
    for ($i = 0; $i -lt 20 -and -not (Test-InterviewLoopServer); $i++) { Start-Sleep -Milliseconds 300 }
    if (-not (Test-InterviewLoopServer)) { throw 'InterviewLoop did not start. Check logs/server.err.log.' }
}

$python = Join-Path $root '.venv\Scripts\python.exe'
if (Test-Path $python) {
    $running = Get-CimInstance Win32_Process | Where-Object {
        $_.ExecutablePath -eq $python -and $_.CommandLine -match 'voice_brain\.py'
    }
    if (-not $running) {
        Start-Process -FilePath $python -ArgumentList '-u', 'voice_brain.py' -WorkingDirectory $root -WindowStyle Hidden `
            -RedirectStandardOutput (Join-Path $logDir 'brain.out.log') `
            -RedirectStandardError (Join-Path $logDir 'brain.err.log') | Out-Null
    }
}
Write-Output 'InterviewLoop is ready at http://127.0.0.1:8787/'
