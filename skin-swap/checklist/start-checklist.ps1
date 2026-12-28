$ErrorActionPreference = 'Stop'
Push-Location $PSScriptRoot
try {
    uv run --quiet --no-project python "$PSScriptRoot\serve_matrix.py"
    if ($LASTEXITCODE -ne 0) { throw "清单服务退出，代码 $LASTEXITCODE" }
} finally {
    Pop-Location
}
