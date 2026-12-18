fx_version 'cerulean'
game 'gta5'
lua54 'yes'

name 'rs-crosshair'
author 'RELLAX'
description 'Custom crosshair with a big settings panel (standalone: QBCore, Qbox, ESX)'
version '1.0.0'

shared_script 'config.lua'
client_script 'client.lua'

ui_page 'html/index.html'

files {
    'html/index.html',
    'html/style.css',
    'html/app.js',
}

-- Buyers can open and change these files (Cfx Asset Escrow)
escrow_ignore {
    'config.lua',
}
