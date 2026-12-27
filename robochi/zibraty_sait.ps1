$ErrorActionPreference = 'Stop'
$dir = if (Test-Path (Join-Path $PSScriptRoot 'gra.js')) { $PSScriptRoot } else { Join-Path $PSScriptRoot 'Сайт' }
$out = Join-Path $PSScriptRoot 'Наш_рік.html'
$utf8 = New-Object Text.UTF8Encoding $false
$read = { param($f) [IO.File]::ReadAllText((Join-Path $dir $f), $utf8) }

# Фото й відео НЕ вбудовуються в html: Наш_рік.html бере їх з папки foto, що лежить поруч.
# Тому дарувати треба Наш_рік.html разом з папкою foto (наприклад, одним архівом).
# Тут лише перевіряємо, що всі файли, на які посилається dani.js, справді є в foto.
$dani = & $read 'dani.js'
$propushcheni = @()
foreach ($m in [regex]::Matches($dani, '"(foto/[^"]+)"')) {
  $ls = $dani.LastIndexOf("`n", [math]::Max(0, $m.Index - 1)) + 1
  if ($dani.Substring($ls, $m.Index - $ls).TrimStart().StartsWith('//')) { continue }
  $rel = $m.Groups[1].Value
  if (-not (Test-Path (Join-Path $dir ($rel -replace '/', '\')) -PathType Leaf)) { $propushcheni += $rel }
}

$html = & $read 'index.html'
$html = $html.Replace('<link rel="stylesheet" href="style.css">', "<style>`n" + (& $read 'style.css') + "`n</style>")
$html = $html.Replace('<script src="dani.js"></script>', "<script>`n" + $dani + "`n</script>")
$html = $html.Replace('<script src="gra.js"></script>', "<script>`n" + (& $read 'gra.js') + "`n</script>")
[IO.File]::WriteAllText($out, $html, $utf8)

$kb = [math]::Round((Get-Item $out).Length / 1KB)
"Готово: $out ($kb КБ). Фото й відео — у папці foto поруч, дарувати разом з нею."
if ($propushcheni.Count) { "Не знайдено файли: " + ($propushcheni -join ', ') }
