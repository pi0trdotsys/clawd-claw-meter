@echo off
rem Claw Meter installer for Windows. Double-click this file. It opens a small window with one button.
rem It installs the plugin for your Claude account on this computer. Nothing is sent anywhere except
rem the download of the plugin from github.com/pi0trdotsys/clawd-claw-meter.
set "CLAWD_SELF=%~f0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -STA -Command "$t = Get-Content -Raw -Encoding UTF8 -LiteralPath $env:CLAWD_SELF; Invoke-Expression $t.Substring($t.IndexOf('#PS' + '#') + 4)"
exit /b
#PS#
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
[System.Windows.Forms.Application]::EnableVisualStyles()

$Source = 'pi0trdotsys/clawd-claw-meter'
$Plugin = 'clawd-claw-meter'
$pl = (Get-UICulture).TwoLetterISOLanguageName -eq 'pl'

if ($pl) {
  $T = @{
    title = 'Claw Meter: instalator'
    head = 'Claw Meter'
    intro = "Pikselowy krab nad polem wiadomości w aplikacji Claude. Pokazuje zużycie, limity, porady i przypomina o przerwach.`r`n`r`nKliknij przycisk, a wtyczka zainstaluje się sama. To trwa chwilę."
    install = 'Zainstaluj'
    close = 'Zamknij'
    working = 'Instaluję, chwilę...'
    looking = 'Szukam aplikacji Claude...'
    notfound = "Nie znalazłem aplikacji Claude na tym komputerze.`r`nZainstaluj ją ze strony claude.ai/download, uruchom ją raz i otwórz ten instalator jeszcze raz."
    already = "Wtyczka jest już zainstalowana. Nic więcej nie trzeba robić."
    done = "Gotowe! Zamknij aplikację Claude i otwórz ją ponownie. Krab pojawi się nad polem wiadomości."
    failed = "Nie udało się. Poniżej jest komunikat, który możesz wysłać osobie, która Ci to udostępniła."
    download = 'Otwórz stronę pobierania'
  }
} else {
  $T = @{
    title = 'Claw Meter: installer'
    head = 'Claw Meter'
    intro = "A pixel crab above the message box in the Claude app. It shows usage, limits and tips, and reminds you to take breaks.`r`n`r`nClick the button and the plugin installs itself. It takes a moment."
    install = 'Install'
    close = 'Close'
    working = 'Installing, one moment...'
    looking = 'Looking for the Claude app...'
    notfound = "I could not find the Claude app on this computer.`r`nInstall it from claude.ai/download, start it once, then open this installer again."
    already = "The plugin is already installed. Nothing more to do."
    done = "All done! Close the Claude app and open it again. The crab will appear above the message box."
    failed = "That did not work. The message below can be sent to the person who shared this with you."
    download = 'Open the download page'
  }
}

function Find-Claude {
  if ($env:CLAWD_CLAUDE) { return $env:CLAWD_CLAUDE }
  $cmd = Get-Command claude -ErrorAction SilentlyContinue
  if ($cmd) { return $cmd.Source }
  $roots = @()
  foreach ($base in @($env:APPDATA, $env:LOCALAPPDATA)) {
    if ($base -and (Test-Path $base)) {
      $roots += Get-ChildItem $base -Directory -Filter 'Claude*' -ErrorAction SilentlyContinue | ForEach-Object FullName
    }
  }
  $homeBin = Join-Path $env:USERPROFILE '.local\bin\claude.exe'
  $found = @()
  if (Test-Path $homeBin) { $found += Get-Item $homeBin }
  foreach ($r in $roots) {
    $dirs = @(Join-Path $r 'claude-code') + (Get-ChildItem $r -Directory -ErrorAction SilentlyContinue | ForEach-Object { Join-Path $_.FullName 'claude-code' })
    foreach ($d in $dirs) {
      if (Test-Path $d) { $found += Get-ChildItem $d -Recurse -Depth 3 -Filter 'claude.exe' -ErrorAction SilentlyContinue }
    }
  }
  $best = $found | Sort-Object LastWriteTime -Descending | Select-Object -First 1

  if ($best) { return $best.FullName }

  return $null
}

function Invoke-Claude([string]$exe, [string]$arguments) {
  $psi = New-Object System.Diagnostics.ProcessStartInfo
  $psi.FileName = $exe
  $psi.Arguments = $arguments
  $psi.UseShellExecute = $false
  $psi.CreateNoWindow = $true
  $psi.RedirectStandardOutput = $true
  $psi.RedirectStandardError = $true
  $p = [System.Diagnostics.Process]::Start($psi)
  $out = $p.StandardOutput.ReadToEndAsync()
  $err = $p.StandardError.ReadToEndAsync()
  while (-not $p.HasExited) {
    [System.Windows.Forms.Application]::DoEvents()
    Start-Sleep -Milliseconds 80
  }
  $p.WaitForExit()

  return [pscustomobject]@{ Code = $p.ExitCode; Text = (($out.Result + "`n" + $err.Result).Trim()) }
}

if ($env:CLAWD_TEST -eq 'find') { [Console]::Out.WriteLine([string](Find-Claude)); exit }

# ---------- window ----------
$bg = [System.Drawing.Color]::FromArgb(20, 16, 12)
$panel = [System.Drawing.Color]::FromArgb(37, 29, 22)
$accent = [System.Drawing.Color]::FromArgb(255, 138, 43)
$text = [System.Drawing.Color]::FromArgb(251, 233, 214)

$form = New-Object System.Windows.Forms.Form
$form.Text = $T.title
$form.ClientSize = New-Object System.Drawing.Size(520, 420)
$form.StartPosition = 'CenterScreen'
$form.FormBorderStyle = 'FixedDialog'
$form.MaximizeBox = $false
$form.BackColor = $bg
$form.ForeColor = $text
$form.Font = New-Object System.Drawing.Font('Segoe UI', 10)

$head = New-Object System.Windows.Forms.Label
$head.Text = $T.head
$head.Font = New-Object System.Drawing.Font('Consolas', 24, [System.Drawing.FontStyle]::Bold)
$head.ForeColor = $accent
$head.Location = New-Object System.Drawing.Point(24, 16)
$head.AutoSize = $true
$form.Controls.Add($head)

# A tiny pixel crab, drawn from the same grid as the plugin's sprite.
$crab = New-Object System.Windows.Forms.PictureBox
$crab.Size = New-Object System.Drawing.Size(88, 64)
$crab.Location = New-Object System.Drawing.Point(410, 12)
$crab.BackColor = $bg
$bmp = New-Object System.Drawing.Bitmap(88, 64)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.Clear($bg)
$sprite = @('XX.......XX', 'XX.......XX', 'XXXXXXXXXXX', '.XXXXXXXXX.', '.XEXXXXXEX.', '.XXXXXXXXX.', '..SSSSSSS..', '.S.S...S.S.')
$colors = @{ 'X' = [System.Drawing.Color]::FromArgb(217, 119, 87); 'S' = [System.Drawing.Color]::FromArgb(168, 73, 46); 'E' = $bg }
for ($y = 0; $y -lt 8; $y++) {
  for ($x = 0; $x -lt 11; $x++) {
    $c = $sprite[$y][$x]
    if ($c -ne '.') {
      $brush = New-Object System.Drawing.SolidBrush($colors[[string]$c])
      $g.FillRectangle($brush, $x * 8, $y * 8, 8, 8)
      $brush.Dispose()
    }
  }
}
$g.Dispose()
$crab.Image = $bmp
$form.Controls.Add($crab)

$intro = New-Object System.Windows.Forms.Label
$intro.Text = $T.intro
$intro.Location = New-Object System.Drawing.Point(24, 88)
$intro.Size = New-Object System.Drawing.Size(472, 90)
$form.Controls.Add($intro)

$install = New-Object System.Windows.Forms.Button
$install.Text = $T.install
$install.Font = New-Object System.Drawing.Font('Segoe UI', 12, [System.Drawing.FontStyle]::Bold)
$install.Location = New-Object System.Drawing.Point(24, 186)
$install.Size = New-Object System.Drawing.Size(220, 44)
$install.FlatStyle = 'Flat'
$install.FlatAppearance.BorderColor = $accent
$install.BackColor = $accent
$install.ForeColor = $bg
$form.Controls.Add($install)

$closeBtn = New-Object System.Windows.Forms.Button
$closeBtn.Text = $T.close
$closeBtn.Location = New-Object System.Drawing.Point(256, 186)
$closeBtn.Size = New-Object System.Drawing.Size(120, 44)
$closeBtn.FlatStyle = 'Flat'
$closeBtn.FlatAppearance.BorderColor = [System.Drawing.Color]::FromArgb(61, 48, 36)
$closeBtn.BackColor = $panel
$closeBtn.ForeColor = $text
$closeBtn.Add_Click({ $form.Close() })
$form.Controls.Add($closeBtn)

$bar = New-Object System.Windows.Forms.ProgressBar
$bar.Style = 'Marquee'
$bar.MarqueeAnimationSpeed = 30
$bar.Location = New-Object System.Drawing.Point(24, 244)
$bar.Size = New-Object System.Drawing.Size(472, 8)
$bar.Visible = $false
$form.Controls.Add($bar)

$log = New-Object System.Windows.Forms.TextBox
$log.Multiline = $true
$log.ReadOnly = $true
$log.ScrollBars = 'Vertical'
$log.BackColor = $panel
$log.ForeColor = $text
$log.BorderStyle = 'FixedSingle'
$log.Font = New-Object System.Drawing.Font('Consolas', 9)
$log.Location = New-Object System.Drawing.Point(24, 262)
$log.Size = New-Object System.Drawing.Size(472, 100)
$form.Controls.Add($log)

$link = New-Object System.Windows.Forms.LinkLabel
$link.Text = $T.download
$link.LinkColor = $accent
$link.Location = New-Object System.Drawing.Point(24, 374)
$link.AutoSize = $true
$link.Visible = $false
$link.Add_LinkClicked({ Start-Process 'https://claude.ai/download' })
$form.Controls.Add($link)

$script:Result = 'none'

function Add-Log([string]$line) {
  $log.AppendText($line + "`r`n")
  [System.Windows.Forms.Application]::DoEvents()
}

$install.Add_Click({
  $install.Enabled = $false
  $link.Visible = $false
  $log.Clear()
  $bar.Visible = $true
  try {
    Add-Log $T.looking
    $exe = Find-Claude
    if (-not $exe) {
      Add-Log $T.notfound
      $link.Visible = $true
      $script:Result = 'notfound'

      return
    }
    Add-Log $exe
    Add-Log $T.working

    $listed = Invoke-Claude $exe 'plugin list'
    if ($listed.Code -eq 0 -and $listed.Text -match [regex]::Escape($Plugin)) {
      Add-Log $T.already
      $script:Result = 'already'

      return
    }

    $r = Invoke-Claude $exe "plugin install $Plugin --marketplace $Source"
    if ($r.Text) { Add-Log $r.Text }
    if ($r.Code -eq 0) {
      Add-Log ''
      Add-Log $T.done
      $script:Result = 'done'
    } else {
      Add-Log ''
      Add-Log $T.failed
      $script:Result = 'failed'
    }
  } catch {
    Add-Log ($T.failed)
    Add-Log $_.Exception.Message
    $script:Result = 'failed'
  } finally {
    $bar.Visible = $false
    $install.Enabled = ($script:Result -ne 'done' -and $script:Result -ne 'already')
  }
})

# Test hooks used by the maintainer: CLAWD_TEST=auto clicks the button and prints the log, CLAWD_TEST=shot saves a picture.
$form.Add_Shown({
  if ($env:CLAWD_TEST -eq 'auto') {
    $install.PerformClick()
    [Console]::Out.WriteLine($log.Text)
    [Console]::Out.WriteLine("RESULT=$($script:Result)")
    $form.Close()
  } elseif ($env:CLAWD_TEST -like 'shot*:*') {
    if ($env:CLAWD_TEST -like 'shotrun:*') { $install.PerformClick() }
    $out = $env:CLAWD_TEST.Substring($env:CLAWD_TEST.IndexOf(':') + 1)
    $shot = New-Object System.Drawing.Bitmap($form.ClientSize.Width, $form.ClientSize.Height)
    $form.DrawToBitmap($shot, (New-Object System.Drawing.Rectangle(0, 0, $form.ClientSize.Width, $form.ClientSize.Height)))
    $shot.Save($out)
    $form.Close()
  }
})

[void]$form.ShowDialog()
