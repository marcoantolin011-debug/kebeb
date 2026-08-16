$port = 8080
$baseDir = $PSScriptRoot
if (-not $baseDir) {
    $baseDir = "C:\Users\marco\.gemini\antigravity\scratch\maliano-kebab-pizza-web"
}

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".gif"  = "image/gif"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".woff" = "font/woff"
    ".woff2"= "font/woff2"
    ".ttf"  = "font/ttf"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Prefixes.Add("http://127.0.0.1:$port/")

try {
    $listener.Start()
    Write-Host "==========================================================" -ForegroundColor Green
    Write-Host "  Maliaño Doner Kebab Pizzería Web Server" -ForegroundColor Yellow
    Write-Host "  Servidor activo en: http://localhost:$port/" -ForegroundColor Green
    Write-Host "  Directorio: $baseDir" -ForegroundColor Cyan
    Write-Host "==========================================================" -ForegroundColor Green
} catch {
    Write-Host "Error al iniciar el servidor en el puerto $port : $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $rawUrl = $request.Url.LocalPath
        if ($rawUrl -eq "/" -or $rawUrl -eq "") {
            $rawUrl = "/index.html"
        }

        # Normalize relative path
        $relativePath = $rawUrl.TrimStart("/").Replace("/", "\")
        $filePath = Join-Path $baseDir $relativePath

        if (Test-Path $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
            
            $response.ContentType = $contentType
            $response.StatusCode = 200
            
            # CORS headers
            $response.AddHeader("Access-Control-Allow-Origin", "*")
            $response.AddHeader("Cache-Control", "no-cache")

            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
            $response.OutputStream.Close()
            
            Write-Host "[$($response.StatusCode)] $($request.HttpMethod) $rawUrl" -ForegroundColor Gray
        } else {
            $response.StatusCode = 404
            $response.ContentType = "text/html; charset=utf-8"
            $msg = [System.Text.Encoding]::UTF8.GetBytes("<h1>404 Not Found</h1><p>Archivo no encontrado: $rawUrl</p>")
            $response.ContentLength64 = $msg.Length
            $response.OutputStream.Write($msg, 0, $msg.Length)
            $response.OutputStream.Close()
            
            Write-Host "[$($response.StatusCode)] $($request.HttpMethod) $rawUrl (No encontrado)" -ForegroundColor Yellow
        }
    } catch {
        # Catch client disconnects or minor read errors
    }
}
