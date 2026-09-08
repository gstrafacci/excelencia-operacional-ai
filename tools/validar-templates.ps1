# Valida os templates Excel gerados por tools/gerar-templates.js
#
#   powershell -ExecutionPolicy Bypass -File tools/validar-templates.ps1
#
# Verifica, para cada .xlsx: se abre como pacote ZIP, se contém as partes
# OOXML obrigatórias, se todo XML interno é bem formado e se as quatro abas
# esperadas existem.

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

$dir = Join-Path (Split-Path -Parent $PSScriptRoot) 'templates\excel'
if (-not (Test-Path -LiteralPath $dir)) {
  Write-Output "Pasta nao encontrada: $dir"
  Write-Output "Rode antes:  node tools/gerar-templates.js"
  exit 1
}

$obrigatorias = @(
  '[Content_Types].xml', '_rels/.rels', 'xl/workbook.xml',
  'xl/_rels/workbook.xml.rels', 'xl/styles.xml'
)
$abasEsperadas = @('Leia-me', 'Contexto', 'Dados', 'Dicionario')

$ok = 0; $falhas = @()

foreach ($f in Get-ChildItem -LiteralPath $dir -Filter *.xlsx | Sort-Object Name) {
  try {
    $z = [System.IO.Compression.ZipFile]::OpenRead($f.FullName)
    try {
      $nomes = @($z.Entries | ForEach-Object { $_.FullName })

      foreach ($n in $obrigatorias) {
        if ($nomes -notcontains $n) { throw "parte ausente: $n" }
      }

      # todo XML precisa ser bem formado
      foreach ($e in $z.Entries) {
        if ($e.FullName -match '\.(xml|rels)$') {
          $sr = New-Object System.IO.StreamReader($e.Open())
          try { $null = [xml]$sr.ReadToEnd() } finally { $sr.Close() }
        }
      }

      # quatro abas
      $entry = $z.Entries | Where-Object { $_.FullName -eq 'xl/workbook.xml' }
      $sr = New-Object System.IO.StreamReader($entry.Open())
      try { $wb = [xml]$sr.ReadToEnd() } finally { $sr.Close() }
      $abas = @($wb.workbook.sheets.sheet | ForEach-Object { $_.name })
      if ($abas.Count -ne 4) { throw ("esperava 4 abas, encontrou " + $abas.Count) }

      # a aba Dados precisa ter cabecalho
      $entry = $z.Entries | Where-Object { $_.FullName -eq 'xl/worksheets/sheet3.xml' }
      $sr = New-Object System.IO.StreamReader($entry.Open())
      try { $sh = [xml]$sr.ReadToEnd() } finally { $sr.Close() }
      $primeira = $sh.worksheet.sheetData.row | Where-Object { $_.r -eq '1' }
      if (-not $primeira) { throw "aba Dados sem linha de cabecalho" }
      $nCols = @($primeira.c).Count

      Write-Output ("  OK   " + $f.Name.PadRight(42) + "abas: " + ($abas -join ',') + "  colunas: " + $nCols)
      $ok++
    } finally { $z.Dispose() }
  } catch {
    Write-Output ("  FALHA " + $f.Name + " -> " + $_.Exception.Message)
    $falhas += $f.Name
  }
}

Write-Output ''
Write-Output "Validos: $ok   Falhas: $($falhas.Count)"
if ($falhas.Count -gt 0) { exit 1 }
