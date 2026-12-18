Config = {}

-- Command to open the panel: /crosshair
Config.Command = 'crosshair'

-- Command to turn the crosshair on/off fast: /crosshairtoggle
Config.ToggleCommand = 'crosshairtoggle'

-- Keys (players can change them in GTA Settings > Key Bindings > FiveM).
-- Put '' to have no key.
Config.OpenKey = ''
Config.ToggleKey = ''

-- What every new player gets the first time.
-- After that each player keeps his own settings (saved on his PC).
Config.Default = {
    enabled      = true,
    shape        = 'plus',      -- dot, square, plus, plusdot, x, t, circle, circledot, scope, chevron, diamond, brackets, heart, star, triangle, squarering, dots4, dash
    color        = '#00f0ff',
    rainbow      = false,       -- animated colors
    size         = 8,           -- 2 - 40
    thickness    = 2,           -- 1 - 8
    gap          = 3,           -- 0 - 20
    opacity      = 1.0,         -- 0.1 - 1.0
    outline      = 1,           -- 0 - 3
    outlineColor = '#000000',
    glow         = 0,           -- 0 - 20
    rotation     = 0,           -- 0 - 90
    mode         = 'armed',     -- always, armed (weapon in hand), aiming (right click)
    hideInVehicle = false,
    hideDefault  = true,        -- hide the GTA reticle
}
