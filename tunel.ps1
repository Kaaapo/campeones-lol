# Publica la página por un túnel rápido de Cloudflare para compartirla con un enlace.
#   .\tunel.ps1               compila y abre el servidor y el túnel
#   .\tunel.ps1 -SinCompilar  reutiliza la última compilación
# Abre dos ventanas (servidor y túnel): cerrarlas apaga todo.
# La dirección cambia en cada arranque y solo funciona mientras este equipo esté encendido.
param([switch]$SinCompilar)

$aqui = $PSScriptRoot
$cloudflared = 'C:\Users\camil\Escritorio\taskflow-tunel\bin\cloudflared.exe'
$log = Join-Path $aqui 'tunel.log'
$puerto = 4317

if (-not (Test-Path $cloudflared)) { Write-Error "No encuentro cloudflared en $cloudflared"; exit 1 }

if (-not $SinCompilar) {
  Push-Location $aqui
  npm run build
  $ok = $?
  Pop-Location
  if (-not $ok) { Write-Error 'La compilación falló'; exit 1 }
}

Remove-Item $log -ErrorAction SilentlyContinue
# Si el servidor ya está abierto de un arranque anterior, se reutiliza.
$enUso = Get-NetTCPConnection -LocalPort $puerto -State Listen -ErrorAction SilentlyContinue
if (-not $enUso) {
  Start-Process powershell -WorkingDirectory $aqui -ArgumentList '-NoExit', '-Command', "`$Host.UI.RawUI.WindowTitle = 'Viego - servidor del tunel ($puerto)'; npx vite preview"
}
# El túnel se reintenta solo si Cloudflare no responde a la primera.
Start-Process powershell -WorkingDirectory $aqui -ArgumentList '-NoExit', '-Command', "`$Host.UI.RawUI.WindowTitle = 'Viego - tunel de Cloudflare'; while (`$true) { & '$cloudflared' tunnel --no-autoupdate --url http://localhost:$puerto --logfile '$log'; Start-Sleep -Seconds 3 }"

# La dirección pública aparece en el registro del túnel
$url = $null
foreach ($i in 1..80) {
  Start-Sleep -Milliseconds 750
  if (Test-Path $log) {
    $match = Select-String -Path $log -Pattern 'https://[a-z0-9-]+\.trycloudflare\.com' | Select-Object -First 1
    if ($match) { $url = $match.Matches[0].Value; break }
  }
}
if ($url) {
  Set-Content -Path (Join-Path $aqui 'url.txt') -Value $url -Encoding utf8
  Write-Output "Viego publicado en $url"
  Write-Output 'La dirección puede tardar hasta unos 5 minutos en empezar a responder.'
}
else { Write-Error 'El túnel no entregó una dirección; mira la ventana del túnel de Cloudflare' }
