param([int]$Port=8780)
$racine=Split-Path $PSScriptRoot
$types=@{'.html'='text/html; charset=utf-8';'.js'='text/javascript; charset=utf-8';'.svg'='image/svg+xml';'.png'='image/png';'.woff2'='font/woff2'}
$l=[System.Net.HttpListener]::new();$l.Prefixes.Add("http://localhost:$Port/");$l.Start()
while($l.IsListening){
  $c=$l.GetContext();$p=$c.Request.Url.AbsolutePath.TrimStart('/');if(!$p){$p='index.html'}
  $f=[IO.Path]::GetFullPath((Join-Path $racine $p))
  if($f.StartsWith($racine) -and (Test-Path $f -PathType Leaf)){$b=[IO.File]::ReadAllBytes($f);$c.Response.ContentType=$types[[IO.Path]::GetExtension($f)];$c.Response.Headers.Add('Cache-Control','no-store');$c.Response.OutputStream.Write($b,0,$b.Length)}else{$c.Response.StatusCode=404}
  $c.Response.Close()
}
