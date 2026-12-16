param([string]$Page,[string]$Sortie,[int]$L=1200,[int]$H=750)
$e='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$o=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot $Sortie))
$u='file:///'+($PSScriptRoot -replace '\\','/')+'/'+$Page
Start-Process $e -Wait -ArgumentList '--headless=new','--disable-gpu','--hide-scrollbars','--force-prefers-reduced-motion','--allow-file-access-from-files',"--user-data-dir=$env:TEMP\cigogne-edge","--window-size=$L,$H",'--virtual-time-budget=4000',"--screenshot=`"$o`"","`"$u`""
(Get-Item $o).Length
