-- rs-crosshair: standalone, works on QBCore, Qbox, ESX or no framework.
local KVP = 'rs_crosshair'

local SHAPES = {
    dot = true, square = true, plus = true, plusdot = true, x = true, t = true,
    circle = true, circledot = true, scope = true, chevron = true, diamond = true,
    brackets = true, heart = true, star = true,
    triangle = true, squarering = true, dots4 = true, dash = true,
}
local MODES = { always = true, armed = true, aiming = true }
local LIMITS = {
    size = { 2, 40 }, thickness = { 1, 8 }, gap = { 0, 20 }, opacity = { 0.1, 1.0 },
    outline = { 0, 3 }, glow = { 0, 20 }, rotation = { 0, 90 },
}

local settings = {}
local panelOpen = false
local shown = nil

local function isColor(value)
    return type(value) == 'string' and value:match('^#%x%x%x%x%x%x$') ~= nil
end

-- Keep only good values, anything wrong goes back to the default.
local function clean(input)
    local out = {}
    for key, default in pairs(Config.Default) do
        local value = nil
        if type(input) == 'table' then value = input[key] end
        if value == nil or type(value) ~= type(default) then
            value = default
        end
        if LIMITS[key] then
            value = math.min(math.max(value, LIMITS[key][1]), LIMITS[key][2])
        elseif key == 'shape' and not SHAPES[value] then
            value = default
        elseif key == 'mode' and not MODES[value] then
            value = default
        elseif (key == 'color' or key == 'outlineColor') and not isColor(value) then
            value = default
        end
        out[key] = value
    end
    return out
end

local function loadSettings()
    local raw = GetResourceKvpString(KVP)
    local ok, saved = pcall(json.decode, raw or '')
    settings = clean(ok and saved or nil)
end

local function saveSettings()
    SetResourceKvp(KVP, json.encode(settings))
end

local function setShown(value)
    if shown == value then return end
    shown = value
    SendNUIMessage({ action = 'visible', value = value })
end

local function toast(text)
    SendNUIMessage({ action = 'toast', text = text })
end

local function openPanel()
    if panelOpen then return end
    panelOpen = true
    setShown(false)
    SetNuiFocus(true, true)
    SendNUIMessage({ action = 'open', settings = settings, defaults = Config.Default })
end

local function closePanel()
    panelOpen = false
    SetNuiFocus(false, false)
    SendNUIMessage({ action = 'close' })
end

local function toggleCrosshair()
    settings.enabled = not settings.enabled
    saveSettings()
    SendNUIMessage({ action = 'settings', settings = settings })
    toast(settings.enabled and 'Crosshair ON' or 'Crosshair OFF')
end

RegisterCommand(Config.Command, openPanel, false)
RegisterCommand(Config.ToggleCommand, toggleCrosshair, false)
if Config.OpenKey and Config.OpenKey ~= '' then
    RegisterKeyMapping(Config.Command, 'Open crosshair settings', 'keyboard', Config.OpenKey)
end
if Config.ToggleKey and Config.ToggleKey ~= '' then
    RegisterKeyMapping(Config.ToggleCommand, 'Crosshair on/off', 'keyboard', Config.ToggleKey)
end

-- The page asks for the settings when it is loaded.
RegisterNUICallback('ready', function(_, cb)
    cb({ settings = settings, defaults = Config.Default })
end)

RegisterNUICallback('save', function(data, cb)
    settings = clean(data)
    saveSettings()
    SendNUIMessage({ action = 'settings', settings = settings })
    cb({ ok = true, settings = settings })
end)

RegisterNUICallback('close', function(_, cb)
    closePanel()
    cb('ok')
end)

local function shouldShow(ped)
    if IsPauseMenuActive() or IsHudHidden() or IsEntityDead(ped) then return false end
    if settings.hideInVehicle and IsPedInAnyVehicle(ped, false) then return false end
    if settings.mode == 'always' then return true end
    if not IsPedArmed(ped, 6) then return false end -- 4 guns + 2 explosives
    if settings.mode == 'aiming' then
        return IsPlayerFreeAiming(PlayerId()) or IsControlPressed(0, 25)
    end
    return true
end

loadSettings()

CreateThread(function()
    while true do
        local wait = 500
        if settings.enabled and not panelOpen then
            wait = 0
            local show = shouldShow(PlayerPedId())
            setShown(show)
            if show and settings.hideDefault then
                HideHudComponentThisFrame(14) -- GTA reticle
            end
        else
            setShown(false)
        end
        Wait(wait)
    end
end)

AddEventHandler('onResourceStop', function(resource)
    if resource == GetCurrentResourceName() and panelOpen then
        SetNuiFocus(false, false)
    end
end)
