# Valida os zips gerados por tools/gerar-pacote-chatgpt.js
#
#   powershell -ExecutionPolicy Bypass -File tools/validar-pacote-chatgpt.ps1
#
# Verifica: abre como ZIP, contem exatamente um SKILL.md em <nome>/SKILL.md,
# e o SKILL.md tem frontmatter name/description coerente com o nome do zip.

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

$dir = Join-Path (Split-Path -Parent $PSScriptRoot) 'platforms\chatgpt\skills-zip'
if (-not (Test-Path -LiteralPath $dir)) {
  Write-Output "Pasta nao encontrada: $dir"
  Write-Output "Rode antes:  node tools/gerar-pacote-chatgpt.js"
  exit 1
}

$ok = 0; $falhas = @()
$nomesVistos = @{}

foreach ($f in Get-ChildItem -LiteralPath $dir -Filter *.zip | Sort-Object Name) {
  $esperado = [System.IO.Path]::GetFileNameWithoutExtension($f.Name)
  $combinado = ($esperado -eq 'todas-as-ferramentas' -or $esperado -eq 'todas-as-personas')

  try {
    $z = [System.IO.Compression.ZipFile]::OpenRead($f.FullName)
    try {
      $nomes = @($z.Entries | ForEach-Object { $_.FullName })
      $skillMds = @($nomes | Where-Object { $_ -match '/SKILL\.md$' })

      if (-not $combinado) {
        if ($skillMds.Count -ne 1) { throw ("esperava 1 SKILL.md, encontrou " + $skillMds.Count) }
        $pastaTopo = $skillMds[0] -replace '/SKILL\.md$', ''
        if ($pastaTopo -ne $esperado) { throw ("pasta interna '" + $pastaTopo + "' != nome do arquivo '" + $esperado + "'") }
      } else {
        if ($skillMds.Count -lt 2) { throw ("zip combinado com poucas skills: " + $skillMds.Count) }
      }

      foreach ($sm in $skillMds) {
        $entry = $z.Entries | Where-Object { $_.FullName -eq $sm }
        $sr = New-Object System.IO.StreamReader($entry.Open())
        try { $conteudo = $sr.ReadToEnd() } finally { $sr.Close() }

        if ($conteudo -notmatch '(?m)^name:\s*(\S+)') { throw ("SKILL.md sem 'name:' em " + $sm) }
        $nomeDeclarado = $Matches[1].Trim()
        $pastaTopo = $sm -replace '/SKILL\.md$', ''
        if ($nomeDeclarado -ne $pastaTopo) { throw ("name: '" + $nomeDeclarado + "' != pasta '" + $pastaTopo + "'") }
        if ($conteudo -notmatch '(?m)^description:\s*\S') { throw ("SKILL.md sem 'description:' em " + $sm) }

        if (-not $combinado) {
          if ($nomesVistos.ContainsKey($nomeDeclarado)) {
            throw ("nome '" + $nomeDeclarado + "' duplicado - ja apareceu em " + $nomesVistos[$nomeDeclarado])
          }
          $nomesVistos[$nomeDeclarado] = $f.Name
        }
      }

      $assets = @($nomes | Where-Object { $_ -match '/assets/' })
      $tag = if ($assets.Count -gt 0) { " (+ " + $assets.Count + " asset)" } else { "" }
      Write-Output ("  OK   " + $f.Name.PadRight(34) + $skillMds.Count.ToString().PadLeft(2) + " skill(s)" + $tag)
      $ok++
    } finally { $z.Dispose() }
  } catch {
    Write-Output ("  FALHA " + $f.Name + " -> " + $_.Exception.Message)
    $falhas += $f.Name
  }
}

Write-Output ''
Write-Output ("Nomes de skill unicos entre os zips individuais: " + $nomesVistos.Count)
Write-Output "Validos: $ok   Falhas: $($falhas.Count)"
if ($falhas.Count -gt 0) { exit 1 }
