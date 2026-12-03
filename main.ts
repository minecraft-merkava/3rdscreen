/**
 * let currentArmMode_Int = 1
 */
/**
 * let w2r = ""
 */
/**
 * let maxValue = 0
 */
/**
 * jwc 26-0713: last-rendered drive state (direction+turbo) for the render dirty-check (anti-lag)
 */
/**
 * let lastArmCmd_Sent_Str = ""
 */
/**
 * let leftArmLength = 0
 */
/**
 * let newValue = 0
 */
/**
 * jwc-26-0518-1920: UPDATED - 3-Screen Navigation (Wrap-Around) with Drive Control
 * 
 * jwc-26-0518-1920: Screen 0: Bot List (Up/Dn=highlight, Menu=selectâ†'Screen1)
 * 
 * jwc-26-0518-1920: Screen 1: Drive Control (D-pad=drive, A=armUp, B=armDn, A+B+Dpad=turbo, Menuâ†'Screen2)
 * 
 * jwc-26-0518-1920: Screen 2: Config (Up/Dn=select, L/R=edit, A=send, Menuâ†'Screen0 wrap)
 * 
 * jwc-26-0518-1920: Navigation: Menu always goes NEXT, wraps from Screen2â†'Screen0
 * 
 * jwc-26-0518-1920: Buttons: D-pad(4) + A + B + Menu = 7 buttons
 */
/**
 * jwc-26-0518-1920: ARCHIVED renderPage3_Settings (was Page 3, no longer separate screen)
 * 
 * jwc-26-0518-1920: ORIGINAL \/
 * 
 * // Page 3 (currentPage=2): Settings/Status (placeholder)
 * 
 * function renderPage3_Settings () {
 * 
 * // Blue background
 * 
 * scene.setBackgroundColor(8)
 * 
 * sprites.destroyAllSpritesOfKind(SpriteKind.Text)
 * 
 * title3 = textsprite.create("SETTINGS/STATUS", 0, 1)
 * 
 * title3.setPosition(80, 10)
 * 
 * pageNum3 = textsprite.create("[3/3]", 0, 5)
 * 
 * pageNum3.setPosition(145, 10)
 * 
 * // Display basic settings
 * 
 * yPos2 = 30
 * 
 * ch = textsprite.create("Network Ch: " + network_GroupChannel_MyBotAndController_Base0_Int, 0, 15)
 * 
 * ch.setPosition(80, yPos2)
 * 
 * yPos2 += 15
 * 
 * botCount = textsprite.create("Bots: " + scoreboard_BotsAll_ArrayListOfText_2D.length, 0, 15)
 * 
 * botCount.setPosition(80, yPos2)
 * 
 * yPos2 += 15
 * 
 * let freeze = scoreboard_BotsAll_ArrayList_2D_StopFreeze_Bool ? "FROZEN" : "Active"
 * 
 * let freezeColor = scoreboard_BotsAll_ArrayList_2D_StopFreeze_Bool ? 2 : 4
 * 
 * freezeText = textsprite.create("Status: " + freeze, 0, freezeColor)
 * 
 * freezeText.setPosition(80, yPos2)
 * 
 * nav3 = textsprite.create("A:Next B:Back", 0, 7)
 * 
 * nav3.setPosition(80, 112)
 * 
 * }
 */
/**
 * jwc-26-0518-1920: ARCHIVED renderPage2_DetailedView (was Page 2, replaced by Drive Control)
 * 
 * jwc-26-0518-1920: ORIGINAL \/
 * 
 * // Page 2 (currentPage=1): Detailed Bot View - Top-down car visualization
 * 
 * function renderPage2_DetailedView () {
 * 
 * // Black background
 * 
 * scene.setBackgroundColor(15)
 * 
 * sprites.destroyAllSpritesOfKind(SpriteKind.Text)
 * 
 * // Title bar - White text
 * 
 * title2 = textsprite.create("DETAILED BOT VIEW", 0, 1)
 * 
 * title2.setPosition(80, 10)
 * 
 * pageNum2 = textsprite.create("[2/3]", 0, 1)
 * 
 * pageNum2.setPosition(145, 10)
 * 
 * // Get most recent bot data (first in sorted list)
 * 
 * if (scoreboard_BotsAll_ArrayListOfText_2D.length > 0) {
 * 
 * botData = scoreboard_BotsAll_ArrayListOfText_2D[0]
 * 
 * // Extract telemetry values
 * 
 * // S1L - Front-Left wheel
 * 
 * wl = botData[2]
 * 
 * // S0R - Front-Right wheel
 * 
 * wr = botData[3]
 * 
 * // S3L - Rear-Left wheel
 * 
 * w2l = botData[4]
 * 
 * // S2R - Rear-Right wheel
 * 
 * w2r = botData[5]
 * 
 * // S7L - Left servo arm
 * 
 * al = botData[6]
 * 
 * // S6R - Right servo arm
 * 
 * ar = botData[7]
 * 
 * // Car body dimensions and position - Double height
 * 
 * carCenterX = 80
 * 
 * carCenterY = 60
 * 
 * carWidth = 30
 * 
 * // Doubled from 20 to 40
 * 
 * carHeight = 40
 * 
 * carLeft = carCenterX - carWidth / 2
 * 
 * carRight = carCenterX + carWidth / 2
 * 
 * carTop = carCenterY - carHeight / 2
 * 
 * carBottom = carCenterY + carHeight / 2
 * 
 * // Draw car body (rectangle) - Yellow
 * 
 * carBody = image.create(160, 120)
 * 
 * // Yellow outline (color 5)
 * 
 * carBody.drawRect(carLeft, carTop, carWidth, carHeight, 5)
 * 
 * carSprite = sprites.create(carBody, SpriteKind.Text)
 * 
 * carSprite.setPosition(80, 60)
 * 
 * // Wheel dimensions
 * 
 * wheelWidth = 8
 * 
 * wheelHeight = 6
 * 
 * // Draw wheels (4 small rectangles at corners) - Bright Blue
 * 
 * wheelsImg = image.create(160, 120)
 * 
 * // Front-Left wheel
 * 
 * // Bright blue (color 8)
 * 
 * wheelsImg.fillRect(carLeft - wheelWidth - 2, carTop - 2, wheelWidth, wheelHeight, 8)
 * 
 * // Front-Right wheel
 * 
 * // Bright blue
 * 
 * wheelsImg.fillRect(carRight + 2, carTop - 2, wheelWidth, wheelHeight, 8)
 * 
 * // Rear-Left wheel
 * 
 * // Bright blue
 * 
 * wheelsImg.fillRect(carLeft - wheelWidth - 2, carBottom - wheelHeight + 2, wheelWidth, wheelHeight, 8)
 * 
 * // Rear-Right wheel
 * 
 * // Bright blue
 * 
 * wheelsImg.fillRect(carRight + 2, carBottom - wheelHeight + 2, wheelWidth, wheelHeight, 8)
 * 
 * wheelsSprite = sprites.create(wheelsImg, SpriteKind.Text)
 * 
 * wheelsSprite.setPosition(80, 60)
 * 
 * // Draw servo arms (lines extending from car sides) - Bright Orange, 2x length, 3x width
 * 
 * servoImg = image.create(160, 120)
 * 
 * // Left servo arm - horizontal thick line extending left (2x length, 3x width)
 * 
 * // Doubled from 15 to 30
 * 
 * leftArmLength = 30
 * 
 * // Draw 3 parallel lines to make it 3x wider
 * 
 * // Top line
 * 
 * servoImg.drawLine(carLeft, carCenterY - 1, carLeft - leftArmLength, carCenterY - 1, 4)
 * 
 * // Middle line
 * 
 * servoImg.drawLine(carLeft, carCenterY, carLeft - leftArmLength, carCenterY, 4)
 * 
 * // Bottom line
 * 
 * servoImg.drawLine(carLeft, carCenterY + 1, carLeft - leftArmLength, carCenterY + 1, 4)
 * 
 * // Right servo arm - horizontal thick line extending right (2x length, 3x width)
 * 
 * // Doubled from 15 to 30
 * 
 * rightArmLength = 30
 * 
 * // Draw 3 parallel lines to make it 3x wider
 * 
 * // Top line
 * 
 * servoImg.drawLine(carRight, carCenterY - 1, carRight + rightArmLength, carCenterY - 1, 4)
 * 
 * // Middle line
 * 
 * servoImg.drawLine(carRight, carCenterY, carRight + rightArmLength, carCenterY, 4)
 * 
 * // Bottom line
 * 
 * servoImg.drawLine(carRight, carCenterY + 1, carRight + rightArmLength, carCenterY + 1, 4)
 * 
 * servoSprite = sprites.create(servoImg, SpriteKind.Text)
 * 
 * servoSprite.setPosition(80, 60)
 * 
 * // Display parameter labels with variable names - Bright Green values
 * 
 * // Front-Left wheel (WL) - S1L
 * 
 * // Bright green (color 7)
 * 
 * wlText = textsprite.create("S1L:" + wl, 0, 7)
 * 
 * wlText.setMaxFontHeight(5)
 * 
 * wlText.setPosition(carLeft - 10, carTop - 8)
 * 
 * // Front-Right wheel (WR) - S0R
 * 
 * // Bright green
 * 
 * wrText = textsprite.create("S0R:" + wr, 0, 7)
 * 
 * wrText.setMaxFontHeight(5)
 * 
 * wrText.setPosition(carRight + 15, carTop - 8)
 * 
 * // Rear-Left wheel (W2L) - S3L
 * 
 * // Bright green
 * 
 * w2lText = textsprite.create("S3L:" + w2l, 0, 7)
 * 
 * w2lText.setMaxFontHeight(5)
 * 
 * w2lText.setPosition(carLeft - 10, carBottom + 8)
 * 
 * // Rear-Right wheel (W2R) - S2R
 * 
 * // Bright green
 * 
 * w2rText = textsprite.create("S2R:" + w2r, 0, 7)
 * 
 * w2rText.setMaxFontHeight(5)
 * 
 * w2rText.setPosition(carRight + 15, carBottom + 8)
 * 
 * // Left servo arm (AL) - S7L
 * 
 * // Bright green
 * 
 * alText = textsprite.create("S7L:" + al, 0, 7)
 * 
 * alText.setMaxFontHeight(5)
 * 
 * alText.setPosition(carLeft - leftArmLength - 10, carCenterY)
 * 
 * // Right servo arm (AR) - S6R
 * 
 * // Bright green
 * 
 * arText = textsprite.create("S6R:" + ar, 0, 7)
 * 
 * arText.setMaxFontHeight(5)
 * 
 * arText.setPosition(carRight + rightArmLength + 10, carCenterY)
 * 
 * // Display bot ID - White text
 * 
 * // White
 * 
 * botIdText = textsprite.create("Bot: " + botData[0], 0, 1)
 * 
 * botIdText.setMaxFontHeight(5)
 * 
 * botIdText.setPosition(80, 25)
 * 
 * } else {
 * 
 * // No bots available
 * 
 * info2 = textsprite.create("No bots detected", 0, 15)
 * 
 * info2.setPosition(80, 60)
 * 
 * }
 * 
 * // Navigation
 * 
 * nav2 = textsprite.create("A:Next B:Back", 0, 7)
 * 
 * nav2.setPosition(80, 112)
 * 
 * }
 */
/**
 * jwc-26-0518-1920: ARCHIVED forever loop - was: v0.1.x comment holder
 * 
 * jwc-26-0518-1920: ORIGINAL \/
 * 
 * forever(function () {
 * 
 * _codeComment_AsText = "v0.1.x"
 * 
 * })
 * 
 * jwc-26-0518-1920: ORIGINAL /\
 */
/**
 * jwc 26-0713: identity of the highlighted bot so the cursor follows the SAME micro:bit
 */
/**
 * across sorts/adds/deletes (a bare index drifts when the list changes). Resolved back to
 */
/**
 * an index every render inside renderPage_NetAll.
 */
/**
 * jwc-26-0523-1900: REPLACED arm-mode state (currentArmMode_Int + prevAB_Chord_Bool) and chord-undo state with arm-angle estimate vars \/
 */
/**
 * Arms moved to their own page (Control_2, page idx 1) using D-pad mapping (L/R=arm1, U/D=arm2),
 */
/**
 * so arm-mode toggle + chord-undo are no longer needed. Each arm has its own dedicated D-pad direction.
 */
/**
 * arm1_AngleEst_Int / arm2_AngleEst_Int: controller-side estimate of current arm angle (0-220); incremented/decremented by ±3 on each sent arm cmd, matching bot's increment (jwc-26-0523-0800)
 */
/**
 * armLastMoved_Int: 0=none, 1=arm1 just moved (for green flash on Control_2), 2=arm2 just moved
 */
/**
 * ORIGINAL (jwc-26-0523-0300):
 */
/**
 * let prevAB_Chord_Bool = false
 */
/**
 * ORIGINAL (jwc-26-0523-0700):
 */
/**
 * let lastArmCmd_Sent_Tick_Int = 0
 */
/**
 * const LAST_ARM_UNDO_WINDOW_MS_INT = 250
 */
/**
 * jwc-26-0523-2000: REPLACED arm initial angles 90 -> 0 (start at min so user can only ramp up; matches typical "rest" position) \/
 */
/**
 * PRIOR (jwc-26-0523-1900): let arm1_AngleEst_Int = 90; let arm2_AngleEst_Int = 90
 */
/**
 * let title2: TextSprite = null
 */
/**
 * jwc-26-0523-2300: REMOVED - prev_Ctrl2_DpadHeld_Bool no longer needed (Control_2 D-pad is now static Program-style; no per-tick highlight refresh) \/
 */
/**
 * let nav3: TextSprite = null
 */
/**
 * let carBody: Image = null
 */
/**
 * PRIOR (jwc-26-0523-2000): let prev_Ctrl2_DpadHeld_Bool = false
 */
/**
 * let nav: TextSprite = null
 */
/**
 * let upArrow: TextSprite = null
 */
/**
 * jwc-26-0518-1920: ARCHIVED duplicate variable declarations (were at lines 918-1000 in original)
 */
/**
 * Each press sets its counter to CTRLBTN_BLINK_TICKS_INT; polling loop (50ms) decrements;
 */
/**
 * jwc-26-0523-2300: REMOVED /\
 */
/**
 * let botChannelStr = ""
 */
/**
 * jwc-26-0518-1920: already declared above (lines 681-811 equivalent). Keeping as archive reference.
 */
/**
 * let w2l = ""
 */
/**
 * let servoImg: Image = null
 */
/**
 * let servoSprite: Sprite = null
 */
/**
 * let wr = ""
 */
/**
 * let freezeText: TextSprite = null
 */
/**
 * jwc-26-0523-2100: NEW - Tracks B button state on Control_1 across polling ticks so the right-side TURBO indicator updates on both press AND release (per-tap onEvent doesn't fire on release)
 */
/**
 * jwc-26-0523-0500: NEW /\
 */
/**
 * let carBottom = 0
 */
/**
 * let scoreboard_ColumnBackend_FieldNames_ArrayListOfText: string[] = []
 */
/**
 * let scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D: string[] = []
 */
/**
 * let nextPage = 0
 */
/**
 * jwc-26-0518-1920: These were duplicate 'let' declarations that appeared after the forever() block
 */
/**
 * let color = 0
 */
/**
 * let carTop = 0
 */
/**
 * let ar = ""
 */
/**
 * let yPos = 0
 */
/**
 * let wheelsSprite: Sprite = null
 */
/**
 * let arText: TextSprite = null
 */
/**
 * let carRight = 0
 */
/**
 * let wl = ""
 */
/**
 * let network_GroupChannel_NetworkDeviceManager_Base0_Int = 0
 */
/**
 * let pageNum: TextSprite = null
 */
/**
 * let wheelsImg: Image = null
 */
/**
 * let navText = ""
 */
/**
 * let paramValue = 0
 */
/**
 * let scoreboard_ColumnFrontend_TitleNames_ArrayListOfText: string[] = []
 */
/**
 * render forces color=7 (green) while counter>0, color=1 (white) otherwise
 */
/**
 * jwc-26-0530-1000: was prev_Ctrl1_BPressed_Bool (turbo now on Menu)
 */
/**
 * let botIndex = 0
 */
/**
 * let downArrow: TextSprite = null
 */
/**
 * let network_DataPacket_Rcvd_MessageHeader_Key_AsBotId_Str = ""
 */
/**
 * let botData: string[] = []
 */
/**
 * let rightArmLength = 0
 */
/**
 * let paramName = ""
 */
/**
 * let carLeft = 0
 */
/**
 * jwc-26-0523-1900: REPLACED /\
 */
/**
 * let wheelHeight = 0
 */
/**
 * jwc-26-0518-1920: ORIGINAL \/
 */
/**
 * let configPageNum = 0
 */
/**
 * let network_DataPacket_Rcvd_FieldNames_ArrayListOfText: string[] = []
 */
/**
 * let botCount: TextSprite = null
 */
/**
 * jwc-26-0523-1900: REPLACED /\
 */
/**
 * let carHeight = 0
 */
/**
 * let pageNum2: TextSprite = null
 */
/**
 * let al = ""
 */
/**
 * let scoreboard_Bot_Found_Bool = false
 */
/**
 * let actualBotIndex = 0
 */
/**
 * let wrText: TextSprite = null
 */
/**
 * let _codeComment_AsText = ""
 */
/**
 * let title: TextSprite = null
 */
/**
 * let wheelWidth = 0
 */
/**
 * let alText: TextSprite = null
 */
/**
 * let currentValue2 = 0
 */
/**
 * let carWidth = 0
 */
/**
 * let botLine = ""
 */
/**
 * jwc-26-0523-1900: ctrlBtnAB_BlinkTicks_Int retired (no more A+B chord); arm-blink uses armLastMoved_Int instead
 */
/**
 * jwc-26-0518-1920: in the original file - they are not needed since the same variables are
 */
/**
 * let network_DataPacket_Rcvd_ParsedIntoKeyValuePairs_ArrayList: string[] = []
 */
/**
 * let ch: TextSprite = null
 */
/**
 * let carSprite: Sprite = null
 */
/**
 * let w2rText: TextSprite = null
 */
/**
 * let maxScrollOffset = 0
 */
/**
 * let headerText = ""
 */
/**
 * let cycle_Current_Int = 0
 */
/**
 * let selectedParamIndex = 0
 */
/**
 * jwc-26-0523-0500: NEW - Blink-tick counters for press-feedback (green flash -> back to white) \/
 */
/**
 * let w2lText: TextSprite = null
 */
/**
 * let info2: TextSprite = null
 */
/**
 * let wlText: TextSprite = null
 */
/**
 * let age = 0
 */
/**
 * let minValue = 0
 */
/**
 * let newValue2 = 0
 */
/**
 * let yPos2 = 0
 */
/**
 * let prevPage = 0
 */
/**
 * let header: TextSprite = null
 */
/**
 * let carCenterY = 0
 */
/**
 * let botText: TextSprite = null
 */
/**
 * jwc-26-0518-1920: ORIGINAL /\
 */
/**
 * let currentValue = 0
 */
/**
 * let network_DataPacket_Rcvd_MessageHeader_Value_AsBotId_Str = ""
 */
/**
 * let carCenterX = 0
 */
/**
 * let pageNum3: TextSprite = null
 */
/**
 * let debugStatusText = ""
 */
/**
 * let title3: TextSprite = null
 */
/**
 * let botIdText: TextSprite = null
 */
// Sort bots by most recent update (descending cycle_LastUpdate_Int)
function sortBotsByUpdateRecency () {
    // Simple bubble sort (sufficient for up to 50 bots)
    for (let i = 0; i <= scoreboard_BotsAll_ArrayListOfText_2D.length - 1 - 1; i++) {
        for (let j = 0; j <= scoreboard_BotsAll_ArrayListOfText_2D.length - i - 1 - 1; j++) {
            cycle1 = parseFloat(scoreboard_BotsAll_ArrayListOfText_2D[j][2])
            cycle2 = parseFloat(scoreboard_BotsAll_ArrayListOfText_2D[j + 1][2])
            // Sort descending (most recent first)
            if (cycle1 < cycle2) {
                temp = scoreboard_BotsAll_ArrayListOfText_2D[j]
                scoreboard_BotsAll_ArrayListOfText_2D[j] = scoreboard_BotsAll_ArrayListOfText_2D[j + 1]
                scoreboard_BotsAll_ArrayListOfText_2D[j + 1] = temp
            }
        }
    }
}
// jwc-26-0518-1920: REPLACED Up Button handler - was: scroll/select on Page1 + config param on Page3+
// jwc-26-0518-1920: ORIGINAL \/
// // Up Button: Scroll up on live monitor page OR select bot on Page 1 OR select parameter on config page
// controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 0) {
// if (page1_selectedBotIndex >= 0) {
// // Bot selection mode - move selection up
// page1_selectedBotIndex = Math.max(0, page1_selectedBotIndex - 1)
// renderPage1_LiveMonitor()
// } else {
// // Scroll mode
// isScrollPaused = 1
// scrollOffset = Math.max(0, scrollOffset - 1)
// renderPage1_LiveMonitor()
// }
// } else if (currentPage >= 3) {
// // CHANGE 1: Config page - move parameter selection up
// selectedParamIndex = Math.max(0, selectedParamIndex - 1)
// renderBotConfigPage()
// }
// })
// jwc-26-0518-1920: ORIGINAL /\
// jwc-26-0518-1920: NEW Up Button: Screen0=highlight up, Screen2=param up, Screen1=drive(handled in update loop)
// jwc-26-0519: Screen reorder: 0=Drive, 1=Config, 2=BotList
// jwc-26-0523-1900: REPLACED Up handler - shifted Config 1->2, Network 2->3; added new Control_2 (page 1) Arm2-UP dispatch \/
// ORIGINAL (verbatim):
// controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 2) {
// // jwc-26-0521-1300: REPLACED up on Screen2 - wrap-around \/
// // page1_selectedBotIndex = Math.max(0, page1_selectedBotIndex - 1)
// // jwc-26-0521-1300: REPLACED /\
// let botCount2 = scoreboard_BotsAll_ArrayListOfText_2D.length
// if (botCount2 > 0) {
// page1_selectedBotIndex = (page1_selectedBotIndex - 1 + botCount2) % botCount2
// if (page1_selectedBotIndex < scrollOffset) {
// scrollOffset = page1_selectedBotIndex
// } else if (page1_selectedBotIndex >= scrollOffset + MAX_CONSOLE_LINES) {
// scrollOffset = page1_selectedBotIndex - MAX_CONSOLE_LINES + 1
// }
// }
// renderPage_NetAll()
// } else if (currentPage == 1) {
// // jwc-26-0521-1300: REPLACED up on Screen1 - wrap-around \/
// // selectedParamIndex = Math.max(0, selectedParamIndex - 1)
// // jwc-26-0521-1300: REPLACED /\
// let paramCount = configParam_FieldNames_ArrayOfText.length
// selectedParamIndex = (selectedParamIndex - 1 + paramCount) % paramCount
// renderPage_Mod1()
// }
// // Screen 0 (Drive): Up handled in game.onUpdateInterval
// })
// Page 0 (Control_1/Drive): Up handled in game.onUpdateInterval polling loop
// jwc-26-0825-1930: REPLACED - dispatch by KIND instead of literal currentPage number, same
// change as every other dispatch chain this round. ORIGINAL (dispatch by literal number, full
// chain, bodies otherwise identical): if (currentPage == 1) {...} else if (currentPage == 2)
// {...} else if (currentPage == 3) {...} else if (currentPage == 4) {...} else if (currentPage
// == 5) {...} else if (currentPage == 7) {...}  \/
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    let ctrlUpKind_Str = ctrl_CurrentKind_Fn()
    if (ctrlUpKind_Str == "armJog") {
        // Control_2 (Arms): U = Arm2 UP (S6)
        sendDriveCommand("arm2_up")
        arm2_AngleEst_Int = Math.constrain(arm2_AngleEst_Int + 3, 0, 220)
        driveLastCommand = "ARM2 UP"
        armLastDir_Int = 1  // jwc-26-1115-1200: NEW
        armLastMoved_Int = 2
        armLastMoved_BlinkTicks_Int = CTRLBTN_BLINK_TICKS_INT
        renderPage_ArmJog()
    // jwc-26-0806-2040: REPLACED - Config split into 3 pages (2/3/4), each wrapping only within
    // its own CALIB*_IDX_MIN/MAX slice (was one page wrapping across the whole 10/14-param
    // array). Trailing pages renumbered +2 (Network 3->5, DEBUG_2 5->7). ORIGINAL:
    // } else if (currentPage == 2) {
    //     paramCount = configParam_FieldNames_ArrayOfText.length
    //     selectedParamIndex = (selectedParamIndex - 1 + paramCount) % paramCount
    //     renderPage_Mod1()
    // } else if (currentPage == 3) {
    //     ...renderPage_NetAll()
    // } else if (currentPage == 5) {
    //     ...renderPage_NetMy()
    // } \/
    } else if (ctrlUpKind_Str == "calibWhl") {
        // Cal1 (Whl): wrap-around select param up, bounded to this page's param range
        selectedParamIndex = selectedParamIndex - 1
        if (selectedParamIndex < CALIB1_IDX_MIN) {
            selectedParamIndex = CALIB1_IDX_MAX
        }
        renderPage_Mod1()
    // jwc-26-0807-2300: REPLACED - Ch (index 0) is now selectable on Mod_2/Mod_3 too, as an extra
    // stop alongside each page's own range (see calib_PrevIndexWithCh_Fn). ORIGINAL:
    // } else if (currentPage == 3) {
    //     selectedParamIndex = selectedParamIndex - 1
    //     if (selectedParamIndex < CALIB2_IDX_MIN) { selectedParamIndex = CALIB2_IDX_MAX }
    //     renderPage_Mod2()
    // } else if (currentPage == 4) {
    //     selectedParamIndex = selectedParamIndex - 1
    //     if (selectedParamIndex < CALIB3_IDX_MIN) { selectedParamIndex = CALIB3_IDX_MAX }
    //     renderPage_Mod3()
    // } \/
    } else if (ctrlUpKind_Str == "calibWhlTrbo") {
        // Cal2 (WhlTrbo): wrap-around select param up, including Ch as an extra stop
        selectedParamIndex = calib_PrevIndexWithCh_Fn(selectedParamIndex, CALIB2_IDX_MIN, CALIB2_IDX_MAX)
        renderPage_Mod2()
    } else if (ctrlUpKind_Str == "calibArm") {
        // Cal3 (Arm): wrap-around select param up, including Ch as an extra stop
        selectedParamIndex = calib_PrevIndexWithCh_Fn(selectedParamIndex, CALIB3_IDX_MIN, CALIB3_IDX_MAX)
        renderPage_Mod3()
    // jwc-26-0807-2300: REPLACED /\
    } else if (ctrlUpKind_Str == "netAll") {
        // Network (was page 3): wrap-around highlight bot up
        botCount2 = scoreboard_BotsAll_ArrayListOfText_2D.length
        if (botCount2 > 0) {
            page1_selectedBotIndex = (page1_selectedBotIndex - 1 + botCount2) % botCount2
            // jwc 26-0713: anchor selection to the bot's IDENTITY so the highlight follows it
            selectedBotId = scoreboard_BotsAll_ArrayListOfText_2D[page1_selectedBotIndex][0]
            if (page1_selectedBotIndex < scrollOffset) {
                scrollOffset = page1_selectedBotIndex
            } else if (page1_selectedBotIndex >= scrollOffset + MAX_CONSOLE_LINES) {
                scrollOffset = page1_selectedBotIndex - MAX_CONSOLE_LINES + 1
            }
        }
        renderPage_NetAll()
    // jwc-26-0828-1130: REMOVED the netMy2 scroll branch -- NET_MY no longer scrolls. \/
    // The page was rebuilt as a fixed tail view (see renderPage_NetMy): the newest rows are always
    // shown and history is deliberately gone, so there is nothing to scroll toward. Up is now a
    // no-op on this page; MENU pauses the view instead.
    // ORIGINAL:
    // } else if (ctrlUpKind_Str == "netMy2") {
    //     // DEBUG_2 (was page 5): scroll the message log up (toward older entries)
    //     // jwc-26-0801-1440: no flag to set anymore; just move the offset. Once it's
    //     // below netMy_LastKnownMaxScroll_Int, renderPage_NetMy's own check freezes it there.
    //     if (netMy_ScrollOffset_Int > 0) {
    //         netMy_ScrollOffset_Int -= 1
    //         renderPage_NetMy()
    //     }
    // jwc-26-0828-1220: NEW - Up is PAUSE. \/
    // Re-adds a netMy2 branch to this handler; the one removed at jwc-26-0828-1130 was the old
    // scroll action, which is gone for good. Explicit pause rather than a toggle, so pressing Up
    // twice is harmless and the nav label can state plainly what each button does.
    } else if (ctrlUpKind_Str == "netMy2") {
        netMy_ScrollUp_Int += 1   // jwc-26-0829-1320: scroll older (freezes; render clamps)
        // Render once so the subtitle flips to PAUSED immediately -- the 1500ms timer will not
        // redraw again until Down resumes.
        renderPage_NetMy()
    }
    // jwc-26-0828-1220: NEW /\
    // jwc-26-0828-1130: REMOVED /\
    // jwc-26-0806-2040: REPLACED /\
})
// jwc-26-0825-1930: REPLACED /\
// jwc 26-0713: Sort bots ALPHABETICALLY by botId (column 0) for a STABLE list order.
// Replaces sortBotsByUpdateRecency() on the Network screen: recency-sort re-ordered the
// list on every heartbeat (each packet bumps [8]=cycle_LastUpdate), so the list churned
// every few seconds and the highlight cursor jumped between bots. BotIds never change, so
// alphabetical order stays put. (The Age column still shows freshness; it just no longer
// drives ordering.)
function sortBotsByName () {
    // Simple bubble sort (sufficient for up to 50 bots), matching sortBotsByUpdateRecency
    for (let k = 0; k <= scoreboard_BotsAll_ArrayListOfText_2D.length - 1 - 1; k++) {
        for (let l = 0; l <= scoreboard_BotsAll_ArrayListOfText_2D.length - k - 1 - 1; l++) {
            // Ascending A->Z by botId (column 0); string compare is lexicographic
            if (scoreboard_BotsAll_ArrayListOfText_2D[l][0] > scoreboard_BotsAll_ArrayListOfText_2D[l + 1][0]) {
                temp = scoreboard_BotsAll_ArrayListOfText_2D[l]
                scoreboard_BotsAll_ArrayListOfText_2D[l] = scoreboard_BotsAll_ArrayListOfText_2D[l + 1]
                scoreboard_BotsAll_ArrayListOfText_2D[l + 1] = temp
            }
        }
    }
}
// jwc-26-0518-1920: REPLACED B Button handler - was: exit selection / prev page / return from config
// jwc-26-0518-1920: ORIGINAL \/
// // B Button: Exit selection mode OR Previous page OR return to Page 1 from config page
// controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 0 && page1_selectedBotIndex >= 0) {
// // Exit selection mode on Page 1
// page1_selectedBotIndex = -1
// renderPage1_LiveMonitor()
// } else if (currentPage >= 3) {
// // CHANGE 5: Config page - return to Page 1 (Live Monitor)
// // Reset parameter selection
// selectedParamIndex = 0
// switchToPage(0)
// } else {
// // Normal page navigation
// prevPage = (currentPage - 1 + TOTAL_PAGES) % TOTAL_PAGES
// switchToPage(prevPage)
// }
// })
// jwc-26-0518-1920: ORIGINAL /\
// jwc-26-0519: B Button = Previous Screen (reverse of Menu)
// Screen0→Screen2(wrap), Screen1→Screen0, Screen2→Screen1
// On Screen1: only if no A or D-pad pressed (preserves A+B turbo)
// jwc-26-0519: B Button: Screen0(Drive)=ArmDown, Screen1(Config)=back to Drive, Screen2(BotList)=back to Config
// jwc-26-0523-1900: REPLACED B handler - now OK/Confirm/Action under new standard (was Arm-DN on Drive only) \/
// New mapping per standardized button contract:
// Page 0 Control_1: no-op (arms moved to Control_2)
// Page 1 Control_2: no-op (arms are D-pad now)
// Page 2 Config:    Send selected param (was on A handler)
// Page 3 Network:   Select highlighted bot (was on A handler)
// ORIGINAL (verbatim):
// controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 0) {
// // jwc-26-0523-0300: REPLACED arm-down logic - per-arm + chord-aware (skip if A held) \/
// // ORIGINAL:
// // if (!(controller.up.isPressed()) && !(controller.down.isPressed()) && !(controller.left.isPressed()) && !(controller.right.isPressed())) {
// //     sendDriveCommand("arm_000__down")
// //     driveLastCommand = "ARM DOWN"
// //     renderPage_Drive()
// // }
// // Drive (Screen 0): Servo Arm DOWN for currently-selected arm
// // (only if no D-pad pressed; skip if A held since polling loop handles A+B chord -> mode toggle)
// if (!(controller.up.isPressed()) && !(controller.down.isPressed()) && !(controller.left.isPressed()) && !(controller.right.isPressed())) {
// if (!(controller.A.isPressed())) {
// let armDnCmd_Str = currentArmMode_Int == 1 ? "arm1_dn" : "arm2_dn"
// sendDriveCommand(armDnCmd_Str)
// driveLastCommand = (currentArmMode_Int == 1 ? "ARM1" : "ARM2") + " DN"
// // jwc-26-0523-0500: NEW - trigger B button green-flash blink
// ctrlBtnB_BlinkTicks_Int = CTRLBTN_BLINK_TICKS_INT
// // jwc-26-0523-0700: NEW - track for chord-undo (in case B was actually the first half of A+B chord)
// lastArmCmd_Sent_Str = armDnCmd_Str
// lastArmCmd_Sent_Tick_Int = game.runtime()
// renderPage_Drive()
// }
// }
// // jwc-26-0523-0300: REPLACED /\
// }
// // Screen 1 (Program): B does nothing
// // Screen 2 (Network): B does nothing
// })
// jwc-26-0530-1000: REPLACED B handler - was: no-op on Drive/Arms, Send on Config, Select on Network \/
// ORIGINAL (verbatim):
// controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 0 || currentPage == 1) {
// // Control_1 (Drive) & Control_2 (Arms): B has no action (reserved for OK/Action on Config/Network)
// return
// } else if (currentPage == 2) {
// // Config: Send selected parameter to bot (moved from A handler under new standard)
// paramName = configParam_FieldNames_ArrayOfText[selectedParamIndex]
// paramValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
// sendConfigCommand("SET", paramName, paramValue)
// // jwc-26-0521-1050: GET:fieldname readback after SET to confirm value
// radio.setGroup(selectedBotGroupChannel)
// radio.sendString("GET:" + paramName)
// radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
// if (paramName == "groupChanl") {
// selectedBotGroupChannel = paramValue
// // jwc-26-0519: Persist channel change
// settings.writeNumber("botCh", selectedBotGroupChannel)
// }
// // Show "Sent: label=value" in upper-left
// let mod_AbbrSend = ["Ch", "mFwd", "mBwd", "mTrn", "tFwd", "tBwd", "tTrn", "sMin", "sMax", "sInc"]
// mod_LastSentMsg = "Sent:" + mod_AbbrSend[selectedParamIndex] + "=" + paramValue
// renderPage_Mod1()
// } else if (currentPage == 3) {
// // Network: Select highlighted bot, persist to flash, stay on screen (moved from A handler under new standard)
// if (scoreboard_BotsAll_ArrayListOfText_2D.length > 0) {
// configBotId = scoreboard_BotsAll_ArrayListOfText_2D[page1_selectedBotIndex][0]
// let chStrB = scoreboard_BotsAll_ArrayListOfText_2D[page1_selectedBotIndex][1]
// if (chStrB != "" && chStrB != "-") {
// selectedBotGroupChannel = parseFloat(chStrB)
// } else {
// selectedBotGroupChannel = 1
// }
// settings.writeString("botId", configBotId)
// settings.writeNumber("botCh", selectedBotGroupChannel)
// }
// // Stay on Network screen; re-render so row-1 reflects new botId/ch#
// renderPage_NetAll()
// }
// })
// jwc-26-0523-1900: REPLACED /\
// jwc-26-0530-1000: REPLACED /\
// B = Prev-Screen (all pages). D-pad-idle guard prevents accidental nav during drive/arm.
// Entering any Calibrate page (forward or backward) triggers a GET_IN:ALL readback -- see switchToPage.
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (controller.up.isPressed() || controller.down.isPressed() || controller.left.isPressed() || controller.right.isPressed()) {
        return
    }
    // jwc-26-0806-2040: REPLACED - boundary shifts from ==2 to ==4: CALIBRATE now spans pages
    // 2/3/4. ORIGINAL: if (prevPage_B_Int == 2) { ... radio.sendString("" + (configBotId == "" ? "GET:ALL" : (configBotId + ":G:ALL"))) ... } \/
    // jwc-26-0806-2040: REPLACED (2nd pass) - the explicit GET:ALL send here is now redundant:
    // switchToPage sends GET_IN:ALL on entry to EVERY Calibrate page (2/3/4), covering this
    // backward-via-LANS_ALL path too, plus the forward-via-Control_2 path this never covered.
    // selectedParamIndex reset kept (still useful: land on the first param when re-entering the
    // group from behind). ORIGINAL:
    // if (prevPage_B_Int == 4) {
    //     selectedParamIndex = 0
    //     radio.setGroup(selectedBotGroupChannel)
    //     health_CountTx_Fn()
    //     radio.sendString("" + (configBotId == "" ? "GET_IN:ALL" : (configBotId + ":G:ALL")))
    //     radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
    // } \/
    // jwc-26-0825-1930: REMOVED - the "if (prevPage_B_Int == 4) { selectedParamIndex = 0 }" reset
    // that used to sit here is gone outright, for two independent reasons. First, it was already
    // fully redundant even before this round: switchToPage's own Mod_1/2/3 entry branches (below)
    // unconditionally reset selectedParamIndex=0 on EVERY entry to a calib page, forward or
    // backward, so this copy never did anything the other one hadn't already done. Second, under
    // the tier model there is no longer a page number this check COULD target that would mean the
    // same thing: the old "==4" specifically meant "just backed into Mod_3 from LANS_ALL, the one
    // transition that freshly entered the Calibrate group from behind" -- but Mod_1/2/3 are now in
    // the Advanced tier, no longer adjacent to NET_ALL at all, and the only way to freshly enter
    // Advanced is forward, via Credit's Menu action (which always lands on Mod_1, not Mod_3).
    // ORIGINAL:
    // if (prevPage_B_Int == 4) {
    //     selectedParamIndex = 0
    // }  \/
    // jwc-26-0806-2040: REPLACED /\
    // jwc-26-0728-0130: DEFERRED the page switch to the game fiber (was: switchToPage here).
    // Same reason as the A handler above. The radio GET:ALL send stays here -- it touches
    // no sprites, so it is safe on this fiber; only the RENDER must move.
    // ORIGINAL: switchToPage(prevPage_B_Int)
    // jwc-26-0825-1930: REPLACED - tier-model version of "back up and wrap," mirroring the A
    // handler's Next rule: stepping before index 0 of whichever tier is CURRENTLY active always
    // lands on Credit (Standard's own last page). Covers both "Previous from the first Standard
    // page" and "Previous while backing out of the first Advanced page" with one rule. ORIGINAL:
    // prevPage_B_Int = (currentPage - 1 + TOTAL_PAGES) % TOTAL_PAGES
    // ... (further down) ...
    // pendingPage_Int = prevPage_B_Int  \/
    if (ctrl_TierIndex_Fn() <= 0) {
        prevPage_B_Int = ctrl_StandardCount_Int - 1
    } else {
        prevPage_B_Int = currentPage - 1
    }
    pendingPage_Int = prevPage_B_Int
    // jwc-26-0825-1930: REPLACED /\
})
// jwc-26-0530-1000: NEW /\
// // jwc 26-0120-1400 not available for Arcade: serial.redirectToUSB()
function setup_Network_Fn () {
    radio.setGroup(network_GroupChannel_MyBotAndController_Base0_Int)
}
// jwc-26-0518-1920: NEW Screen 1: DRIVE CONTROL
// jwc-26-0518-2000: REPLACED renderPage1_Drive - renamed to renderPage_Drive
// jwc-26-0518-2000: Added split layout: D-pad on left, A/B/A+B on right
// jwc-26-0518-2000: Added bright-green (color 7) highlighting for active buttons
// jwc-26-0530-1000: REPLACED /\
// jwc-26-0523-1900: REPLACED /\
function renderPage_Drive () {
    // jwc-26-0727-1840: NEW measure-only instrumentation (does not alter behavior)
    health_RenderEnter_Fn()
    scene.setBackgroundColor(15)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    // Title bar
    // jwc-26-0521-1200: REPLACED title color 7→8(blue); ctrlSub x:100→94; [1/3]→1/3 x:145→151 \/
    // let ctrlTitle = textsprite.create("CONTROL", 0, 7)
    // let ctrlSub ... setPosition(100, 8)
    // let ctrlPageNum = textsprite.create("[1/3]", 0, 5) ... setPosition(145, 8)
    // jwc-26-0521-1200: REPLACED /\
    // jwc-26-0523-2200: REPLACED title "CONTROL" -> "CONTROL_1" for parity with Control_2 \/
    // PRIOR: let ctrlTitle = textsprite.create("CONTROL", 0, 8)
    // ctrlTitle.setPosition(28, 8)
    // Adjusted x:28 -> 35 to match Control_2's title x-position (both 9-char titles now)
    // jwc-26-0727-1840: RENAMED "CONTROL_1" -> "DRIVE"; x 35 -> 21 for the shorter title. \/
    // Title x follows the file's existing rule: 9 chars = 35, 7 chars = 28, so 5 chars = 21.
    ctrlTitle = textsprite.create("DRIVE", 0, 8)
    ctrlTitle.setMaxFontHeight(5)
    ctrlTitle.setPosition(21, 8)
    // jwc-26-0727-1840: RENAMED /\
    // jwc-26-0523-2200: REPLACED /\
    // jwc-26-0524-0700: REPLACED ctrlSub x:94→100 (match Control_2; ensures gap between title and bot-id) \/
    // PRIOR: ctrlSub.setPosition(94, 8)
    ctrlSub = textsprite.create("" + configBotId + "  Ch:" + selectedBotGroupChannel, 0, 1)
    ctrlSub.setMaxFontHeight(5)
    // jwc-26-0727-1840: x 100 -> 86 to track the shorter "DRIVE" title (5 chars)
    ctrlSub.setPosition(86, 8)
    // jwc-26-0524-0700: REPLACED /\
    // jwc-26-0523-1900: REPLACED page indicator "1/3" -> "1/4" (TOTAL_PAGES now 4 with Control_2) \/
    // ORIGINAL: let ctrlPageNum = textsprite.create("1/3", 0, 5)
    // jwc-26-0727-1840: REPLACED "1/4" -> "1/5" (NETWORK_2 added at page idx 4)
    // jwc-26-0801-0830: REPLACED "1/5" -> "1/6" (DEBUG_2 added at page idx 5)
    // jwc-26-0806-2040: REPLACED "1/6" -> "1/8" (CALIBRATE split from 1 page into 3)
    // jwc-26-0825-1930: REPLACED - counter now comes from ctrl_CounterText_Fn(), which reads the
    // live tier-array lengths instead of a hand-maintained literal (this is what the eight
    // separately-hardcoded "N/8" strings across this file kept drifting out of sync on every past
    // renumber -- see this file's own comment history above for the trail of prior fixes).
    // ORIGINAL: ctrlPageNum = textsprite.create("1/8", 0, 5)  \/
    ctrlPageNum = textsprite.create(ctrl_CounterText_Fn(), 0, 5)
    // jwc-26-0825-1930: REPLACED /\
    // jwc-26-0523-1900: REPLACED /\
    ctrlPageNum.setMaxFontHeight(5)
    ctrlPageNum.setPosition(151, 8)
    // === Detect active buttons ===
    upActive = controller.up.isPressed()
    dnActive = controller.down.isPressed()
    ltActive = controller.left.isPressed()
    rtActive = controller.right.isPressed()
    aActive = controller.A.isPressed()
    bActive = controller.B.isPressed()
    abActive = aActive && bActive
    // jwc-26-0531-1000: NEW - Menu = turbo modifier; track for TURBO indicator highlight
    menuActive = controller.menu.isPressed()
    let colUp = upActive ? 7 : 12
let colDn = dnActive ? 7 : 12
let colLt = ltActive ? 7 : 12
let colRt = rtActive ? 7 : 12
let colStop = (!upActive && !dnActive && !ltActive && !rtActive) ? 5 : 12
// === LEFT SIDE: Pixel D-pad arrows (cx=45, cy=55) ===
    // jwc-26-0728-0700: REPLACED - reuse the same 160x120 image buffer instead of allocating a
    // fresh one every render. \/
    // ORIGINAL: dpadImg = image.create(160, 120)
    // WHY: this is the single largest per-render allocation in the program (~9.6KB
    // contiguous at 4bpp). Every prior render already destroyed the OLD dpadImg's sprite
    // via destroyAllSpritesOfKind, but the image object itself lived on only as long as
    // this global held it -- now it is held forever and just cleared, so the allocator
    // never has to find a fresh 9.6KB contiguous block for this page again.
    if (!dpadImg) {
        dpadImg = image.create(160, 120)
    } else {
        dpadImg.fill(0)
    }
    // jwc-26-0728-0700: REPLACED /\
    cx = 45
    cy = 55
    // Up arrow: shaft + arrowhead (thick = 3 parallel lines)
    dpadImg.drawLine(cx - 1, cy - 8, cx - 1, cy - 22, colUp)
    dpadImg.drawLine(cx, cy - 8, cx, cy - 22, colUp)
    dpadImg.drawLine(cx + 1, cy - 8, cx + 1, cy - 22, colUp)
    dpadImg.drawLine(cx, cy - 26, cx - 6, cy - 18, colUp)
    dpadImg.drawLine(cx, cy - 26, cx + 6, cy - 18, colUp)
    dpadImg.drawLine(cx, cy - 25, cx - 6, cy - 17, colUp)
    dpadImg.drawLine(cx, cy - 25, cx + 6, cy - 17, colUp)
    // Down arrow
    dpadImg.drawLine(cx - 1, cy + 8, cx - 1, cy + 22, colDn)
    dpadImg.drawLine(cx, cy + 8, cx, cy + 22, colDn)
    dpadImg.drawLine(cx + 1, cy + 8, cx + 1, cy + 22, colDn)
    dpadImg.drawLine(cx, cy + 26, cx - 6, cy + 18, colDn)
    dpadImg.drawLine(cx, cy + 26, cx + 6, cy + 18, colDn)
    dpadImg.drawLine(cx, cy + 25, cx - 6, cy + 17, colDn)
    dpadImg.drawLine(cx, cy + 25, cx + 6, cy + 17, colDn)
    // Left arrow
    dpadImg.drawLine(cx - 8, cy - 1, cx - 22, cy - 1, colLt)
    dpadImg.drawLine(cx - 8, cy, cx - 22, cy, colLt)
    dpadImg.drawLine(cx - 8, cy + 1, cx - 22, cy + 1, colLt)
    dpadImg.drawLine(cx - 26, cy, cx - 18, cy - 6, colLt)
    dpadImg.drawLine(cx - 26, cy, cx - 18, cy + 6, colLt)
    dpadImg.drawLine(cx - 25, cy, cx - 17, cy - 6, colLt)
    dpadImg.drawLine(cx - 25, cy, cx - 17, cy + 6, colLt)
    // Right arrow
    dpadImg.drawLine(cx + 8, cy - 1, cx + 22, cy - 1, colRt)
    dpadImg.drawLine(cx + 8, cy, cx + 22, cy, colRt)
    dpadImg.drawLine(cx + 8, cy + 1, cx + 22, cy + 1, colRt)
    dpadImg.drawLine(cx + 26, cy, cx + 18, cy - 6, colRt)
    dpadImg.drawLine(cx + 26, cy, cx + 18, cy + 6, colRt)
    dpadImg.drawLine(cx + 25, cy, cx + 17, cy - 6, colRt)
    dpadImg.drawLine(cx + 25, cy, cx + 17, cy + 6, colRt)
    // Center square (STOP)
    dpadImg.fillRect(cx - 3, cy - 3, 7, 7, colStop)
    dpadSprite = sprites.create(dpadImg, SpriteKind.Text)
    dpadSprite.setPosition(80, 60)
    // Direction labels near arrow tips
    lblF = textsprite.create("F", 0, upActive ? 7 : 1)
    lblF.setMaxFontHeight(5)
    lblF.setPosition(cx, cy - 31)
    lblB2 = textsprite.create("B", 0, dnActive ? 7 : 1)
    lblB2.setMaxFontHeight(5)
    lblB2.setPosition(cx, cy + 31)
    lblL = textsprite.create("L", 0, ltActive ? 7 : 1)
    lblL.setMaxFontHeight(5)
    lblL.setPosition(cx - 32, cy)
    lblR = textsprite.create("R", 0, rtActive ? 7 : 1)
    lblR.setMaxFontHeight(5)
    lblR.setPosition(cx + 32, cy)
    let turboInd_Color_Int = menuActive ? 7 : 12
// jwc-26-0531-1000: REPLACED /\
    turboInd = textsprite.create("[TURBO]", 0, turboInd_Color_Int)
    turboInd.setMaxFontHeight(8)
    turboInd.setPosition(130, 55)
    // jwc-26-0523-2100: NEW /\
    // jwc-26-0523-1900: REPLACED right-side A/B/A+B button labels + nav text - arms moved to Control_2, drive-only here \/
    // ORIGINAL (verbatim):
    // // === RIGHT SIDE: A / B / A+B buttons ===
    // let btnX = 125
    // // jwc-26-0523-0500: REPLACED - OR-in blink-tick state so each press flashes green ~200ms before reverting to white \/
    // // ORIGINAL:
    // // let colA = (aActive && !abActive) ? 7 : 1
    // // let colB2 = (bActive && !abActive) ? 7 : 1
    // // let colAB = abActive ? 7 : 1
    // let colA = ((aActive && !abActive) || ctrlBtnA_BlinkTicks_Int > 0) ? 7 : 1
    // let colB2 = ((bActive && !abActive) || ctrlBtnB_BlinkTicks_Int > 0) ? 7 : 1
    // let colAB = (abActive || ctrlBtnAB_BlinkTicks_Int > 0) ? 7 : 1
    // // jwc-26-0523-0500: REPLACED /\
    // // jwc-26-0523-0300: REPLACED static labels - now reflect current arm mode \/
    // // ORIGINAL:
    // // let ctrlBtnA = textsprite.create("[A] Arm Up", 0, colA)
    // // ctrlBtnA.setMaxFontHeight(8)
    // // ctrlBtnA.setPosition(btnX, 35)
    // // let ctrlBtnB = textsprite.create("[B] Arm Dn", 0, colB2)
    // // ctrlBtnB.setMaxFontHeight(8)
    // // ctrlBtnB.setPosition(btnX, 60)
    // // let ctrlBtnAB = textsprite.create("[A+B]Turbo", 0, colAB)
    // // ctrlBtnAB.setMaxFontHeight(8)
    // // ctrlBtnAB.setPosition(btnX, 85)
    // let armLabel_Str = currentArmMode_Int == 1 ? "Arm1" : "Arm2"
    // let ctrlBtnA = textsprite.create("[A] " + armLabel_Str + " ^", 0, colA)
    // ctrlBtnA.setMaxFontHeight(8)
    // ctrlBtnA.setPosition(btnX, 35)
    // let ctrlBtnB = textsprite.create("[B] " + armLabel_Str + " v", 0, colB2)
    // ctrlBtnB.setMaxFontHeight(8)
    // ctrlBtnB.setPosition(btnX, 60)
    // let ctrlBtnAB = textsprite.create("[A+B]Arm1|2", 0, colAB)
    // ctrlBtnAB.setMaxFontHeight(8)
    // ctrlBtnAB.setPosition(btnX, 85)
    // // jwc-26-0523-0300: REPLACED /\
    // 
    // // === Bottom: Status + Navigation ===
    // let ctrlCmdStatus = textsprite.create("Cmd: " + driveLastCommand, 0, 5)
    // ctrlCmdStatus.setMaxFontHeight(5)
    // ctrlCmdStatus.setPosition(80, 94)
    // // jwc-26-0521-1130: REPLACED nav lines - were too long (cropped) \/
    // // let ctrlNav1 = textsprite.create("Dpad:Drive  A:ArmUp  B:ArmDn", 0, 13)
    // // let ctrlNav2 = textsprite.create("A+B:Turbo  Menu:Next_Screen", 0, 13)
    // // jwc-26-0521-1130: REPLACED /\
    // // jwc-26-0521-1215: REPLACED ctrl nav texts \/
    // // ctrlNav1: "U|D|L|R:Go A:Arm ^ B:Arm v" → "Arm A:^ B:v"
    // // ctrlNav2: "A+B:Turbo Menu:NextScren" → "Menu:NxtScreen"
    // // jwc-26-0521-1215: REPLACED /\
    // let ctrlNav1 = textsprite.create("U|D|L|R:Go Arm A:^ B:v", 0, 13)
    // ctrlNav1.setMaxFontHeight(5)
    // ctrlNav1.setPosition(86, 104)
    // // jwc-26-0523-0300: REPLACED nav2 - A+B now toggles arm mode (was Turbo) \/
    // // ORIGINAL:
    // // let ctrlNav2 = textsprite.create("A+B:Turbo Menu:NxtScreen", 0, 13)
    // let ctrlNav2 = textsprite.create("A+B:Arm1|2 Menu:NxtScreen", 0, 13)
    // // jwc-26-0523-0300: REPLACED /\
    // ctrlNav2.setMaxFontHeight(5)
    // ctrlNav2.setPosition(86, 113)
    // 
    // === Bottom: Status + Navigation (drive-only; arms moved to Control_2) ===
    ctrlCmdStatus = textsprite.create("Cmd: " + driveLastCommand, 0, 5)
    ctrlCmdStatus.setMaxFontHeight(5)
    ctrlCmdStatus.setPosition(80, 94)
    // jwc-26-0530-1000: REPLACED footer labels: turbo B→Menu, nav Menu→B \/
    // PRIOR (jwc-26-0523-2100): ctrlNav1="U|D|L|R:Drive +[B]:Turbo", ctrlNav2="[A]:Nxt  [Menu]:Prv"
    ctrlNav1 = textsprite.create("U|D|L|R:Go + Menu:Turbo", 0, 13)
    ctrlNav1.setMaxFontHeight(5)
    ctrlNav1.setPosition(86, 104)
    // jwc-26-0728-1400: REPLACED - split into two sprites so A sits flush-left and B
    // flush-right instead of both centered together in the middle. \/
    // ORIGINAL: ctrlNav2 = textsprite.create("[A]:Nxt  [B]:Prv", 0, 13)
    //           ctrlNav2.setPosition(86, 113)
    // x values derived from this file's own title-row calibration (5/7/9-char titles at
    // x=21/28/35 -- a validated centerX = 3.5*(charCount+1) left-anchor formula, and the
    // symmetric right-anchor from the page-number sprites at x=151 for 3 chars).
    // jwc-26-0728-1500: REPLACED "[A]:Nxt"/"[B]:Prv" -> "A:Next"/"B:Prev" -- unifies wording
    // with the other 3 screens (x recomputed for 6 chars instead of 7: 25/141, matching
    // NETWORK/CALIBRATE/DEBUG's identical split exactly). \/
    ctrlNav2 = textsprite.create("A:Next", 0, 13)
    ctrlNav2.setMaxFontHeight(5)
    ctrlNav2.setPosition(25, 113)
    ctrlNav2B = textsprite.create("B:Prev", 0, 13)
    ctrlNav2B.setMaxFontHeight(5)
    ctrlNav2B.setPosition(141, 113)
    // jwc-26-0827-1640: NEW - live fps in the free centre slot of the bottom row.
    ctrl_RunLoopFps_Row_Fn()
    // jwc-26-0728-1500: REPLACED /\
    // jwc-26-0728-1400: REPLACED /\
    // jwc-26-0727-1840: NEW measure-only instrumentation (must stay the last statement)
    health_RenderExit_Fn()
}
// jwc-26-0518-1920: REPLACED A Button handler - was: config page access / send command / next page
// jwc-26-0518-1920: ORIGINAL \/
// // A Button: Access config page if bot selected, send command on config page, otherwise next page
// controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 0 && page1_selectedBotIndex >= 0) {
// // Jump to selected bot's config page (Page 3+)
// // Store bot ID for configuration
// configBotId = scoreboard_BotsAll_ArrayListOfText_2D[page1_selectedBotIndex][0]
// // Calculate config page number (Page 3 = first bot, Page 4 = second bot, etc.)
// configPageNum = 3 + page1_selectedBotIndex
// switchToPage(configPageNum)
// } else if (currentPage >= 3) {
// // CHANGE 7: Config page - send selected parameter to bot
// paramName = configParam_FieldNames_ArrayOfText[selectedParamIndex]
// paramValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
// sendConfigCommand("SET", paramName, paramValue)
// // Show confirmation
// game.splash("Sent: " + paramName, "Value: " + paramValue)
// renderBotConfigPage()
// } else {
// // Normal page navigation
// nextPage = (currentPage + 1) % TOTAL_PAGES
// switchToPage(nextPage)
// }
// })
// jwc-26-0518-1920: ORIGINAL /\
// jwc-26-0523-1900: REPLACED A handler - now standardized as Next-Screen on ALL pages \/
// New behavior: A advances to next page (wrap-around). Skipped if any D-pad button is held to prevent accidental page-change during drive or arm operation (see plan advice #1).
// Per-page actions removed from A: ArmUp(Drive) deleted; SendParam(Config) + SelectBot(Network) both moved to B handler under new B=OK/Action standard.
// ORIGINAL (verbatim):
// // jwc-26-0518-1920: NEW A Button: Screen1=servo arm up, Screen2=send config param
// // jwc-26-0519: A Button: Screen0(Drive)=ArmUp, Screen1(Config)=SendParam
// controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 0) {
// // jwc-26-0523-0300: REPLACED arm-up logic - per-arm + chord-aware (skip if B held) \/
// // ORIGINAL:
// // if (!(controller.up.isPressed()) && !(controller.down.isPressed()) && !(controller.left.isPressed()) && !(controller.right.isPressed())) {
// //     sendDriveCommand("arm_045__up_half")
// //     driveLastCommand = "ARM UP"
// //     renderPage_Drive()
// // }
// // Drive (Screen 0): Servo Arm UP for currently-selected arm
// // (only if no D-pad pressed; skip if B held since polling loop handles A+B chord -> mode toggle)
// if (!(controller.up.isPressed()) && !(controller.down.isPressed()) && !(controller.left.isPressed()) && !(controller.right.isPressed())) {
// if (!(controller.B.isPressed())) {
// let armUpCmd_Str = currentArmMode_Int == 1 ? "arm1_up" : "arm2_up"
// sendDriveCommand(armUpCmd_Str)
// driveLastCommand = (currentArmMode_Int == 1 ? "ARM1" : "ARM2") + " UP"
// // jwc-26-0523-0500: NEW - trigger A button green-flash blink
// ctrlBtnA_BlinkTicks_Int = CTRLBTN_BLINK_TICKS_INT
// // jwc-26-0523-0700: NEW - track for chord-undo (in case A was actually the first half of A+B chord)
// lastArmCmd_Sent_Str = armUpCmd_Str
// lastArmCmd_Sent_Tick_Int = game.runtime()
// renderPage_Drive()
// }
// }
// // jwc-26-0523-0300: REPLACED /\
// } else if (currentPage == 2) {
// // jwc-26-0521-1300: NEW A on Screen2 = select highlighted bot + stay on Screen2 \/
// // jwc-26-0521-1305: REPLACED switchToPage(0) → renderPage_NetAll (stay on screen, update row1) \/
// if (scoreboard_BotsAll_ArrayListOfText_2D.length > 0) {
// configBotId = scoreboard_BotsAll_ArrayListOfText_2D[page1_selectedBotIndex][0]
// let chStrA = scoreboard_BotsAll_ArrayListOfText_2D[page1_selectedBotIndex][1]
// if (chStrA != "" && chStrA != "-") {
// selectedBotGroupChannel = parseFloat(chStrA)
// } else {
// selectedBotGroupChannel = 1
// }
// settings.writeString("botId", configBotId)
// settings.writeNumber("botCh", selectedBotGroupChannel)
// }
// // Stay on NETWORK screen; re-render so row-1 reflects new botId/ch#
// renderPage_NetAll()
// // jwc-26-0521-1305: REPLACED /\
// // jwc-26-0521-1300: NEW /\
// } else if (currentPage == 1) {
// // Config (Screen 1): send selected parameter to bot
// paramName = configParam_FieldNames_ArrayOfText[selectedParamIndex]
// paramValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
// sendConfigCommand("SET", paramName, paramValue)
// // jwc-26-0521-1050: NEW - GET:fieldname readback after SET to confirm value \/
// radio.setGroup(selectedBotGroupChannel)
// radio.sendString("GET:" + paramName)
// radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
// // jwc-26-0521-1050: NEW /\
// if (paramName == "groupChanl") {
// selectedBotGroupChannel = paramValue
// // jwc-26-0519: Persist channel change
// settings.writeNumber("botCh", selectedBotGroupChannel)
// }
// // Show "Sent: label=value" in upper-left
// let mod_AbbrSend = ["Ch", "mFwd", "mBwd", "mTrn", "tFwd", "tBwd", "tTrn", "sMin", "sMax", "sInc"]
// mod_LastSentMsg = "Sent:" + mod_AbbrSend[selectedParamIndex] + "=" + paramValue
// renderPage_Mod1()
// }
// // Screen 2 (Bot List): A does nothing
// })
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    // Skip Next-Screen while any D-pad is held (avoid accidental page-change during drive or arm work)
    if (controller.up.isPressed() || controller.down.isPressed() || controller.left.isPressed() || controller.right.isPressed()) {
        return
    }
    // jwc-26-0728-0130: DEFERRED the page switch to the game fiber (was: switchToPage here). \/
    // ORIGINAL: nextPage_Int = (currentPage + 1) % TOTAL_PAGES
    //           switchToPage(nextPage_Int)
    // WHY: this handler runs on the CONTROLLER EVENT fiber. switchToPage renders a
    // DIFFERENT page than whatever background timer is currently rendering, so two
    // different render functions ended up sharing the same module-level sprite globals
    // (title/health_TitleOld, botText/health_RowSpr, yPos/health_YPos ...). One calls
    // destroyAllSpritesOfKind() part-way through the other's build, leaving dangling
    // TextSprite handles that are then immediately .setPosition()'d -> white-screen lockup.
    // Evidence: freeze frequency tracked the background render rate of the pages involved
    // (500ms-timer pages worst, 1000ms next, dirty-checked drive loop least), AND pressing
    // Up/Down on NETWORK never froze -- because that path renders the SAME page the timer
    // renders, so the shared globals stay consistent.
    // Recording intent only; the 50ms game-fiber loop performs the switch (<=50ms later).
    // jwc-26-0825-1930: REPLACED - tier-model version of "advance and wrap," same generic rule as
    // the bot's Next: reaching the end of whichever tier is CURRENTLY active always resets to the
    // first Standard page. Covers both "leaving Credit without pressing Advance" (last Standard
    // slot) and "finishing a lap of Advanced" (last Advanced slot) with one rule, since Credit is
    // just an ordinary Standard member. No flag needed -- Menu on Credit (see its dispatch branch)
    // is the only way into Advanced in the first place. ORIGINAL:
    // pendingPage_Int = (currentPage + 1) % TOTAL_PAGES  \/
    let ctrlActiveTierCount_Int = ctrl_IsStandard_Fn() ? ctrl_StandardCount_Int : ctrl_AdvancedCount_Int
    if (ctrl_TierIndex_Fn() >= ctrlActiveTierCount_Int - 1) {
        pendingPage_Int = 0
    } else {
        pendingPage_Int = currentPage + 1
    }
    // jwc-26-0825-1930: REPLACED /\
    // jwc-26-0728-0130: DEFERRED /\
})
// jwc-26-0523-2000: REPLACED /\
// jwc-26-0518-1920: NEW sendDriveCommand - channel switch + send + switch back
function sendDriveCommand (driveCommand: string) {
    // jwc-26-0825-0230: NEW - FAIL SAFE when no bot is selected. The old gen-1 fallback below
    // broadcast a bare verb with NO bot-id, which EVERY bot on the channel obeys. With bots
    // sharing a channel that means one student's "forward" drives the whole room. "No bot
    // selected" is exactly the cold-start state a classroom hits every morning, so this was the
    // accidental default rather than a deliberate broadcast.
    // Bail BEFORE the TX counter and the group switch, so a refused command costs nothing and
    // is not counted as sent. Serial log is gated behind the existing debug flag because the
    // DRIVE page calls this 20x/second while a direction is held.
    if (configBotId == "") {
        debugStatusText = "No bot selected"
        if (_debug_Show_Priority_Hi_Bool) {
            serial.writeLine("* DRIVE REFUSED: no bot selected (would have broadcast '" + driveCommand + "')")
        }
        return
    }
    // jwc-26-0825-0230: NEW /\
    // jwc-26-0727-1840: NEW measure-only TX counter (one per call; both branches below send once)
    health_CountTx_Fn()
    radio.setGroup(selectedBotGroupChannel)
    // jwc 26-0713: GEN-2 "<botId>:<verb>" (turbo verbs compacted) when a bot is selected;
    // else gen-1 raw verb (broadcast fallback). \/
    // ORIGINAL: radio.sendString(driveCommand)
    // jwc-26-0825-0230: REPLACED - the configBotId == "" branch is unreachable now (guarded
    // above), so the addressed form is unconditional. ORIGINAL:
    // if (configBotId == "") {
    //     radio.sendString(driveCommand)
    // } else {
    //     radio.sendString("" + configBotId + ":" + driveVerb_ToGen2_Fn(driveCommand))
    // } \/
    radio.sendString("" + configBotId + ":" + driveVerb_ToGen2_Fn(driveCommand))
    // jwc-26-0825-0230: REPLACED /\
    // jwc 26-0713: REPLACED /\
    radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
    if (_debug_Show_Priority_Hi_Bool) {
        serial.writeLine("* DRIVE: Ch=" + selectedBotGroupChannel + " Cmd=" + driveCommand)
    }
}
// CHANGE 6: Add function to send configuration commands to bot with dynamic channel switching
// This function switches to bot's channel, sends command, then returns to NDM channel (255)
function sendConfigCommand (commandType: string, paramName2: string, value: number) {
    // jwc-26-0519: Use selectedBotGroupChannel (always up-to-date) instead of stale bot list data
    // This fixes: after groupChanl change, subsequent commands went to OLD channel
    botChannel = selectedBotGroupChannel
    // NDM channel is always 255
    network_GroupChannel_NetworkDeviceManager_Base0_Int = 255
    // jwc 26-0713: GEN-2 "<botId>:S:<abbrev>=<value>" when a bot is selected; else gen-1
    // "<TYPE>:<param>=<value>" (broadcast fallback). \/
    // ORIGINAL: command = "" + commandType + ":" + paramName2 + "=" + value
    // jwc-26-0806-2040: REPLACED - universal abbreviation-only wire protocol: the gen-1 branch
    // now also abbreviates (was sending the full name unabbreviated -- a real existing gap, since
    // gen-2 already abbreviated). Prefixes renamed "SET"/"GET" -> "SET_IN"/"GET_IN" (this
    // function is only ever called with commandType="SET" today, but handles "GET" too for
    // completeness). ORIGINAL:
    // if (configBotId == "") {
    //     command = "" + commandType + ":" + paramName2 + "=" + value
    // } else {
    //     command = "" + configBotId + ":" + (commandType == "SET" ? "S" : "G") + ":" + configParam_AbbrevOf_Fn(paramName2) + "=" + value
    // } \/
    // jwc-26-0825-0230: REPLACED - two changes:
    // (1) FAIL SAFE: the configBotId == "" branch broadcast an un-addressed "SET_IN:x=y" that
    //     EVERY bot on the channel applied. Worst case "SET_IN:Ch=<n>" re-channeled every
    //     listening bot at once. Now refused outright rather than broadcast.
    // (2) Query verb "G:" -> "A:" (Ask), matching the bot's bot_ExpandGen2ToGen1_Fn.
    // ORIGINAL:
    // if (configBotId == "") {
    //     command = "" + (commandType == "SET" ? "SET_IN" : "GET_IN") + ":" + configParam_AbbrevOf_Fn(paramName2) + "=" + value
    // } else {
    //     command = "" + configBotId + ":" + (commandType == "SET" ? "S" : "G") + ":" + configParam_AbbrevOf_Fn(paramName2) + "=" + value
    // } \/
    if (configBotId == "") {
        debugStatusText = "No bot selected"
        serial.writeLine("* CONFIG REFUSED: no bot selected (would have broadcast to every bot on the channel)")
        return
    }
    command = "" + configBotId + ":" + (commandType == "SET" ? "S" : "A") + ":" + configParam_AbbrevOf_Fn(paramName2) + "=" + value
    // jwc-26-0825-0230: REPLACED /\
    // jwc-26-0806-2040: REPLACED /\
    serial.writeLine("* NDM: Switching Ch 255 -> " + botChannel)
// Set debug status for OLED display
    debugStatusText = "TX Ch" + botChannel + ":" + command
    // Switch to bot's channel to send command
    radio.setGroup(botChannel)
    serial.writeLine("* NDM SEND: Ch=" + botChannel + " Cmd=" + command)
// jwc-26-0727-1840: NEW measure-only TX counter
health_CountTx_Fn()
radio.sendString(command)
    // Switch back to NDM channel 255 to receive telemetry
    radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
    serial.writeLine("* NDM: Switched back to Ch 255")
// Debug output
    if (_debug_Show_Priority_Hi_Bool) {
        serial.writeLine("* NDM DEBUG: Bot=" + configBotId + " BotCh=" + botChannel + " Cmd=" + command)
    }
}
// jwc-26-0807-2200: NEW - sends GET_IN:ALL and stays tuned to the bot's channel until the reply
// burst's last message ("sInc") is confirmed received (getAllBurstComplete_Bool, set by the
// radio.onReceivedString GET_OUT: handler), instead of switching back to the NDM channel (255)
// on a fixed guessed delay. GET_IN:ALL's reply is 14 separate radio.sendString calls from the
// bot (settingsOverride_SendData_All_Func); radio.setGroup() is a hardware channel filter, so
// switching back before the burst finishes means those replies are never received at all, not
// just delayed -- confirmed on-device (Cal1's params, the first 5 of the 14 sent, showed stale
// values because the controller had already left the channel before the bot even started
// replying). 500ms cap so an offline/out-of-range bot doesn't hang page entry indefinitely --
// switches back on timeout either way, same as before this fix existed. \/
// jwc-26-0811-0500: NEW - temporary diagnostic logging (measure-only, no behavior change) to
// find where a reported occasional 1-2 SECOND lag comes from -- notably longer than this
// function's own 500ms nominal cap, so either the bot is sometimes not responding at all
// (genuine timeout) or something is stretching wall-clock time beyond the pause(10)-counted
// "waited_Int" (e.g. fiber-scheduler stalls -- this file already tracks tick_Gap_Max_Ms_Int
// elsewhere as a known stall proxy). control.millis() gives real wall-clock elapsed time to
// compare against the nominal counted value. Remove once the cause is identified. \/
function settingsOverride_SendGetAll_AndWaitForReply_Fn () {
    // jwc-26-0825-0230: NEW - FAIL SAFE. The old "GET_IN:ALL" fallback was the single worst
    // un-addressed message: with no bot-id, EVERY bot on the channel answers, and each answer is
    // an 18-message burst -- 30 bots would return 540 packets. Refuse instead of broadcasting.
    if (configBotId == "") {
        debugStatusText = "No bot selected"
        serial.writeLine("* GETALL REFUSED: no bot selected (would have asked every bot on the channel)")
        return
    }
    // jwc-26-0825-0230: NEW /\
    // jwc-26-0826-1730: NEW - arm the in-flight flag BEFORE the request goes out, not after, so
    // the very first reply already sees it set (replies can begin landing during the send itself).
    // Placed after the configBotId=="" early-return above, so a refused request never arms it. \/
    getAllBurstInFlight_Bool = true
    // jwc-26-0826-1730: NEW /\
    getAllBurstComplete_Bool = false
    radio.setGroup(selectedBotGroupChannel)
    health_CountTx_Fn()
    // jwc-26-0825-0230: REPLACED - query verb "G:" -> "A:" (Ask); un-addressed branch removed
    // (guarded above). ORIGINAL:
    // radio.sendString("" + (configBotId == "" ? "GET_IN:ALL" : (configBotId + ":G:ALL"))) \/
    radio.sendString("" + configBotId + ":A:ALL")
    // jwc-26-0825-0230: REPLACED /\
    // jwc-26-0811-0620: REPLACED - the old loop trusted a SOFTWARE COUNTER (waited_Int += 10 per
    // iteration) to track elapsed time, assuming every pause(10) call takes exactly 10ms. On-device
    // testing (the jwc-26-0811-0500/0600 diagnostic logging) proved that assumption false: a
    // TIMED-OUT case where the counter correctly hit its 500 cap measured 1607ms of REAL elapsed
    // time via control.millis() -- ~32ms average per pause(10) call, not 10ms. pause() only
    // guarantees "at least" its argument; when the fiber scheduler is busy (game engine render/
    // update step, radio RX handling, health-stat timers, all cooperatively sharing the same
    // scheduler), a fiber can sit far longer than requested before it actually resumes, and the
    // counter has no way to know that happened. Fix: check the real clock directly instead of
    // counting assumed-10ms ticks, so the timeout genuinely caps at 500ms of wall-clock time
    // regardless of how long any individual pause(10) actually takes. ORIGINAL:
    // let waited_Int = 0
    // let waitStartMs_Int = control.millis()
    // while (!getAllBurstComplete_Bool && waited_Int < 500) {
    //     pause(10)
    //     waited_Int += 10
    // }
    // let waitActualMs_Int = control.millis() - waitStartMs_Int \/
    // jwc-26-0826-1850: REPLACED - added a `pendingPage_Int < 0` term, so a page switch the user
    // has ALREADY asked for aborts this wait instead of being made to sit behind it. \/
    // WHY: this loop parks the GAME fiber for up to 500ms. The A/B handlers only set
    // pendingPage_Int; the actual switch is performed by the 50ms game-fiber loop -- which is the
    // very fiber stuck here. So pressing A during a calibration fetch could not take effect until
    // this loop finished, and the tick that finally ran it then did ~500ms(wait) + ~200ms(the
    // now-pointless re-render below) + ~200ms(the real switchToPage render) back to back.
    // Measured on hardware 26-0826: crash-snapshot peak gaps of 882ms and 1011ms bracket that
    // ~900ms prediction closely, on the two transitions that froze (Mod_3 -> NET_MY_1 and
    // NET_MY_1 -> NET_MY_2) -- both of which sit immediately after a Mod page's GET_ALL.
    // Aborting is safe and loses nothing that matters: the parameter values parsed so far are
    // already stored (radio.onReceivedString writes them as each reply lands, independently of
    // this loop), and every Mod page re-arms its own fetch on entry via
    // pendingModRefresh_PageNum_Int -- so a fetch abandoned on the way OUT of a page is simply
    // re-issued next time that page is actually visited. The radio.setGroup restore below still
    // runs on every path, so an aborted wait can never strand the radio on the bot's channel.
    // ORIGINAL: while (!getAllBurstComplete_Bool && control.millis() - waitStartMs_Int < 500) {
    let waitStartMs_Int = control.millis()
    // jwc-26-1115-2200: REPLACED - burst is 22 messages now (was 18); the measured Lag was already ~510ms for 18, so the old
    // 500ms cap would cut off the tail (incl. sInc/arm values). Scaled to ~700ms (page-switch abort still applies).
    // ORIGINAL: while (!getAllBurstComplete_Bool && pendingPage_Int < 0 && control.millis() - waitStartMs_Int < 500) { \/
    while (!getAllBurstComplete_Bool && pendingPage_Int < 0 && control.millis() - waitStartMs_Int < 700) {
        pause(10)
    }
    // jwc-26-0826-1850: REPLACED /\
    // jwc-26-0826-1730: NEW - burst window is over, whether it completed or timed out. Any reply
    // arriving from here on is a lone one and must render immediately again. Cleared
    // UNCONDITIONALLY (not inside a success branch) so a timeout can never strand the flag true
    // and leave Mod-page rendering suppressed for the rest of the session. The 500ms bound on the
    // loop above guarantees this line is always reached once the flag has been armed. \/
    getAllBurstInFlight_Bool = false
    // jwc-26-0826-1730: NEW /\
    let waitActualMs_Int = control.millis() - waitStartMs_Int
    // jwc-26-0811-0620: REPLACED /\
    serial.writeLine("* GETALL: " + (getAllBurstComplete_Bool ? "burst-received" : "TIMED-OUT") + " actual=" + waitActualMs_Int + "ms")
    // jwc-26-0811-0630: REPLACED - promoted from a temporary diagnostic (conditional "T:"/no
    // prefix) to a permanent status readout: always "Lag:####ms", showing how long the last full
    // GET_IN:ALL data-set actually took to load, whether it completed normally or hit the
    // timeout. ORIGINAL: mod_LastGetAllMsg = (getAllBurstComplete_Bool ? "" : "T:") + waitActualMs_Int + "ms" \/
    // jwc-26-0828-1500: REPLACED - space before "ms" for readability (user request). \/
    //     original   Lag:510ms
    //     1440       Lag: 510 ms    <- I overshot: spaces on BOTH sides
    //     1500       Lag:510 ms     <- user correction: space before "ms" only
    // Width is safe: 10 chars (~35px) centred on x=135 spans 118..152 on a 160px screen, and the
    // GET_ALL wait loop above is bounded at 500ms so the value can never exceed 3 digits.
    // ORIGINAL: mod_LastGetAllMsg = "Lag:" + waitActualMs_Int + "ms"
    mod_LastGetAllMsg = "Lag:" + waitActualMs_Int + " ms"
    // jwc-26-0828-1500: REPLACED /\
    // jwc-26-0811-0630: REPLACED /\
    radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
}
// jwc-26-0811-0500: NEW /\
// jwc-26-0807-2200: NEW /\
// jwc-26-0518-1920: REPLACED Left Button handler - was: enter/exit bot selection + decrease param
// jwc-26-0518-1920: ORIGINAL \/
// // Left Button: Enter/Exit bot selection mode on Page 1 OR decrease parameter value on config page
// controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 0) {
// if (page1_selectedBotIndex >= 0) {
// // Exit selection mode
// page1_selectedBotIndex = -1
// } else {
// // Enter selection mode - select first bot
// if (scoreboard_BotsAll_ArrayListOfText_2D.length > 0) {
// page1_selectedBotIndex = 0
// }
// }
// renderPage1_LiveMonitor()
// } else if (currentPage >= 3) {
// // CHANGE 3: Config page - decrease selected parameter value
// currentValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
// minValue = configParam_Values_Min_ArrayOfNum[selectedParamIndex]
// newValue = Math.max(minValue, currentValue - 1)
// configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue
// renderBotConfigPage()
// }
// })
// jwc-26-0518-1920: ORIGINAL /\
// jwc-26-0523-1900: REPLACED Left handler - shifted Config 1->2; added new Control_2 (page 1) Arm1-UP dispatch \/
// ORIGINAL (verbatim):
// // jwc-26-0518-1920: NEW Left Button: Screen2=decrease param value, Screen1=drive(handled in update loop)
// controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 1) {
// // Config (Screen 1) - decrease selected parameter value
// currentValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
// minValue = configParam_Values_Min_ArrayOfNum[selectedParamIndex]
// newValue = Math.max(minValue, currentValue - 1)
// configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue
// renderPage_Mod1()
// }
// // Screen 1 (Drive): Left handled in game.onUpdateInterval for continuous sending
// })
// Page 0 (Control_1/Drive): Left handled in game.onUpdateInterval polling loop
// jwc-26-0825-1930: REPLACED - dispatch by KIND instead of literal currentPage number. ORIGINAL
// (full chain, bodies otherwise identical): if (currentPage == 1) {...} else if (currentPage ==
// 2) {...} else if (currentPage == 3) {...} else if (currentPage == 4) {...} else if (currentPage
// == 7) {...}  \/
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    let ctrlLeftKind_Str = ctrl_CurrentKind_Fn()
    // jwc-26-0523-2000: REVERSED /\
    if (ctrlLeftKind_Str == "armJog") {
        // jwc-26-0523-2000: REVERSED L from arm1_up -> arm1_dn (user swap of L<->R) \/
        // PRIOR (jwc-26-0523-1900): sendDriveCommand("arm1_up"); +3; "ARM1 UP"
        // Control_2 (Arms): L = Arm1 DN (S7)
        sendDriveCommand("arm1_dn")
        arm1_AngleEst_Int = Math.constrain(arm1_AngleEst_Int - 3, 0, 220)
        driveLastCommand = "ARM1 DN"
        armLastDir_Int = 3  // jwc-26-1115-1200: NEW
        armLastMoved_Int = 1
        armLastMoved_BlinkTicks_Int = CTRLBTN_BLINK_TICKS_INT
        renderPage_ArmJog()
    // jwc-26-0806-2040: REPLACED - Config split into 3 pages (2/3/4); body is fully generic
    // already (indexes by selectedParamIndex, which Up/Down already keeps within the right
    // page's range), so just duplicated for the 2 new page numbers -- only the trailing
    // render-call differs. DEBUG_2 renumbered 5->7. ORIGINAL:
    // } else if (currentPage == 2) {
    //     currentValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
    //     minValue = configParam_Values_Min_ArrayOfNum[selectedParamIndex]
    //     newValue = Math.max(minValue, currentValue - 1)
    //     configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue
    //     renderPage_Mod1()
    // } else if (currentPage == 5) {
    //     ...renderPage_NetMy()
    // } \/
    } else if (ctrlLeftKind_Str == "calibWhl") {
        // Cal1 (Whl): decrease selected parameter value
        currentValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
        minValue = configParam_Values_Min_ArrayOfNum[selectedParamIndex]
        newValue = Math.max(minValue, currentValue - 1)
        configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue
        renderPage_Mod1()
    } else if (ctrlLeftKind_Str == "calibWhlTrbo") {
        // Cal2 (WhlTrbo): decrease selected parameter value
        currentValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
        minValue = configParam_Values_Min_ArrayOfNum[selectedParamIndex]
        newValue = Math.max(minValue, currentValue - 1)
        configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue
        renderPage_Mod2()
    } else if (ctrlLeftKind_Str == "calibArm") {
        // Cal3 (Arm): decrease selected parameter value
        currentValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
        minValue = configParam_Values_Min_ArrayOfNum[selectedParamIndex]
        newValue = Math.max(minValue, currentValue - 1)
        configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue
        renderPage_Mod3()
    } else if (ctrlLeftKind_Str == "netMy2") {
        // jwc-26-0829-1400: Left = jump to FIRST (oldest). scrollUp = maxScroll; the render
        // re-clamps into its snapshot, so this is bounded -- no 999999 sentinel (see 11m).
        netMy_ScrollUp_Int = Math.max(0, netMy_MsgLog_ArrayOfText.length - NETMY_VISIBLE_ROWS_INT)
        renderPage_NetMy()
    // jwc-26-0830-2040: NET_ALL <>:Clr -- Left+Right held together clears the MsgRx no-loss stat.
    // Left/Right are otherwise unused on NET_ALL (its Menu is Ok/select), so the combo is safe here.
    } else if (ctrlLeftKind_Str == "netAll") {
        if (controller.right.isPressed()) { netStat_ResetRx_Fn(); renderPage_NetAll() }
    // jwc-26-0828-1130: REMOVED the netMy2 jump-to-first branch -- no history to jump to. \/
    // ORIGINAL:
    // } else if (ctrlLeftKind_Str == "netMy2") {
    //     // DEBUG_2 (was page 5): Left = jump to first; scrollOffset=0 is below
    //     // netMy_LastKnownMaxScroll_Int (whenever there's more than a screenful of history), so
    //     // renderPage_NetMy's own check freezes it there automatically.
    //     netMy_ScrollOffset_Int = 0
    //     renderPage_NetMy()
    }
    // jwc-26-0828-1130: REMOVED /\
    // jwc-26-0825-1930: REPLACED /\
    // jwc-26-0806-2040: REPLACED /\
})
// jwc-26-0523-2000: REPLACED Control_2 layout - now mirrors Control_1 (left D-pad with arm-direction labels + right 1/3-col with live angle values) \/
// PRIOR (jwc-26-0523-1900): two side-by-side bordered boxes for Arm1 (left) + Arm2 (right). Layout was symmetric but didn't match Control_1's left-D-pad / right-text-column pattern.
// PRIOR (verbatim):
// // jwc-26-0523-1900: NEW - Control_2 (Arms) render. Side-by-side panels for Arm1 (S7) on left, Arm2 (S6) on right \/
// // Layout (160x120):
// //   Title (y=8):     "CONTROL_2" + botId/Ch + "2/4"
// //   Left box (x=8..76, y=18..88):   "Arm1 (S7)" label, current angle, "< L | R >" hint
// //   Right box (x=84..152, y=18..88): "Arm2 (S6)" label, current angle, "^ U | D v" hint
// //   Footer (y=94/104/113): Cmd: status, "L|R:Arm1  U|D:Arm2", "A:Next  B:--  Menu:Prev"
// // Angle text flashes green (color 7) for ~200ms after that arm last moved (see armLastMoved_Int + armLastMoved_BlinkTicks_Int).
// function renderPage_ArmJog () {
// scene.setBackgroundColor(15)
// sprites.destroyAllSpritesOfKind(SpriteKind.Text)
// 
// // === Title bar (matches Control_1 pattern) ===
// let armJog_Title = textsprite.create("CONTROL_2", 0, 8)
// armJog_Title.setMaxFontHeight(5)
// armJog_Title.setPosition(35, 8)
// let armJog_Sub = textsprite.create(configBotId + "  Ch:" + selectedBotGroupChannel, 0, 1)
// armJog_Sub.setMaxFontHeight(5)
// armJog_Sub.setPosition(100, 8)
// let armJog_PageNum = textsprite.create("2/4", 0, 5)
// armJog_PageNum.setMaxFontHeight(5)
// armJog_PageNum.setPosition(151, 8)
// 
// // === Box borders (white outline) for both arm panels ===
// let boxImg = image.create(160, 120)
// boxImg.drawRect(8, 18, 68, 70, 1)   // Left box: Arm1
// boxImg.drawRect(84, 18, 68, 70, 1)  // Right box: Arm2
// let boxSprite = sprites.create(boxImg, SpriteKind.Text)
// boxSprite.setPosition(80, 60)
// 
// // === Arm1 panel content (left box, center x=42) ===
// let arm1Label = textsprite.create("Arm1 (S7)", 0, 8)
// arm1Label.setMaxFontHeight(5)
// arm1Label.setPosition(42, 26)
// let arm1Angle_Color_Int = (armLastMoved_Int == 1 && armLastMoved_BlinkTicks_Int > 0) ? 7 : 1
// let arm1AngleText = textsprite.create("" + arm1_AngleEst_Int, 0, arm1Angle_Color_Int)
// arm1AngleText.setMaxFontHeight(8)
// arm1AngleText.setPosition(42, 52)
// let arm1Hint = textsprite.create("< L | R >", 0, 13)
// arm1Hint.setMaxFontHeight(5)
// arm1Hint.setPosition(42, 80)
// 
// // === Arm2 panel content (right box, center x=118) ===
// let arm2Label = textsprite.create("Arm2 (S6)", 0, 8)
// arm2Label.setMaxFontHeight(5)
// arm2Label.setPosition(118, 26)
// let arm2Angle_Color_Int = (armLastMoved_Int == 2 && armLastMoved_BlinkTicks_Int > 0) ? 7 : 1
// let arm2AngleText = textsprite.create("" + arm2_AngleEst_Int, 0, arm2Angle_Color_Int)
// arm2AngleText.setMaxFontHeight(8)
// arm2AngleText.setPosition(118, 52)
// let arm2Hint = textsprite.create("^ U | D v", 0, 13)
// arm2Hint.setMaxFontHeight(5)
// arm2Hint.setPosition(118, 80)
// 
// // === Bottom: Status + Navigation ===
// let armJog_CmdStatus = textsprite.create("Cmd: " + driveLastCommand, 0, 5)
// armJog_CmdStatus.setMaxFontHeight(5)
// armJog_CmdStatus.setPosition(80, 94)
// let armJog_Nav1 = textsprite.create("L|R:Arm1  U|D:Arm2", 0, 13)
// armJog_Nav1.setMaxFontHeight(5)
// armJog_Nav1.setPosition(86, 104)
// let armJog_Nav2 = textsprite.create("A:Next  B:--  Menu:Prev", 0, 13)
// armJog_Nav2.setMaxFontHeight(5)
// armJog_Nav2.setPosition(86, 113)
// }
// // jwc-26-0523-1900: NEW /\
// 
// NEW layout (160x120) - mirrors Control_1's left-D-pad / right-text-column pattern:
// Title (y=8):       "CONTROL_2" + botId/Ch + "2/4"
// Left 2/3 (x=0..104): D-pad image at cx=45,cy=55 with arm-direction labels (AL/AR + ^/v) around arrow tips
// Arrow mapping (after L<->R swap per jwc-26-0523-2000):
// U -> ArmR ^,  D -> ArmR v,  L -> ArmL v,  R -> ArmL ^
// Right 1/3 (x=105..158): live angle values column
// "ArmL" label + numeric angle, "ArmR" label + numeric angle
// Each angle text flashes green (color 7) ~200ms after that arm last moved (armLastMoved_Int + armLastMoved_BlinkTicks_Int)
// Footer (y=94/104/113): Cmd: status, nav rows
function renderPage_ArmJog () {
    // jwc-26-0727-1840: NEW measure-only instrumentation (does not alter behavior)
    health_RenderEnter_Fn()
    scene.setBackgroundColor(15)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    // === Title bar (matches Control_1 pattern) ===
    // jwc-26-0727-1840: RENAMED "CONTROL_2" -> "CONTROL"; x 35 -> 28 for the 7-char title
    armJog_Title = textsprite.create("CONTROL", 0, 8)
    armJog_Title.setMaxFontHeight(5)
    armJog_Title.setPosition(28, 8)
    armJog_Sub = textsprite.create("" + configBotId + "  Ch:" + selectedBotGroupChannel, 0, 1)
    armJog_Sub.setMaxFontHeight(5)
    // jwc-26-0727-1840: x 100 -> 93 to track the shorter "CONTROL" title (7 chars)
    armJog_Sub.setPosition(93, 8)
    // jwc-26-0727-1840: REPLACED "2/4" -> "2/5" (NETWORK_2 added at page idx 4)
    // jwc-26-0801-0830: REPLACED "2/5" -> "2/6" (DEBUG_2 added at page idx 5)
    // jwc-26-0806-2040: REPLACED "2/6" -> "2/8" (CALIBRATE split from 1 page into 3)
    // jwc-26-0825-1930: REPLACED - counter now from ctrl_CounterText_Fn(), same fix as DRIVE.
    // ORIGINAL: armJog_PageNum = textsprite.create("2/8", 0, 5)  \/
    armJog_PageNum = textsprite.create(ctrl_CounterText_Fn(), 0, 5)
    // jwc-26-0825-1930: REPLACED /\
    armJog_PageNum.setMaxFontHeight(5)
    armJog_PageNum.setPosition(151, 8)
    // jwc-26-0523-2300: REPLACED Control_2 D-pad - was Control_1-style thick 3-line live-colored arrows (cx=45, ±26 extent) with labels at cx±32. Labels collided with arrow tips ("A1 v"/"A1 ^" overlap). \/
    // PRIOR (jwc-26-0523-2000, verbatim):
    // // === Detect active D-pad buttons (for arrow color highlight) ===
    // let upActive = controller.up.isPressed()
    // let dnActive = controller.down.isPressed()
    // let ltActive = controller.left.isPressed()
    // let rtActive = controller.right.isPressed()
    // let colUp = upActive ? 7 : 12
    // let colDn = dnActive ? 7 : 12
    // let colLt = ltActive ? 7 : 12
    // let colRt = rtActive ? 7 : 12
    // let colCenter = (!upActive && !dnActive && !ltActive && !rtActive) ? 5 : 12
    // 
    // // === LEFT SIDE: Pixel D-pad arrows (cx=45, cy=55) - same pattern as Control_1 ===
    // let dpadImg = image.create(160, 120)
    // let cx = 45
    // let cy = 55
    // // Up arrow: shaft + arrowhead (thick = 3 parallel lines)
    // dpadImg.drawLine(cx - 1, cy - 8, cx - 1, cy - 22, colUp)
    // dpadImg.drawLine(cx, cy - 8, cx, cy - 22, colUp)
    // dpadImg.drawLine(cx + 1, cy - 8, cx + 1, cy - 22, colUp)
    // dpadImg.drawLine(cx, cy - 26, cx - 6, cy - 18, colUp)
    // dpadImg.drawLine(cx, cy - 26, cx + 6, cy - 18, colUp)
    // dpadImg.drawLine(cx, cy - 25, cx - 6, cy - 17, colUp)
    // dpadImg.drawLine(cx, cy - 25, cx + 6, cy - 17, colUp)
    // // Down arrow
    // dpadImg.drawLine(cx - 1, cy + 8, cx - 1, cy + 22, colDn)
    // dpadImg.drawLine(cx, cy + 8, cx, cy + 22, colDn)
    // dpadImg.drawLine(cx + 1, cy + 8, cx + 1, cy + 22, colDn)
    // dpadImg.drawLine(cx, cy + 26, cx - 6, cy + 18, colDn)
    // dpadImg.drawLine(cx, cy + 26, cx + 6, cy + 18, colDn)
    // dpadImg.drawLine(cx, cy + 25, cx - 6, cy + 17, colDn)
    // dpadImg.drawLine(cx, cy + 25, cx + 6, cy + 17, colDn)
    // // Left arrow
    // dpadImg.drawLine(cx - 8, cy - 1, cx - 22, cy - 1, colLt)
    // dpadImg.drawLine(cx - 8, cy, cx - 22, cy, colLt)
    // dpadImg.drawLine(cx - 8, cy + 1, cx - 22, cy + 1, colLt)
    // dpadImg.drawLine(cx - 26, cy, cx - 18, cy - 6, colLt)
    // dpadImg.drawLine(cx - 26, cy, cx - 18, cy + 6, colLt)
    // dpadImg.drawLine(cx - 25, cy, cx - 17, cy - 6, colLt)
    // dpadImg.drawLine(cx - 25, cy, cx - 17, cy + 6, colLt)
    // // Right arrow
    // dpadImg.drawLine(cx + 8, cy - 1, cx + 22, cy - 1, colRt)
    // dpadImg.drawLine(cx + 8, cy, cx + 22, cy, colRt)
    // dpadImg.drawLine(cx + 8, cy + 1, cx + 22, cy + 1, colRt)
    // dpadImg.drawLine(cx + 26, cy, cx + 18, cy - 6, colRt)
    // dpadImg.drawLine(cx + 26, cy, cx + 18, cy + 6, colRt)
    // dpadImg.drawLine(cx + 25, cy, cx + 17, cy - 6, colRt)
    // dpadImg.drawLine(cx + 25, cy, cx + 17, cy + 6, colRt)
    // // Center dot
    // dpadImg.fillRect(cx - 3, cy - 3, 7, 7, colCenter)
    // let dpadSprite = sprites.create(dpadImg, SpriteKind.Text)
    // dpadSprite.setPosition(80, 60)
    // 
    // // Direction labels near arrow tips - which arm each direction moves (post-L/R swap)
    // let lblU = textsprite.create("A2 ^", 0, upActive ? 7 : 1)
    // lblU.setMaxFontHeight(5)
    // lblU.setPosition(cx, cy - 31)
    // let lblD = textsprite.create("A2 v", 0, dnActive ? 7 : 1)
    // lblD.setMaxFontHeight(5)
    // lblD.setPosition(cx, cy + 31)
    // let lblL = textsprite.create("A1 v", 0, ltActive ? 7 : 1)
    // lblL.setMaxFontHeight(5)
    // lblL.setPosition(cx - 32, cy)
    // let lblR = textsprite.create("A1 ^", 0, rtActive ? 7 : 1)
    // lblR.setMaxFontHeight(5)
    // lblR.setPosition(cx + 32, cy)
    // 
    // NEW: mirror Program (renderPage_Mod1) screen's smaller single-line D-pad style for visual distinction from Control_1, but keep cx=45 (left 2/3) per user. Static white arrows (no live highlight) — press feedback is in right-column arm-angle green flash via armLastMoved_Int + armLastMoved_BlinkTicks_Int.
    // jwc-26-0728-0700: REPLACED - reuse the same image buffer; see the DRIVE-page dpadImg note
    // at the analogous site above for the full rationale. \/
    // ORIGINAL: dpadImg2 = image.create(160, 120)
    if (!dpadImg2) {
        dpadImg2 = image.create(160, 120)
    } else {
        dpadImg2.fill(0)
    }
    // jwc-26-0728-0700: REPLACED /\
    // left 2/3 horizontal center (matches Control_1)
    // jwc-26-1115-1200: REPLACED - value column removed, so the D-pad is centred (was cx2 = 45, left 2/3). ORIGINAL: cx2 = 45 /
    cx2 = 80
    // jwc-26-1115-1200: REPLACED /\
    cy2 = 55
    // white, static (Program-style)
    dc = 1
    // jwc-26-1115-1200: REPLACED - arrows were static white (dc); now each turns green (7) while that direction's
    // arm-move feedback is active, like the Drive screen's arrows. ORIGINAL (static white): /
    // Up arrow (small single-line arrowhead, ~13px extent)
    // dpadImg2.drawLine(cx2, cy2 - 5, cx2, cy2 - 12, dc)
    // dpadImg2.drawLine(cx2, cy2 - 13, cx2 - 3, cy2 - 9, dc)
    // dpadImg2.drawLine(cx2, cy2 - 13, cx2 + 3, cy2 - 9, dc)
    // Down arrow
    // dpadImg2.drawLine(cx2, cy2 + 5, cx2, cy2 + 12, dc)
    // dpadImg2.drawLine(cx2, cy2 + 13, cx2 - 3, cy2 + 9, dc)
    // dpadImg2.drawLine(cx2, cy2 + 13, cx2 + 3, cy2 + 9, dc)
    // Left arrow
    // dpadImg2.drawLine(cx2 - 5, cy2, cx2 - 12, cy2, dc)
    // dpadImg2.drawLine(cx2 - 13, cy2, cx2 - 9, cy2 - 3, dc)
    // dpadImg2.drawLine(cx2 - 13, cy2, cx2 - 9, cy2 + 3, dc)
    // Right arrow
    // dpadImg2.drawLine(cx2 + 5, cy2, cx2 + 12, cy2, dc)
    // dpadImg2.drawLine(cx2 + 13, cy2, cx2 + 9, cy2 - 3, dc)
    // dpadImg2.drawLine(cx2 + 13, cy2, cx2 + 9, cy2 + 3, dc)
    let colArmU = (armLastMoved_BlinkTicks_Int > 0 && armLastDir_Int == 1) ? 7 : dc
    let colArmD = (armLastMoved_BlinkTicks_Int > 0 && armLastDir_Int == 2) ? 7 : dc
    let colArmL = (armLastMoved_BlinkTicks_Int > 0 && armLastDir_Int == 3) ? 7 : dc
    let colArmR = (armLastMoved_BlinkTicks_Int > 0 && armLastDir_Int == 4) ? 7 : dc
    // Up arrow (small single-line arrowhead, ~13px extent)
    dpadImg2.drawLine(cx2, cy2 - 5, cx2, cy2 - 12, colArmU)
    dpadImg2.drawLine(cx2, cy2 - 13, cx2 - 3, cy2 - 9, colArmU)
    dpadImg2.drawLine(cx2, cy2 - 13, cx2 + 3, cy2 - 9, colArmU)
    // Down arrow
    dpadImg2.drawLine(cx2, cy2 + 5, cx2, cy2 + 12, colArmD)
    dpadImg2.drawLine(cx2, cy2 + 13, cx2 - 3, cy2 + 9, colArmD)
    dpadImg2.drawLine(cx2, cy2 + 13, cx2 + 3, cy2 + 9, colArmD)
    // Left arrow
    dpadImg2.drawLine(cx2 - 5, cy2, cx2 - 12, cy2, colArmL)
    dpadImg2.drawLine(cx2 - 13, cy2, cx2 - 9, cy2 - 3, colArmL)
    dpadImg2.drawLine(cx2 - 13, cy2, cx2 - 9, cy2 + 3, colArmL)
    // Right arrow
    dpadImg2.drawLine(cx2 + 5, cy2, cx2 + 12, cy2, colArmR)
    dpadImg2.drawLine(cx2 + 13, cy2, cx2 + 9, cy2 - 3, colArmR)
    dpadImg2.drawLine(cx2 + 13, cy2, cx2 + 9, cy2 + 3, colArmR)
    // jwc-26-1115-1200: REPLACED /\
    // Center dot
    dpadImg2.fillRect(cx2 - 1, cy2 - 1, 3, 3, dc)
    dpadSprite2 = sprites.create(dpadImg2, SpriteKind.Text)
    dpadSprite2.setPosition(80, 60)
    // Direction labels with Program-style spacing (cy±22 for U/D, cx±28 for L/R) — gives ~9-15px gap past arrow tips so labels don't collide.
    // jwc-26-0811-0800: REPLACED "A1"/"A2" -> "AL"/"AR" for consistency with the bot's own
    // arm-direction labeling (AL=Left/S7, AR=Right/S6). ORIGINALS: "A2 ^"/"A2 v"/"A1 v"/"A1 ^" \/
    // jwc-26-1115-1200: REPLACED - label turns green with its arrow. ORIGINAL: lblU = textsprite.create("AR ^", 0, 1) /
    lblU = textsprite.create("AR ^", 0, (armLastMoved_BlinkTicks_Int > 0 && armLastDir_Int == 1) ? 7 : 1)
    lblU.setMaxFontHeight(5)
    lblU.setPosition(cx2, cy2 - 22)
    // jwc-26-1115-1200: REPLACED - label turns green with its arrow. ORIGINAL: lblD = textsprite.create("AR v", 0, 1) /
    lblD = textsprite.create("AR v", 0, (armLastMoved_BlinkTicks_Int > 0 && armLastDir_Int == 2) ? 7 : 1)
    lblD.setMaxFontHeight(5)
    lblD.setPosition(cx2, cy2 + 22)
    // jwc-26-1115-1200: REPLACED - label turns green with its arrow. ORIGINAL: lblL2 = textsprite.create("AL v", 0, 1) /
    lblL2 = textsprite.create("AL v", 0, (armLastMoved_BlinkTicks_Int > 0 && armLastDir_Int == 3) ? 7 : 1)
    lblL2.setMaxFontHeight(5)
    lblL2.setPosition(cx2 - 28, cy2)
    // jwc-26-1115-1200: REPLACED - label turns green with its arrow. ORIGINAL: lblR2 = textsprite.create("AL ^", 0, 1) /
    lblR2 = textsprite.create("AL ^", 0, (armLastMoved_BlinkTicks_Int > 0 && armLastDir_Int == 4) ? 7 : 1)
    lblR2.setMaxFontHeight(5)
    lblR2.setPosition(cx2 + 28, cy2)
    // jwc-26-0811-0800: REPLACED /\
    // jwc-26-0523-2300: REPLACED /\
    // === RIGHT 1/3-COLUMN: live angle values (x≈105..158, center x=130) ===
    // jwc-26-1115-1200: REPLACED - the ArmL/ArmR numeric readout is removed: it was only a controller-side estimate
    // (fixed +/-3 per press, start 0) that ignored Mod_3's Inc and Min/Max, so it drifted from the real
    // arm. Arrow/label green feedback replaces it. Old block kept, disabled. ORIGINAL: /
    if (false) {
    valX = 130
    // jwc-26-0811-0800: REPLACED "Arm1"/"Arm2" -> "ArmL"/"ArmR" across this block's 3 labels
    // (arm1Label, arm2Label, armJog_Nav1) for consistency with AL/AR elsewhere -- all same length,
    // no position changes needed. ORIGINALS: "Arm1", "Arm2", "L|R:Arm1  U|D:Arm2" \/
    // Arm1 block
    arm1Label = textsprite.create("ArmL", 0, 8)
    arm1Label.setMaxFontHeight(5)
    arm1Label.setPosition(valX, 28)
    let arm1Angle_Color_Int = (armLastMoved_Int == 1 && armLastMoved_BlinkTicks_Int > 0) ? 7 : 1
arm1AngleText = textsprite.create("" + arm1_AngleEst_Int, 0, arm1Angle_Color_Int)
    arm1AngleText.setMaxFontHeight(8)
    arm1AngleText.setPosition(valX, 44)
    // Arm2 block
    arm2Label = textsprite.create("ArmR", 0, 8)
    arm2Label.setMaxFontHeight(5)
    arm2Label.setPosition(valX, 66)
    let arm2Angle_Color_Int = (armLastMoved_Int == 2 && armLastMoved_BlinkTicks_Int > 0) ? 7 : 1
arm2AngleText = textsprite.create("" + arm2_AngleEst_Int, 0, arm2Angle_Color_Int)
    arm2AngleText.setMaxFontHeight(8)
    arm2AngleText.setPosition(valX, 82)
    }
    // jwc-26-1115-1200: REPLACED /\
    // === Bottom: Status + Navigation ===
    armJog_CmdStatus = textsprite.create("Cmd: " + driveLastCommand, 0, 5)
    armJog_CmdStatus.setMaxFontHeight(5)
    armJog_CmdStatus.setPosition(80, 94)
    armJog_Nav1 = textsprite.create("L|R:ArmL  U|D:ArmR", 0, 13)
    // jwc-26-0811-0800: REPLACED /\
    armJog_Nav1.setMaxFontHeight(5)
    armJog_Nav1.setPosition(86, 104)
    // jwc-26-0530-1000: Menu→B
    // jwc-26-0728-1400: REPLACED - split into two sprites, A flush-left / B flush-right;
    // see the identical DRIVE-page split (renderPage_Drive) for the x-value derivation. \/
    // ORIGINAL: armJog_Nav2 = textsprite.create("[A]:Nxt  [B]:Prv", 0, 13)
    //           armJog_Nav2.setPosition(86, 113)
    // jwc-26-0728-1500: REPLACED "[A]:Nxt"/"[B]:Prv" -> "A:Next"/"B:Prev" -- unifies wording
    // with the other 3 screens (x recomputed for 6 chars instead of 7: 25/141, matching
    // NETWORK/CALIBRATE/DEBUG's identical split exactly). \/
    armJog_Nav2 = textsprite.create("A:Next", 0, 13)
    armJog_Nav2.setMaxFontHeight(5)
    armJog_Nav2.setPosition(25, 113)
    armJog_Nav2B = textsprite.create("B:Prev", 0, 13)
    armJog_Nav2B.setMaxFontHeight(5)
    armJog_Nav2B.setPosition(141, 113)
    // jwc-26-0827-1640: NEW - live fps in the free centre slot of the bottom row.
    ctrl_RunLoopFps_Row_Fn()
    // jwc-26-0728-1500: REPLACED /\
    // jwc-26-0728-1400: REPLACED /\
    // jwc-26-0727-1840: NEW measure-only instrumentation (must stay the last statement)
    health_RenderExit_Fn()
}
// jwc-26-0523-1900: REPLACED /\
// ============================================================================
// SETUP FUNCTIONS
// ============================================================================
function setup_BotAndController_Fn () {
    _codeComment_AsText = "Network Data Packet Field Names"
    network_DataPacket_Rcvd_FieldNames_ArrayListOfText = [
    "ID#",
    "CH#",
    "S1L",
    "S0R",
    "S3L",
    "S2R",
    "S7L",
    "S6R"
    ]
    scoreboard_ColumnFrontend_TitleNames_ArrayListOfText = [
    "Id",
    "Ch",
    "WL",
    "WR",
    "W2L",
    "W2R",
    "AL",
    "AR",
    "Age"
    ]
    // Age/cycle placeholder
    scoreboard_ColumnBackend_FieldNames_ArrayListOfText = [
    "?",
    "?",
    "S1L",
    "S0R",
    "S3L",
    "S2R",
    "S7L",
    "S6R",
    "0"
    ]
    scoreboard_BotsAll_ArrayListOfText_2D = []
}
// Drive verbs: base/arm verbs stay as-is; only the long turbo verbs are compacted so
// jwc-26-0811-0830: REPLACED - radio limit corrected 18 -> 19 (see LAN_MY_1 Rx: row fix in
// renderPage4_Network2 and 11h-README-KEYNOTES-Level_03-26-0808-0950.md, 26-0811-0830 entry, for
// the full trace). Compacted verbs are already well under either bound, so this is comment-only.
// ORIGINAL: "<botId>:<verb>" fits the 18-char radio limit. \/
// "<botId>:<verb>" fits the 19-char radio limit.
// jwc-26-0811-0830: REPLACED /\
function driveVerb_ToGen2_Fn (verb: string) {
    if (verb == "forward_turbo") {
        return "fwd_trbo"
    }
    if (verb == "backward_turbo") {
        return "bwd_trbo"
    }
    if (verb == "left_turbo") {
        return "lft_trbo"
    }
    if (verb == "right_turbo") {
        return "rgt_trbo"
    }
    return verb
}
// jwc-26-0518-1920: REPLACED Right Button handler - was: resume auto-scroll + increase param
// jwc-26-0518-1920: ORIGINAL \/
// // Right Button: Resume auto-scrolling OR increase parameter value on config page
// controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 0 && isScrollPaused == 1) {
// isScrollPaused = 0
// scrollOffset = Math.max(0, scoreboard_BotsAll_ArrayListOfText_2D.length - MAX_CONSOLE_LINES)
// renderPage1_LiveMonitor()
// } else if (currentPage >= 3) {
// // CHANGE 4: Config page - increase selected parameter value
// currentValue2 = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
// maxValue = configParam_Values_Max_ArrayOfNum[selectedParamIndex]
// newValue2 = Math.min(maxValue, currentValue2 + 1)
// configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue2
// renderBotConfigPage()
// }
// })
// jwc-26-0518-1920: ORIGINAL /\
// jwc-26-0523-1900: REPLACED Right handler - shifted Config 1->2; added new Control_2 (page 1) Arm1-DN dispatch \/
// ORIGINAL (verbatim):
// // jwc-26-0518-1920: NEW Right Button: Screen2=increase param value, Screen1=drive(handled in update loop)
// controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 1) {
// // Config (Screen 1) - increase selected parameter value
// currentValue2 = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
// maxValue = configParam_Values_Max_ArrayOfNum[selectedParamIndex]
// newValue2 = Math.min(maxValue, currentValue2 + 1)
// configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue2
// renderPage_Mod1()
// }
// // Screen 1 (Drive): Right handled in game.onUpdateInterval for continuous sending
// })
// Page 0 (Control_1/Drive): Right handled in game.onUpdateInterval polling loop
// jwc-26-0825-1930: REPLACED - dispatch by KIND instead of literal currentPage number. ORIGINAL
// (full chain, bodies otherwise identical): if (currentPage == 1) {...} else if (currentPage ==
// 2) {...} else if (currentPage == 3) {...} else if (currentPage == 4) {...} else if (currentPage
// == 7) {...}  \/
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    let ctrlRightKind_Str = ctrl_CurrentKind_Fn()
    // jwc-26-0523-2000: REVERSED /\
    if (ctrlRightKind_Str == "armJog") {
        // jwc-26-0523-2000: REVERSED R from arm1_dn -> arm1_up (user swap of L<->R) \/
        // PRIOR (jwc-26-0523-1900): sendDriveCommand("arm1_dn"); -3; "ARM1 DN"
        // Control_2 (Arms): R = Arm1 UP (S7)
        sendDriveCommand("arm1_up")
        arm1_AngleEst_Int = Math.constrain(arm1_AngleEst_Int + 3, 0, 220)
        driveLastCommand = "ARM1 UP"
        armLastDir_Int = 4  // jwc-26-1115-1200: NEW
        armLastMoved_Int = 1
        armLastMoved_BlinkTicks_Int = CTRLBTN_BLINK_TICKS_INT
        renderPage_ArmJog()
    // jwc-26-0806-2040: REPLACED - Config split into 3 pages (2/3/4); body is fully generic
    // already, just duplicated for the 2 new page numbers. DEBUG_2 renumbered 5->7. ORIGINAL:
    // } else if (currentPage == 2) {
    //     currentValue2 = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
    //     maxValue = configParam_Values_Max_ArrayOfNum[selectedParamIndex]
    //     newValue2 = Math.min(maxValue, currentValue2 + 1)
    //     configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue2
    //     renderPage_Mod1()
    // } else if (currentPage == 5) {
    //     ...renderPage_NetMy()
    // } \/
    } else if (ctrlRightKind_Str == "calibWhl") {
        // Cal1 (Whl): increase selected parameter value
        currentValue2 = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
        maxValue = configParam_Values_Max_ArrayOfNum[selectedParamIndex]
        newValue2 = Math.min(maxValue, currentValue2 + 1)
        configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue2
        renderPage_Mod1()
    } else if (ctrlRightKind_Str == "calibWhlTrbo") {
        // Cal2 (WhlTrbo): increase selected parameter value
        currentValue2 = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
        maxValue = configParam_Values_Max_ArrayOfNum[selectedParamIndex]
        newValue2 = Math.min(maxValue, currentValue2 + 1)
        configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue2
        renderPage_Mod2()
    } else if (ctrlRightKind_Str == "calibArm") {
        // Cal3 (Arm): increase selected parameter value
        currentValue2 = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
        maxValue = configParam_Values_Max_ArrayOfNum[selectedParamIndex]
        newValue2 = Math.min(maxValue, currentValue2 + 1)
        configParam_Values_Now_ArrayOfNum[selectedParamIndex] = newValue2
        renderPage_Mod3()
    } else if (ctrlRightKind_Str == "netMy2") {
        // jwc-26-0829-1400: Right = jump to LAST (newest / live). scrollUp = 0.
        netMy_ScrollUp_Int = 0
        renderPage_NetMy()
    // jwc-26-0830-2040: NET_ALL <>:Clr -- Right+Left held together clears the MsgRx no-loss stat (see LEFT).
    } else if (ctrlRightKind_Str == "netAll") {
        if (controller.left.isPressed()) { netStat_ResetRx_Fn(); renderPage_NetAll() }
    // jwc-26-0828-1130: REMOVED the netMy2 jump-to-last branch -- the tail view is ALWAYS at the
    // end now, so "jump to last" is the permanent state rather than an action. \/
    // ORIGINAL:
    // } else if (ctrlRightKind_Str == "netMy2") {
    //     // DEBUG_2 (was page 5): Right = jump to last. Set scrollOffset to a sentinel far past
    //     // any real maxScroll (this log is capped at netMy_MsgLog_MAX_INT entries, so a real max
    //     // can never approach this), guaranteeing renderPage_NetMy's own
    //     // ">= netMy_LastKnownMaxScroll_Int" check reads true and re-pins to the real max.
    //     netMy_ScrollOffset_Int = 999999
    //     renderPage_NetMy()
    }
    // jwc-26-0828-1130: REMOVED /\
    // jwc-26-0806-2040: REPLACED /\
})
// jwc-26-0825-1930: REPLACED /\
// jwc-26-0523-1900: REPLACED /\
// Process received radio message
function network_Rx_Processing_Func (receivedString: string) {
    if (!(scoreboard_BotsAll_ArrayList_2D_StopFreeze_Bool)) {
        network_DataPacket_Rcvd_Str = receivedString
        if (_debug_Show_Priority_Lo_Bool) {
            serial.writeString("* A: Raw String: ")
serial.writeLine("\"" + network_DataPacket_Rcvd_Str + "\"")
        }
        // Parse message into key-value pairs
        network_DataPacket_Rcvd_ParsedIntoKeyValuePairs_ArrayList = network_DataPacket_Rcvd_Str.split(",")
        network_DataPacket_Rcvd_MessageHeader_Key_AsBotId_Str = network_DataPacket_Rcvd_ParsedIntoKeyValuePairs_ArrayList[0].substr(0, network_DataPacket_Rcvd_ParsedIntoKeyValuePairs_ArrayList[0].indexOf(":"))
        // Blank last argument (<< NOT SEEM TO WORK) -or- Use current string_length (which is more than enough) to insure read to 'end_of_string'
        network_DataPacket_Rcvd_MessageHeader_Value_AsBotId_Str = network_DataPacket_Rcvd_ParsedIntoKeyValuePairs_ArrayList[0].substr(network_DataPacket_Rcvd_ParsedIntoKeyValuePairs_ArrayList[0].indexOf(":") + 1, network_DataPacket_Rcvd_ParsedIntoKeyValuePairs_ArrayList[0].length)
        // jwc-26-0727-1840: NEW measure-only malformed-header counter. \/
        // A first comma-token with no ":" makes substr(0, -1) yield "" above, so the lookup
        // below misses and a junk row gets pushed into scoreboard_BotsAll_ArrayListOfText_2D
        // -- an array with no cap and no pruning, scanned twice and bubble-sorted on every
        // single render of the Network page. NOT FILTERED HERE: this only counts, so the
        // jwc-26-0728-1800: "Bad" -> "MsgBad" on-screen. jwc-26-0728-1900: relocated again,
        // now on the Ch row (row 7). This counter itself is unchanged either time.
        // "MsgBad" reading on NETWORK_2 reflects the current behavior truthfully.
        if (network_DataPacket_Rcvd_ParsedIntoKeyValuePairs_ArrayList[0].indexOf(":") <= 0) {
            rx_Bad_Int += 1
        }
        // jwc-26-0727-1840: NEW /\
        // Check if bot already exists
        scoreboard_Bot_Found_Bool = false
        for (let scoreboard_botsingle_arraylistoftext_1d of scoreboard_BotsAll_ArrayListOfText_2D) {
            // Hardcode 'Index = 0' to access actual 'BotId'
            // Compare w Key(SerialId) vs Value(GroupCh#) for True BotId
            if (scoreboard_botsingle_arraylistoftext_1d[0] == network_DataPacket_Rcvd_MessageHeader_Key_AsBotId_Str) {
                // If Existing, Then Update Row
                scoreboard_Bot_Found_Bool = true
                scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D = scoreboard_botsingle_arraylistoftext_1d
                // jwc-26-0830-0050: removed - sensor cols [2]-[7] compacted out; [2] is now Age
                // doScoreboard_BotSingle_ArrayListOfText_Fill_Fn()
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                // Update cycle timestamp
                scoreboard_botsingle_arraylistoftext_1d[2] = "" + cycle_Current_Int
                if (_debug_Show_Priority_Hi_Bool) {
                    serial.writeString("* C1>")
for (let scoreboard_botsingle_columndata_1d of scoreboard_botsingle_arraylistoftext_1d) {
                        serial.writeString("" + scoreboard_botsingle_columndata_1d + "|")
                    }
                    serial.writeLine("* C1<")
                }
                break;
            }
        }
        // If new bot, create entry
        if (!(scoreboard_Bot_Found_Bool)) {
            // If Not Existing, Then Create New Row
            scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D = []
            // 9 Slots (8 data fields + 1 cycle timestamp)
            for (let index = 0; index < 3; index++) {
                scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D.push("")
            }
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            // Write in the Header Components
            scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D[0] = network_DataPacket_Rcvd_MessageHeader_Key_AsBotId_Str
            scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D[1] = network_DataPacket_Rcvd_MessageHeader_Value_AsBotId_Str
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            // cycle_LastUpdate_Int
            scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D[2] = "" + cycle_Current_Int
            // jwc-26-0830-0050: removed - sensor cols [2]-[7] compacted out; [2] is now Age
            // doScoreboard_BotSingle_ArrayListOfText_Fill_Fn()
            if (_debug_Show_Priority_Hi_Bool) {
                serial.writeString("* D1>")
for (let scoreboard_botsingle_columndata_1d2 of scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D) {
                    serial.writeString("" + scoreboard_botsingle_columndata_1d2 + "|")
                }
                serial.writeLine("* D1<")
            }
            scoreboard_BotsAll_ArrayListOfText_2D.push(scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D)
            // jwc-26-0830-2130: sort HERE -- only when a NEW bot is added -- instead of on every
            // repaint (was in renderPage_NetAll). Updating an existing bot changes its data but not
            // its name, so alphabetical order can only change when a bot is FIRST heard (this push).
            // New bots are rare (each bot is "new" once), so the O(N^2) bubble sort now runs a handful
            // of times as the roster fills, then ~never -- versus every repaint before. This is the
            // main redraw-load fix behind the 26-0830 page-switch freeze (see DATA_REFRESH_MS_INT note).
            sortBotsByName()
        }
        // Output to serial if enabled
        if (scoreboard_Server_SerialPrint_RawScores_Bool) {
            serial.writeLine(network_DataPacket_Rcvd_Str)
        }
    }
}
// jwc-26-0518-1920: REPLACED Down Button handler - was: scroll/select on Page1 + config param on Page3+
// jwc-26-0518-1920: ORIGINAL \/
// // Down Button: Scroll down on live monitor page OR select bot on Page 1 OR select parameter on config page
// controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 0) {
// if (page1_selectedBotIndex >= 0) {
// // Bot selection mode - move selection down
// maxIndex = scoreboard_BotsAll_ArrayListOfText_2D.length - 1
// page1_selectedBotIndex = Math.min(maxIndex, page1_selectedBotIndex + 1)
// renderPage1_LiveMonitor()
// } else {
// // Scroll mode
// isScrollPaused = 1
// maxOffset = Math.max(0, scoreboard_BotsAll_ArrayListOfText_2D.length - MAX_CONSOLE_LINES)
// scrollOffset = Math.min(maxOffset, scrollOffset + 1)
// renderPage1_LiveMonitor()
// }
// } else if (currentPage >= 3) {
// // CHANGE 2: Config page - move parameter selection down
// maxParamIndex = configParam_DisplayNames_ArrayOfText.length - 1
// selectedParamIndex = Math.min(maxParamIndex, selectedParamIndex + 1)
// renderBotConfigPage()
// }
// })
// jwc-26-0518-1920: ORIGINAL /\
// jwc-26-0523-1900: REPLACED Down handler - shifted Config 1->2, Network 2->3; added new Control_2 (page 1) Arm2-DN dispatch \/
// ORIGINAL (verbatim):
// // jwc-26-0518-1920: NEW Down Button: Screen0=highlight down, Screen2=param down, Screen1=drive(handled in update loop)
// controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 2) {
// // jwc-26-0521-1300: REPLACED down on Screen2 - wrap-around \/
// // page1_selectedBotIndex = Math.min(maxIdx, page1_selectedBotIndex + 1)
// // jwc-26-0521-1300: REPLACED /\
// let botCount3 = scoreboard_BotsAll_ArrayListOfText_2D.length
// if (botCount3 > 0) {
// page1_selectedBotIndex = (page1_selectedBotIndex + 1) % botCount3
// if (page1_selectedBotIndex >= scrollOffset + MAX_CONSOLE_LINES) {
// scrollOffset = page1_selectedBotIndex - MAX_CONSOLE_LINES + 1
// } else if (page1_selectedBotIndex < scrollOffset) {
// scrollOffset = page1_selectedBotIndex
// }
// }
// renderPage_NetAll()
// } else if (currentPage == 1) {
// // jwc-26-0521-1300: REPLACED down on Screen1 - wrap-around \/
// // selectedParamIndex = Math.min(maxParamIndex, selectedParamIndex + 1)
// // jwc-26-0521-1300: REPLACED /\
// let paramCount2 = configParam_FieldNames_ArrayOfText.length
// selectedParamIndex = (selectedParamIndex + 1) % paramCount2
// renderPage_Mod1()
// }
// // Screen 0 (Drive): Down handled in game.onUpdateInterval
// })
// Page 0 (Control_1/Drive): Down handled in game.onUpdateInterval polling loop
// jwc-26-0825-1930: REPLACED - dispatch by KIND instead of literal currentPage number. ORIGINAL
// (full chain, bodies otherwise identical): if (currentPage == 1) {...} else if (currentPage ==
// 2) {...} else if (currentPage == 3) {...} else if (currentPage == 4) {...} else if (currentPage
// == 5) {...} else if (currentPage == 7) {...}  \/
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    let ctrlDownKind_Str = ctrl_CurrentKind_Fn()
    if (ctrlDownKind_Str == "armJog") {
        // Control_2 (Arms): D = Arm2 DN (S6)
        sendDriveCommand("arm2_dn")
        arm2_AngleEst_Int = Math.constrain(arm2_AngleEst_Int - 3, 0, 220)
        driveLastCommand = "ARM2 DN"
        armLastDir_Int = 2  // jwc-26-1115-1200: NEW
        armLastMoved_Int = 2
        armLastMoved_BlinkTicks_Int = CTRLBTN_BLINK_TICKS_INT
        renderPage_ArmJog()
    // jwc-26-0806-2040: REPLACED - Config split into 3 pages (2/3/4), each wrapping only within
    // its own CALIB*_IDX_MIN/MAX slice; trailing pages renumbered +2 (Network 3->5, DEBUG_2
    // 5->7). ORIGINAL:
    // } else if (currentPage == 2) {
    //     paramCount2 = configParam_FieldNames_ArrayOfText.length
    //     selectedParamIndex = (selectedParamIndex + 1) % paramCount2
    //     renderPage_Mod1()
    // } else if (currentPage == 3) {
    //     ...renderPage_NetAll()
    // } else if (currentPage == 5) {
    //     ...renderPage_NetMy()
    // } \/
    } else if (ctrlDownKind_Str == "calibWhl") {
        // Cal1 (Whl): wrap-around select param down, bounded to this page's param range
        selectedParamIndex = selectedParamIndex + 1
        if (selectedParamIndex > CALIB1_IDX_MAX) {
            selectedParamIndex = CALIB1_IDX_MIN
        }
        renderPage_Mod1()
    // jwc-26-0807-2300: REPLACED - Ch (index 0) is now selectable on Mod_2/Mod_3 too, as an extra
    // stop alongside each page's own range (see calib_NextIndexWithCh_Fn). ORIGINAL:
    // } else if (currentPage == 3) {
    //     selectedParamIndex = selectedParamIndex + 1
    //     if (selectedParamIndex > CALIB2_IDX_MAX) { selectedParamIndex = CALIB2_IDX_MIN }
    //     renderPage_Mod2()
    // } else if (currentPage == 4) {
    //     selectedParamIndex = selectedParamIndex + 1
    //     if (selectedParamIndex > CALIB3_IDX_MAX) { selectedParamIndex = CALIB3_IDX_MIN }
    //     renderPage_Mod3()
    // } \/
    } else if (ctrlDownKind_Str == "calibWhlTrbo") {
        // Cal2 (WhlTrbo): wrap-around select param down, including Ch as an extra stop
        selectedParamIndex = calib_NextIndexWithCh_Fn(selectedParamIndex, CALIB2_IDX_MIN, CALIB2_IDX_MAX)
        renderPage_Mod2()
    } else if (ctrlDownKind_Str == "calibArm") {
        // Cal3 (Arm): wrap-around select param down, including Ch as an extra stop
        selectedParamIndex = calib_NextIndexWithCh_Fn(selectedParamIndex, CALIB3_IDX_MIN, CALIB3_IDX_MAX)
        renderPage_Mod3()
    // jwc-26-0807-2300: REPLACED /\
    } else if (ctrlDownKind_Str == "netAll") {
        // Network (was page 3): wrap-around highlight bot down
        botCount3 = scoreboard_BotsAll_ArrayListOfText_2D.length
        if (botCount3 > 0) {
            page1_selectedBotIndex = (page1_selectedBotIndex + 1) % botCount3
            // jwc 26-0713: anchor selection to the bot's IDENTITY so the highlight follows it
            selectedBotId = scoreboard_BotsAll_ArrayListOfText_2D[page1_selectedBotIndex][0]
            if (page1_selectedBotIndex >= scrollOffset + MAX_CONSOLE_LINES) {
                scrollOffset = page1_selectedBotIndex - MAX_CONSOLE_LINES + 1
            } else if (page1_selectedBotIndex < scrollOffset) {
                scrollOffset = page1_selectedBotIndex
            }
        }
        renderPage_NetAll()
    // jwc-26-0828-1130: REPLACED the netMy2 scroll-down branch with CLEAR LOG. \/
    // Scrolling is gone (fixed tail view), which frees Down. The clear action moves here from MENU,
    // because MENU now carries Pause -- the one page action the user actually asked for. Clear is
    // still worth keeping for classroom use ("start a fresh capture"), just not worth a nav label:
    // the bottom row only has room for three, and Pause earns the slot.
    // ORIGINAL:
    // } else if (ctrlDownKind_Str == "netMy2") {
    //     // DEBUG_2 (was page 5): scroll the message log down (toward newer entries)
    //     // jwc-26-0801-1440: no flag to set here either; just move the offset.
    //     // renderPage_NetMy's own check (offset >= last render's max) resumes following on its
    //     // own the moment this reaches the true tail -- one condition, one place, not duplicated
    //     // here via a separate maxScrollDn comparison that could drift out of sync with it.
    //     let netMy_MaxScrollDn = Math.max(0, netMy_MsgLog_ArrayOfText.length - 6)
    //     if (netMy_ScrollOffset_Int < netMy_MaxScrollDn) {
    //         netMy_ScrollOffset_Int += 1
    //         renderPage_NetMy()
    //     }
    // jwc-26-0828-1220: REPLACED - Down is CONTINUE now, not clear. \/
    // Per the user's mapping, relabelled jwc-26-0829-0130 to (^:Off v:On Menu:Clr). Clear moved to MENU.
    // ORIGINAL:
    // } else if (ctrlDownKind_Str == "netMy2") {
    //     netMy_MsgLog_ArrayOfText = []
    //     netMy_MsgTotalCount_Int_QuestGlobal = 0
    //     renderPage_NetMy()
    } else if (ctrlDownKind_Str == "netMy2") {
        // Explicitly resume rather than toggle, so pressing Down twice is harmless. The render is
        // needed here because the 1500ms timer was skipping while paused: this repaints the
        // backlog that accumulated and flips the subtitle back to "Live".
        netMy_ScrollUp_Int = Math.max(0, netMy_ScrollUp_Int - 1)   // jwc-26-0829-1320: newer/live
        renderPage_NetMy()
    }
    // jwc-26-0828-1220: REPLACED /\
    // jwc-26-0828-1130: REPLACED /\
    // jwc-26-0806-2040: REPLACED /\
    // jwc-26-0825-1930: REPLACED /\
})
// jwc-26-0523-1900: REPLACED /\
// To Insure Both at Synchronized States, Both Bot and Controller Must Start/Re-Start at 'setup_and_startup' State
// * Important News
// jwc-26-0811-0830: REPLACED - radio limit corrected 18 -> 19 (see LAN_MY_1 Rx: row fix in
// renderPage4_Network2 and 11h-README-KEYNOTES-Level_03-26-0808-0950.md, 26-0811-0830 entry, for
// the full trace). ORIGINAL: ** 'receivedstring': 18 char max \/
// ** 'receivedstring': 19 char max
// jwc-26-0811-0830: REPLACED /\
// ** 'name': 8 char max for this project
radio.onReceivedString(function (receivedString) {
    // jwc-26-0727-1840: NEW measure-only RX counter. Counted BEFORE any branch so it
    // includes GET_BACK: replies (jwc-26-0801-1300 renamed from "DAT:") as well as bot telemetry
    // -- this is total inbound air traffic,
    // which is what drives how often this fiber re-renders page 3 further down.
    rx_Count_Window_Int += 1
    rx_Total_Int += 1
    rx_LastMsg_Str = receivedString
    // jwc-26-0801-0830: NEW - append to the DEBUG_2 message log. Cheap (array push + occasional
    // removeAt(0) to enforce the cap) -- NOT a render call, so this stays safe under heavy
    // radio load for the same reason noted below about the removed Network auto-refresh.
    // jwc-26-0828-1130: REPLACED - parallel seq array and scroll compensation both retired. \/
    // Sequence numbers are now DERIVED in renderPage_NetMy from the running total, so there is no
    // second array to keep in lockstep -- which is exactly the coupling whose desync produced a
    // real crash at jwc-26-0827-2330. The offset compensation is gone with scrolling itself: a
    // fixed tail view is unaffected by evictions, because it always shows the last N entries no
    // matter how many were dropped from the front.
    // ORIGINAL:
    // // jwc-26-0801-1130: NEW - track the running total + this message's own sequence number,
    // // pushed/evicted in lockstep with the message text itself.
    // netMy_MsgTotalCount_Int_QuestGlobal += 1
    // netMy_MsgLog_ArrayOfText.push(receivedString)
    // netMy_MsgSeqNum_ArrayOfNum.push(netMy_MsgTotalCount_Int_QuestGlobal)
    // if (netMy_MsgLog_ArrayOfText.length > netMy_MsgLog_MAX_INT) {
    //     netMy_MsgLog_ArrayOfText.removeAt(0)
    //     netMy_MsgSeqNum_ArrayOfNum.removeAt(0)
    //     // jwc-26-0801-1330 (ARCHIVED): NEW - compensated using the (now-retired) FollowLatest flag.
    //     // jwc-26-0801-1440: REPLACED - same compensation, now keyed off the current
    //     // netMy_LastKnownMaxScroll_Int comparison instead of the retired boolean: a view is
    //     // "paused" whenever its offset is below the max as of the last render. removeAt(0)
    //     // shifts every remaining index down by one, which would otherwise silently drag a paused
    //     // view forward in time on every eviction even though the user never touched Down.
    //     // Compensate by shifting the frozen offset down in lockstep, so it keeps pointing at the
    //     // same absolute messages (by sequence number) rather than the same raw index. \/
    //     if (netMy_ScrollOffset_Int < netMy_LastKnownMaxScroll_Int && netMy_ScrollOffset_Int > 0) {
    //         netMy_ScrollOffset_Int -= 1
    //     }
    //     // jwc-26-0801-1440: REPLACED /\
    // }
    // jwc-26-0830-0420: NET_MY filter (per user) -- log only messages for the SELECTED bot
    // (configBotId, the id NET_MY's header shows) and SKIP its login "Me:" broadcasts, since
    // NET_ALL already owns registration. Keeps NET_MY a quiet per-bot detail view AND flood-proof:
    // a login storm from many bots no longer touches it. Total counts only what is logged, so the
    // on-screen sequence numbers still line up with the visible rows.
    // The header id is parsed inline here because network_Rx_Processing_Func (which sets the shared
    // header var) runs LATER in this handler, so that var would be the previous message's here.
    // ORIGINAL:
    // netMy_MsgTotalCount_Int_QuestGlobal += 1
    // netMy_MsgLog_ArrayOfText.push(receivedString)
    // if (netMy_MsgLog_ArrayOfText.length > netMy_MsgLog_MAX_INT) {
    //     netMy_MsgLog_ArrayOfText.removeAt(0)
    // }
    let netMy_Colon_Int = receivedString.indexOf(":")
    let netMy_HeadId_Str = netMy_Colon_Int > 0 ? receivedString.substr(0, netMy_Colon_Int) : ""
    if (configBotId != "" && netMy_HeadId_Str == configBotId && receivedString.indexOf("Me:") < 0) {
        netMy_MsgTotalCount_Int_QuestGlobal += 1
        netMy_MsgLog_ArrayOfText.push(receivedString)
        if (netMy_MsgLog_ArrayOfText.length > netMy_MsgLog_MAX_INT) {
            netMy_MsgLog_ArrayOfText.removeAt(0)
        }
    }
    // jwc-26-0828-1130: REPLACED /\
    // jwc-26-0519 (ARCHIVED): Parse DAT: responses from bot (config read-back)
    // jwc-26-0801-1300: REPLACED - message-type prefix "DAT:" -> "GET_BACK:" (matches the sender-
    // side rename in bot_controller's settingsOverride_SendData_All_Func/_One_Func; both sides of
    // this wire protocol must agree on the literal prefix). "DAT" was undefined/ambiguous; these
    // messages are always a reply to a GET, hence "GET_BACK:". \/
    // ORIGINAL: if (receivedString.length >= 4 && receivedString.substr(0, 4) == "DAT:") {
    //               datPayload = receivedString.substr(4, receivedString.length - 4)
    // jwc-26-0806-2040: REPLACED - prefix "GET_BACK:" -> "GET_OUT:" (universal abbreviation-only
    // wire protocol: replies now arrive abbreviated, e.g. "GET_OUT:wLMax=70", so the matching
    // loop below now scans configParam_FieldNames_Mini_ArrayOfText instead of the full-name
    // array). Re-render dispatch extended to cover all 3 split Calibrate pages (2/3/4), since a
    // reply could belong to any of them. ORIGINAL:
    // if (receivedString.length >= 9 && receivedString.substr(0, 9) == "GET_BACK:") {
    //     datPayload = receivedString.substr(9, receivedString.length - 9) \/
    // jwc-26-0825-0230: REPLACED - replies are now id-tagged "<botId>:R:<abbrev>=<value>" and are
    // accepted ONLY from the currently-selected bot.
    //
    // WHY: the old bare "GET_OUT:" prefix carried no bot-id at all, so ANY bot's reply was
    // accepted as the selected bot's.
    //
    // The everyday failure this fixes, with a class sharing one channel: entering any Mod page
    // auto-fires an Ask-ALL (see switchToPage), so students simply paging around trigger these
    // constantly. When two students overlap, both bots fire their 18-message reply bursts onto
    // the same channel while both controllers are listening, and each controller accepts
    // whichever replies arrive. Student A's calibration screen silently fills with student B's
    // bot values -- written unclamped via the parseFloat just below -- which A then writes onto
    // their OWN bot on the next Set.
    // This needs no unusual timing; two students calibrating at once is routine in a 30-student
    // room.
    //
    // Guard on configBotId != "" first: with no bot selected there is nothing legitimate to match,
    // and an empty id would make the prefix collapse to ":R:" and match any bot.
    // ORIGINAL:
    // if (receivedString.length >= 8 && receivedString.substr(0, 8) == "GET_OUT:") {
    //     datPayload = receivedString.substr(8, receivedString.length - 8) \/
    let replyPrefix_Str = configBotId + ":R:"
    if (configBotId != "" && receivedString.length >= replyPrefix_Str.length && receivedString.substr(0, replyPrefix_Str.length) == replyPrefix_Str) {
        datPayload = receivedString.substr(replyPrefix_Str.length, receivedString.length - replyPrefix_Str.length)
        // jwc-26-0825-0230: REPLACED /\
        // jwc-26-0801-1300: REPLACED /\
        eqIdx = datPayload.indexOf("=")
        // jwc-26-0523-1900: REPLACED /\
        if (eqIdx > 0) {
            datParamName = datPayload.substr(0, eqIdx)
            datParamVal = parseFloat(datPayload.substr(eqIdx + 1, datPayload.length - eqIdx - 1))
            // Find matching parameter and update value
            for (let pIdx = 0; pIdx <= configParam_FieldNames_Mini_ArrayOfText.length - 1; pIdx++) {
                if (configParam_FieldNames_Mini_ArrayOfText[pIdx] == datParamName) {
                    // jwc-26-1115-1000: REPLACED - also record the bot's value as the baseline (Sent), and don't overwrite a
                    // field the user has edited but not sent yet. ORIGINAL: configParam_Values_Now_ArrayOfNum[pIdx] = datParamVal \/
                    if (configParam_Values_Now_ArrayOfNum[pIdx] == configParam_Values_Sent_ArrayOfNum[pIdx]) {
                        configParam_Values_Now_ArrayOfNum[pIdx] = datParamVal
                    }
                    configParam_Values_Sent_ArrayOfNum[pIdx] = datParamVal
                    // jwc-26-1115-1000: REPLACED /\
                    break;
                }
            }
            // jwc-26-0807-2200: NEW - "sInc" is the LAST of the 14 messages
            // settingsOverride_SendData_All_Func sends in response to GET_IN:ALL, in a fixed
            // order (Ch, wLMax..wRMin, wLTMax..wRTMin, aLMin..aRMax, sInc). Flag the burst as
            // complete when it arrives, so settingsOverride_SendGetAll_AndWaitForReply_Fn (see
            // switchToPage) can stop waiting and switch the radio channel back as soon as the
            // real reply lands, instead of guessing a fixed pause duration. \/
            if (datParamName == "sInc") {
                getAllBurstComplete_Bool = true
            }
            // jwc-26-0807-2200: NEW /\
            // jwc-26-0523-1900: REPLACED Config refresh page check (was Screen 1, now Screen 2 after Control_2 insertion) \/
            // ORIGINAL: if (currentPage == 1) { renderPage_Mod1() }
            // jwc-26-0806-2040: REPLACED - Config split into 3 pages (2/3/4); a reply could belong
            // to any of them, so refresh whichever is visible. ORIGINAL: if (currentPage == 2) { renderPage_Mod1() } \/
            // jwc-26-0825-1930: REPLACED - dispatch by KIND instead of literal currentPage number.
            // This one genuinely means the LIVE current page (the reply just arrived synchronously,
            // no wait/yield happened first), so ctrl_CurrentKind_Fn() is correct here -- unlike the
            // deferred-refresh consumer above, which had to use the CAPTURED page's kind instead.
            // ORIGINAL: if (currentPage == 2) {...} else if (currentPage == 3) {...} else if
            // (currentPage == 4) {...}  \/
            // jwc-26-0826-1730: REPLACED - suppress this render while a GET_ALL burst is in flight.
            // WHY: a GET_IN:ALL reply is 14 SEPARATE radio messages, and this handler ran a FULL
            // page render on every single one -- ~14 x 200-223ms = ~2.8 SECONDS of render work per
            // Mod-page entry, essentially all of it wasted (each redraw shows one more parameter
            // than the last and is obsoleted milliseconds later by the next; nobody can read 14
            // partial redraws inside a ~300ms window). Two concrete harms, not merely slowness:
            //   1. FIBER STARVATION. These renders run on the RADIO fiber while the game fiber is
            //      parked in settingsOverride_SendGetAll_AndWaitForReply_Fn's pause(10) wait loop,
            //      so the 100ms game tick cannot fire for the whole burst. This is what drives the
            //      tick_Gap_Max_Ms_Int spikes shown as the "CPU" row on NET_MY_1; 1922ms was
            //      observed on hardware (26-0826) and recorded into the crash snapshot as crashLag.
            //   2. TWO-FIBER RENDER RACE. The 1000ms blink timer renders these SAME three pages
            //      from the GAME fiber. Two different fibers calling a render that opens with
            //      destroyAllSpritesOfKind(SpriteKind.Text) and then rebuilds ~20 shared
            //      module-level sprite globals is exactly the dangling-TextSprite-handle ->
            //      white-screen lockup already documented on controller.A.onEvent
            //      (jwc-26-0728-0130), which is why page switching was deferred to the game fiber
            //      in the first place. That fix never covered this render site.
            // NOTHING IS LOST by skipping: the value-parsing code above still stores every
            // parameter into configParam_Values_Now_ArrayOfNum as it arrives, and
            // getAllBurstComplete_Bool is still set when "sInc" (the burst's last message) lands,
            // so the wait loop still releases the instant the real burst completes. The deferred
            // consumer in game.onUpdateInterval then renders ONCE with all 14 values already in
            // place -- identical final pixels, one render instead of ~16.
            // PRECEDENT: this is the same fix jwc-26-0727-1840 already applied to
            // renderPage_NetAll (NET_ALL) in this very handler, for the same reason -- see that
            // note further down ("bought nothing except the overload"). The Mod-page case is worse,
            // because 14 messages arrive in one tight burst rather than spread over a second.
            // GATED rather than deleted outright, so a LONE reply -- e.g. the single confirmation
            // after a Menu SET on a Mod page -- still redraws IMMEDIATELY, exactly as today. A
            // blunt deletion would have pushed that redraw out to the 1000ms blink timer.
            // ORIGINAL (ungated):
            // let radioReplyKind_Str = ctrl_CurrentKind_Fn()
            // if (radioReplyKind_Str == "calibWhl") {
            //     renderPage_Mod1()
            // } else if (radioReplyKind_Str == "calibWhlTrbo") {
            //     renderPage_Mod2()
            // } else if (radioReplyKind_Str == "calibArm") {
            //     renderPage_Mod3()
            // } \/
            if (!getAllBurstInFlight_Bool) {
                let radioReplyKind_Str = ctrl_CurrentKind_Fn()
                if (radioReplyKind_Str == "calibWhl") {
                    renderPage_Mod1()
                } else if (radioReplyKind_Str == "calibWhlTrbo") {
                    renderPage_Mod2()
                } else if (radioReplyKind_Str == "calibArm") {
                    renderPage_Mod3()
                }
            }
            // jwc-26-0826-1730: REPLACED /\
            // jwc-26-0825-1930: REPLACED /\
            // jwc-26-0806-2040: REPLACED /\
        }
        return
    }
    // jwc-26-0806-2040: REPLACED /\
    network_Rx_Processing_Func(receivedString)
    // jwc-26-0518-1920: REPLACED - was: if (currentPage == 0 && isScrollPaused == 0)
    // jwc-26-0523-1900: REPLACED BotList refresh page check (was Screen 2, now Screen 3 after Control_2 insertion) \/
    // ORIGINAL: if (currentPage == 2) { renderPage_NetAll() }
    // jwc-26-0727-1840: REMOVED the Network auto-refresh from the radio RX handler. \/
    // ORIGINAL (verbatim):
    // // Auto-refresh Bot List if visible (page 3 = Network)
    // if (currentPage == 3) {
    //     renderPage_NetAll()
    // }
    // WHY (measured on-device via NETWORK_2, 26-0727): a single render costs 200-223ms,
    // and this line fired one render per received packet -- peak 12/sec. That is
    // 12 x 0.22s = 2.6 SECONDS of render work per 1.0s of wall clock: the work arrives
    // 2.67x faster than it can be served, so the event queue grows without bound and
    // never drains while bots are broadcasting. Measured "Gap" (worst stall of the 100ms
    // tick) hit 940ms as a direct result. A button press then lands behind that backlog.
    // The 500ms timer below already redraws this page twice a second, so this line bought
    // nothing except the overload. Cost of removing it: a row can be up to 500ms stale.
    // NOTE: "Ovl" measured 0 over 5+ minutes -- renders never actually overlapped, because
    // nothing in the render path yields. So this was never a data race; it was pure CPU
    // oversubscription. That is why no locking was added here.
    // jwc-26-0727-1840: REMOVED /\
    // jwc-26-0523-1900: REPLACED /\
    // jwc-26-0519: Auto-select first bot when only 1 detected and on Drive screen
    if (scoreboard_BotsAll_ArrayListOfText_2D.length == 1 && configBotId == "") {
        configBotId = scoreboard_BotsAll_ArrayListOfText_2D[0][0]
        autoChStr = scoreboard_BotsAll_ArrayListOfText_2D[0][1]
        if (autoChStr != "" && autoChStr != "-") {
            selectedBotGroupChannel = parseFloat(autoChStr)
        }
        health_WriteString_Fn("botId", configBotId)
health_WriteNumber_Fn("botCh", selectedBotGroupChannel)
if (currentPage == 0) {
            renderPage_Drive()
        }
    }
})
// jwc-26-0523-1900: REPLACED /\
// jwc-26-0523-1900: REPLACED Menu handler - now PREVIOUS-Screen under new A/B/Menu standard (was NEXT-Screen) \/
// ORIGINAL (verbatim):
// // jwc-26-0518-1920: NEW Menu Button: NEXT page (wrap-around) + select on Screen 0
// // jwc-26-0519: Menu Button: always NEXT screen (0→1→2→0)
// controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
// if (currentPage == 0) {
// // Drive (Screen 0) → Config (Screen 1)
// selectedParamIndex = 0
// radio.setGroup(selectedBotGroupChannel)
// radio.sendString("GET:ALL")
// radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
// switchToPage(1)
// } else if (currentPage == 1) {
// // Config (Screen 1) → Bot List (Screen 2)
// switchToPage(2)
// } else if (currentPage == 2) {
// // jwc-26-0521-1300: REPLACED Menu on Screen2 - was: select bot then go to Screen0 \/
// // Now: Menu just navigates to next screen (Screen0); bot selection via A button
// // jwc-26-0521-1300: REPLACED /\
// switchToPage(0)
// }
// })
// NEW behavior: A=Next, Menu=Prev. Wraps backward (0→3→2→1→0).
// Side-effect preserved: entering Config (page 2) still triggers GET:ALL readback.
// D-pad-idle guard added to prevent accidental page-change during drive or arm operation.
// jwc-26-0530-1000: REPLACED Menu handler - was: always Prev-Screen \/
// ORIGINAL (verbatim):
// controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
// if (controller.up.isPressed() || controller.down.isPressed() || controller.left.isPressed() || controller.right.isPressed()) {
// return
// }
// let prevPage_Int = (currentPage - 1 + TOTAL_PAGES) % TOTAL_PAGES
// if (prevPage_Int == 2) {
// selectedParamIndex = 0
// radio.setGroup(selectedBotGroupChannel)
// radio.sendString("GET:ALL")
// radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
// }
// switchToPage(prevPage_Int)
// })
// jwc-26-0523-1900: REPLACED /\
// jwc-26-0530-1000: REPLACED /\
// jwc-26-0806-2040: REPLACED - CALIBRATE split from 1 page (2) into 3 (2/3/4: Cal1-Whl,
// Cal2-Trbo, Cal3-Arm), each sending+confirming its own selected param the same way the old
// single page did; trailing pages renumbered +2 (Network/BotList 3->5, NETWORK_2 4->6, DEBUG_2
// 5->7). Also: "GET:" -> "GET_IN:" prefix rename, and the mod_AbbrMenu duplicate-literal array
// removed in favor of reading configParam_FieldNames_Mini_ArrayOfText directly (recommended
// de-duplication -- 3 independently-maintained copies of the same abbreviation list was a sync
// hazard). ORIGINAL (verbatim, this whole handler):
// controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
//     if (currentPage == 0) {
//         return
//     } else if (currentPage == 1) {
//         return
//     } else if (currentPage == 2) {
//         paramName = configParam_FieldNames_ArrayOfText[selectedParamIndex]
//         paramValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
//         sendConfigCommand("SET", paramName, paramValue)
//         radio.setGroup(selectedBotGroupChannel)
//         health_CountTx_Fn()
//         radio.sendString("" + (configBotId == "" ? ("GET:" + paramName) : (configBotId + ":G:" + configParam_AbbrevOf_Fn(paramName))))
//         radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
//         if (paramName == "groupChanl") {
//             selectedBotGroupChannel = paramValue
//             settings.writeNumber("botCh", selectedBotGroupChannel)
//         }
//         mod_AbbrMenu = ["Ch","mFwd","mBwd","mTrn","tFwd","tBwd","tTrn","sMin","sMax","sInc"]
//         mod_LastSentMsg = "Sent:" + mod_AbbrMenu[selectedParamIndex] + "=" + paramValue
//         renderPage_Mod1()
//     } else if (currentPage == 3) {
//         ...renderPage_NetAll()
//     } else if (currentPage == 4) {
//         ...renderPage4_Network2()
//     } else if (currentPage == 5) {
//         ...renderPage_NetMy()
//     }
// })
// jwc-26-0806-2040: REPLACED /\
// Menu = OK/Action (context-specific). Drive: turbo modifier handled in polling loop (no onEvent action needed).
// jwc-26-0825-1930: REPLACED - dispatch by KIND instead of literal currentPage number, same
// change and reasoning as the bot's dispatch chains. One new branch: Menu on Credit IS the Advance
// control -- jump straight to the first Advanced-tier page (Mod_1, flat index ctrl_StandardCount_Int)
// in this one press, mirroring the bot's Credit action exactly. This is a real navigation, unlike
// every OTHER page's Menu action (which stays put) -- so it goes through pendingPage_Int, the same
// deferred-switch mechanism Button.A/B use, rather than assigning currentPage directly from this
// fiber (the whole reason that deferral exists -- see the A-handler's comment -- applies here too).
// ORIGINAL (dispatch by literal currentPage number, full chain, bodies otherwise identical):
// if (currentPage == 0) { return }
// else if (currentPage == 1) { return }
// else if (currentPage == 2) { ... Cal1 send ...; renderPage_Mod1() }
// else if (currentPage == 3) { ... Cal2 send ...; renderPage_Mod2() }
// else if (currentPage == 4) { ... Cal3 send ...; renderPage_Mod3() }
// else if (currentPage == 5) { ... select bot ...; renderPage_NetAll() }
// else if (currentPage == 6) { ... reset stats ...; renderPage4_Network2() }
// else if (currentPage == 7) { ... clear log ...; renderPage_NetMy() }  \/
controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
    let ctrlCurrentKind_Str = ctrl_CurrentKind_Fn()
    if (ctrlCurrentKind_Str == "drive") {
        // Drive: turbo is handled via menu.isPressed() in polling loop; no action on press event
        return
    } else if (ctrlCurrentKind_Str == "armJog") {
        // Arms: no action
        return
    } else if (ctrlCurrentKind_Str == "credit") {
        // Advance: the only way into the Advanced tier, jumping straight to its first page.
        pendingPage_Int = ctrl_StandardCount_Int
        return
    } else if (ctrlCurrentKind_Str == "calibWhl") {
        // Cal1 (Whl): Send selected parameter to bot
        // jwc-26-1115-1000: REPLACED - Menu:OK now sends ALL modified (yellow) fields of this page, then they turn
        // green. The old send-only-the-selected-field code is kept below, disabled. ORIGINAL: \/
        mod_SendDirtyFields_Fn(0, 8)  // jwc-26-1115-2200: was (0, 6)
        if (false) {
        paramName = configParam_FieldNames_Full_ArrayOfText[selectedParamIndex]
        paramValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
        sendConfigCommand("SET", paramName, paramValue)
        radio.setGroup(selectedBotGroupChannel)
        // jwc 26-0713: GEN-2 "<botId>:G:<abbrev>" when a bot is selected; else gen-1 "GET_IN:<abbrev>"
        // jwc-26-0727-1840: NEW measure-only TX counter
        // jwc-26-0825-0230: REPLACED - query verb "G:" -> "A:" (Ask), and the un-addressed
        // "GET_IN:<abbrev>" fallback is now refused rather than broadcast: with no bot-id EVERY
        // bot on the channel would answer. The guard also skips the TX counter, so a refused
        // read-back is not counted as sent. ORIGINAL:
        // health_CountTx_Fn()
        // radio.sendString("" + (configBotId == "" ? ("GET_IN:" + configParam_AbbrevOf_Fn(paramName)) : (configBotId + ":G:" + configParam_AbbrevOf_Fn(paramName)))) \/
        if (configBotId != "") {
            health_CountTx_Fn()
            radio.sendString("" + configBotId + ":A:" + configParam_AbbrevOf_Fn(paramName))
        }
        // jwc-26-0825-0230: REPLACED /\
        radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
        if (paramName == "groupChanl") {
            selectedBotGroupChannel = paramValue
            health_WriteNumber_Fn("botCh", selectedBotGroupChannel)
        }
        mod_LastSentMsg = "Sent:" + configParam_FieldNames_Mini_ArrayOfText[selectedParamIndex] + "=" + paramValue
        }
        // jwc-26-1115-1000: REPLACED /\
        renderPage_Mod1()
    // jwc-26-0807-2300: NEW - Ch is now selectable here too (see calib_NextIndexWithCh_Fn), so
    // the same "sync selectedBotGroupChannel when groupChanl is the sent param" logic Mod_1 has
    // needs to be replicated here -- otherwise sending a channel change from Mod_2/Mod_3 would
    // update the bot's config but leave the controller still radio.setGroup()'d to the OLD
    // channel, desyncing them until Ch happened to be touched on Mod_1 too. \/
    } else if (ctrlCurrentKind_Str == "calibWhlTrbo") {
        // Cal2 (WhlTrbo): Send selected parameter to bot
        // jwc-26-1115-1000: REPLACED - Menu:OK now sends ALL modified (yellow) fields of this page, then they turn
        // green. The old send-only-the-selected-field code is kept below, disabled. ORIGINAL: \/
        mod_SendDirtyFields_Fn(9, 16)  // jwc-26-1115-2200: was (7, 12)
        if (false) {
        paramName = configParam_FieldNames_Full_ArrayOfText[selectedParamIndex]
        paramValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
        sendConfigCommand("SET", paramName, paramValue)
        radio.setGroup(selectedBotGroupChannel)
        // jwc-26-0825-0230: REPLACED - query verb "G:" -> "A:" (Ask), and the un-addressed
        // "GET_IN:<abbrev>" fallback is now refused rather than broadcast: with no bot-id EVERY
        // bot on the channel would answer. The guard also skips the TX counter, so a refused
        // read-back is not counted as sent. ORIGINAL:
        // health_CountTx_Fn()
        // radio.sendString("" + (configBotId == "" ? ("GET_IN:" + configParam_AbbrevOf_Fn(paramName)) : (configBotId + ":G:" + configParam_AbbrevOf_Fn(paramName)))) \/
        if (configBotId != "") {
            health_CountTx_Fn()
            radio.sendString("" + configBotId + ":A:" + configParam_AbbrevOf_Fn(paramName))
        }
        // jwc-26-0825-0230: REPLACED /\
        radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
        if (paramName == "groupChanl") {
            selectedBotGroupChannel = paramValue
            health_WriteNumber_Fn("botCh", selectedBotGroupChannel)
        }
        mod_LastSentMsg = "Sent:" + configParam_FieldNames_Mini_ArrayOfText[selectedParamIndex] + "=" + paramValue
        }
        // jwc-26-1115-1000: REPLACED /\
        renderPage_Mod2()
    } else if (ctrlCurrentKind_Str == "calibArm") {
        // Cal3 (Arm): Send selected parameter to bot
        // jwc-26-1115-1000: REPLACED - Menu:OK now sends ALL modified (yellow) fields of this page, then they turn
        // green. The old send-only-the-selected-field code is kept below, disabled. ORIGINAL: \/
        mod_SendDirtyFields_Fn(17, 21)  // jwc-26-1115-2200: was (13, 17)
        if (false) {
        paramName = configParam_FieldNames_Full_ArrayOfText[selectedParamIndex]
        paramValue = configParam_Values_Now_ArrayOfNum[selectedParamIndex]
        sendConfigCommand("SET", paramName, paramValue)
        radio.setGroup(selectedBotGroupChannel)
        // jwc-26-0825-0230: REPLACED - query verb "G:" -> "A:" (Ask), and the un-addressed
        // "GET_IN:<abbrev>" fallback is now refused rather than broadcast: with no bot-id EVERY
        // bot on the channel would answer. The guard also skips the TX counter, so a refused
        // read-back is not counted as sent. ORIGINAL:
        // health_CountTx_Fn()
        // radio.sendString("" + (configBotId == "" ? ("GET_IN:" + configParam_AbbrevOf_Fn(paramName)) : (configBotId + ":G:" + configParam_AbbrevOf_Fn(paramName)))) \/
        if (configBotId != "") {
            health_CountTx_Fn()
            radio.sendString("" + configBotId + ":A:" + configParam_AbbrevOf_Fn(paramName))
        }
        // jwc-26-0825-0230: REPLACED /\
        radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int)
        if (paramName == "groupChanl") {
            selectedBotGroupChannel = paramValue
            health_WriteNumber_Fn("botCh", selectedBotGroupChannel)
        }
        mod_LastSentMsg = "Sent:" + configParam_FieldNames_Mini_ArrayOfText[selectedParamIndex] + "=" + paramValue
        }
        // jwc-26-1115-1000: REPLACED /\
        renderPage_Mod3()
    // jwc-26-0807-2300: NEW /\
    } else if (ctrlCurrentKind_Str == "netAll") {
        // Network/BotList (was page 3): Select highlighted bot, persist to flash (moved from B handler)
        if (scoreboard_BotsAll_ArrayListOfText_2D.length > 0) {
            configBotId = scoreboard_BotsAll_ArrayListOfText_2D[page1_selectedBotIndex][0]
            chStrM = scoreboard_BotsAll_ArrayListOfText_2D[page1_selectedBotIndex][1]
            if (chStrM != "" && chStrM != "-") {
                selectedBotGroupChannel = parseFloat(chStrM)
            } else {
                selectedBotGroupChannel = 1
            }
            health_WriteString_Fn("botId", configBotId)
health_WriteNumber_Fn("botCh", selectedBotGroupChannel)
        }
        renderPage_NetAll()
    // jwc-26-0827-0650: REPLACED - MENU:Reset now works from ANY of the three Health screens, not
    // just the one page that used to carry these stats. The counters are global, so which screen
    // you happen to be on when you clear them is irrelevant -- and all three print "MENU:Reset" in
    // their nav row, so all three must honour it. ORIGINAL: } else if (ctrlCurrentKind_Str ==
    // "netMy1") {  \/
    } else if (ctrlCurrentKind_Str == "health1" || ctrlCurrentKind_Str == "health2" || ctrlCurrentKind_Str == "health3") {
        // jwc-26-0827-0650: REPLACED /\
        // Menu = reset stats. Clears peaks, totals and
        // the max-observed watermarks so a fresh measurement run can be started without
        // power-cycling. Uptime is reset too so the readings have a known window.
        // jwc-26-0826-1950: MOVED - the two settings.writeNumber calls now run FIRST, ahead of
        // every counter being zeroed, instead of after. \/
        // WHY: this handler was measuring its own cleanup. tick_Gap_Max_Ms_Int was zeroed and THEN
        // two flash writes plus a full render ran, so every stall those caused landed after the
        // zeroing and was immediately recorded as the "new" peak. Observed on hardware 26-0826:
        // pressing Menu here cleared the peak and it sprang back to ~1100ms within ~2 seconds with
        // no page switch and no user input -- and then held steady at that value indefinitely,
        // proving the device is genuinely QUIET at idle and that the ~1100ms was self-inflicted by
        // this very handler. That made the peak reading useless: it always reported the cost of
        // resetting rather than anything that happened during the measurement window afterwards.
        // Hoisting the writes above the zeroing makes the reading honest going forward -- the
        // window now starts genuinely clean -- and doubles as the discriminator we need right now:
        // whatever the peak settles at after this change is the cost of renderPage4_Network2()
        // ALONE, since the flash writes are no longer inside the measured window. A drop to
        // ~200ms would mean those two writes were costing ~900ms, which would put the EIGHT
        // flash writes done on every page switch (see the flight recorder in
        // game.onUpdateInterval) straight back at the top of the freeze suspect list. Staying at
        // ~1100ms would instead clear flash entirely and point at the render path.
        // Purely a reordering of constant writes -- no functional change: the same two keys get
        // the same two values, and nothing between them reads either key.
        // ORIGINAL ORDER: ...all counters zeroed... then writeNumber x2, then render.
        health_WriteNumber_Fn("crashCount", 0)
        health_WriteNumber_Fn("crashAt", -1)
        // jwc-26-0826-1950: MOVED /\
        rx_Rate_Peak_Int = 0
        rx_Total_Int = 0
        rx_RunStartMs = control.millis()   // jwc-26-0830-1940: restart the MsgRx whole-run average clock
        rx_Bad_Int = 0
        tx_Rate_Peak_Int = 0
        tx_Total_Int = 0
        render_Rate_Peak_Int = 0
        render_Ms_Max_Int = 0
        render_Overlap_Int = 0
        // jwc-26-0901-1940: tick_Gap_Max_Ms_Int reset removed along with the variable itself
        // (see the 100ms tick). ORIGINAL: tick_Gap_Max_Ms_Int = 0
        health_Uptime_Sec_Int = 0
        // jwc-26-0728-0700: NEW - also clear the flight-recorder death count, so a fresh
        // measurement run starts from a known "0 crashes" baseline.
        // jwc-26-0826-1950: the two settings.writeNumber calls that used to sit here were hoisted
        // above -- see that note. These two in-RAM assignments stay put; they cost nothing.
        crash_Count_Int = 0
        crash_LastDeathTransition_Int = -1
        // jwc-26-0827-0650: NEW - clear the flash watermarks too, so a fresh measurement run
        // starts clean on Health_3 the same way the render/tick watermarks do on Health_1.
        // Placed AFTER the two writes above deliberately: those writes are themselves flash
        // operations, and zeroing first would immediately re-record their cost -- the exact
        // self-measurement trap fixed at jwc-26-0826-1950 for tick_Gap_Max_Ms_Int.
        flash_Last_Ms_Int = 0
        flash_Max_Ms_Int = 0
        flash_Count_Total_Int = 0
        // jwc-26-0827-1320: NEW - clear the RunLoop low-water mark too, so MENU:Reset gives a
        // genuinely clean baseline for a stress run. runLoop_Samples_Seen_Int is reset alongside
        // it so the NEXT sample is discarded as well: this reset itself performs flash writes and
        // a full re-render, which would otherwise be caught as a spuriously low first reading --
        // the same self-measurement trap fixed for tick_Gap_Max_Ms_Int at jwc-26-0826-1950.
        runLoop_Fps_Min_Int = 0
        runLoop_Samples_Seen_Int = 0
        // jwc-26-0827-0650: NEW /\
        // jwc-26-0728-0700: NEW /\
        // jwc-26-0827-0650: REPLACED - redraw whichever Health screen the reset was pressed on,
        // rather than the one retired page. ORIGINAL: renderPage4_Network2()  \/
        if (ctrlCurrentKind_Str == "health1") {
            renderPage_Health1_Timing()
        } else if (ctrlCurrentKind_Str == "health2") {
            renderPage_Health2_Net()
        } else {
            renderPage_Health3_Memory()
        }
        // jwc-26-0827-0650: REPLACED /\
    // jwc-26-0828-1130: REPLACED the netMy2 MENU action: clear log -> PAUSE/RUN toggle. \/
    // This is the user's requested control. With scrolling gone, pause is what actually serves the
    // underlying need -- "hold the view still so I can read it" -- and it does so without any
    // offset state, arrows or history buffer. While paused the 1500ms timer skips the redraw, so
    // the last drawn frame simply stays on screen; messages keep accumulating underneath and
    // reappear, tail-first, the moment it resumes. Clear moved to Down (see that handler).
    // ORIGINAL:
    // } else if (ctrlCurrentKind_Str == "netMy2") {
    //     // DEBUG_2 (was page 5): Menu = clear the message log, same "reset" role Menu
    //     // plays on DEBUG_1.
    //     netMy_MsgLog_ArrayOfText = []
    //     // jwc-26-0801-1130: NEW - also clear the sequence array + total count, so numbering restarts from 1 after a clear
    //     netMy_MsgSeqNum_ArrayOfNum = []
    //     netMy_MsgTotalCount_Int_QuestGlobal = 0
    //     netMy_ScrollOffset_Int = 0
    //     // jwc-26-0801-1240 (ARCHIVED): NEW - reset the (now-retired) FollowLatest flag to true.
    //     // jwc-26-0801-1440: REPLACED - reset netMy_LastKnownMaxScroll_Int to 0 too, matching the
    //     // cleared log, so the offset(0) >= lastKnownMax(0) check in renderPage_NetMy reads true
    //     // and the fresh empty log starts in the normal "tracking the latest" state.
    //     netMy_LastKnownMaxScroll_Int = 0
    //     renderPage_NetMy()
    // jwc-26-0828-1220: REPLACED - MENU goes back to CLEAR; pause/continue moved to Up/Down. \/
    // Per the user's mapping. MENU:Clr restores the "reset" role MENU plays on every other page,
    // and the pause control splits into two explicit buttons instead of one toggle -- see the Up
    // and Down handlers, and the nav label in renderPage_NetMy.
    // ORIGINAL:
    // } else if (ctrlCurrentKind_Str == "netMy2") {
    //     netMy_Paused_Bool = !(netMy_Paused_Bool)
    //     // Render once here so the state flip is visible immediately: while paused the timer will
    //     // not redraw, so without this the label and subtitle would not update until resume.
    //     renderPage_NetMy()
    } else if (ctrlCurrentKind_Str == "netMy2") {
        // Clear the log and restart numbering from 1. The total count is zeroed alongside the
        // array so the derived sequence numbers in renderPage_NetMy stay consistent -- that
        // invariant is the whole reason the parallel seq array could be retired.
        netMy_MsgLog_ArrayOfText = []
        netMy_MsgTotalCount_Int_QuestGlobal = 0
        // jwc-26-0830-2020: Menu:Clr now also zeroes the MsgRx stat row on this page (per user) --
        // the log and the stat clear together, so a fresh no-loss run starts clean without going to
        // Health. rx_Total drives BBBB; rx_RunStartMs restarts the whole-run average (CCCC/DDD).
        netStat_ResetRx_Fn()
        // Clearing while paused would leave a stale frame on screen with no way to see the empty
        // log, so a clear also resumes. Matches the label: Clr is an action, not a mode.
        netMy_ScrollUp_Int = 0   // jwc-26-0829-1320: clear returns to live
        renderPage_NetMy()
    // jwc-26-0828-1220: REPLACED /\
    // jwc-26-0828-1130: REPLACED /\
    }
})
// jwc-26-0825-1930: REPLACED /\
function configParam_AbbrevOf_Fn (fullName: string) {
    for (let m = 0; m <= configParam_FieldNames_Full_ArrayOfText.length - 1; m++) {
        if (configParam_FieldNames_Full_ArrayOfText[m] == fullName) {
            return configParam_FieldNames_Mini_ArrayOfText[m]
        }
    }
    return fullName
}
// jwc-26-0807-2300: NEW - Ch (index 0) is now selectable on Mod_2/Mod_3 too, as an extra stop
// alongside each page's own contiguous CALIB*_IDX_MIN..MAX range (not itself part of that range,
// e.g. Mod_2's own params are 5-8), so a simple min/max wraparound can't express the cycle. These
// two helpers walk the sequence [0, rangeMin..rangeMax] in either direction; used by the Up/Down
// handlers for currentPage 3/4 (Mod_1/currentPage 2 already includes 0 naturally in its own
// contiguous 0-4 range and doesn't need these). \/
function calib_NextIndexWithCh_Fn (current: number, rangeMin: number, rangeMax: number) {
    if (current == 0) {
        return rangeMin
    } else if (current == rangeMax) {
        return 0
    } else {
        return current + 1
    }
}
function calib_PrevIndexWithCh_Fn (current: number, rangeMin: number, rangeMax: number) {
    if (current == 0) {
        return rangeMax
    } else if (current == rangeMin) {
        return 0
    } else {
        return current - 1
    }
}
// jwc-26-0807-2300: NEW /\
// jwc-26-0518-1920: REPLACED switchToPage - was: 4 pages (0=LiveMonitor, 1=DetailedView, 2=Settings, 3+=Config)
// jwc-26-0518-1920: ORIGINAL \/
// // Switch to specified page
// function switchToPage (pageNum: number) {
// currentPage = pageNum
// if (currentPage == 0) {
// renderPage1_LiveMonitor()
// } else if (currentPage == 1) {
// renderPage2_DetailedView()
// } else if (currentPage == 2) {
// renderPage3_Settings()
// } else if (currentPage >= 3) {
// // Dynamic config pages (Page 3+ = bot config pages)
// renderBotConfigPage()
// }
// }
// jwc-26-0518-1920: ORIGINAL /\
// jwc-26-0519: NEW switchToPage - 3 pages: 0=Drive, 1=Config, 2=BotList
// jwc-26-0523-1900: REPLACED - now 4 pages with Control_2 (arms) inserted at index 1; Config/Network shifted to 2/3 \/
// ORIGINAL:
// function switchToPage (pageNumArg: number) {
// currentPage = pageNumArg
// if (currentPage == 0) {
// // Drive (Screen 0)
// renderPage_Drive()
// } else if (currentPage == 1) {
// // Config (Screen 1): sync Ch param from actual channel on entry
// configParam_Values_Now_ArrayOfNum[0] = selectedBotGroupChannel
// mod_LastSentMsg = ""
// renderPage_Mod1()
// } else if (currentPage == 2) {
// // Bot List (Screen 2) - clear for fresh telemetry
// scoreboard_BotsAll_ArrayListOfText_2D = []
// page1_selectedBotIndex = 0
// scrollOffset = 0
// renderPage_NetAll()
// }
// }
// jwc-26-0825-1930: REPLACED - entry dispatch by KIND instead of literal currentPage number, plus
// one new branch for the Credit page. Kind is read AFTER currentPage is assigned (it depends on
// the new value), same ordering as every branch already had to respect. ORIGINAL (dispatch by
// literal number; see each branch below for its own body, otherwise unchanged): if (currentPage
// == 0) {...} else if (currentPage == 1) {...} else if (currentPage == 2) {...} else if
// (currentPage == 3) {...} else if (currentPage == 4) {...} else if (currentPage == 5) {...} else
// if (currentPage == 6) {...} else if (currentPage == 7) {...}  \/
function switchToPage (pageNumArg: number) {
    currentPage = pageNumArg
    let ctrlEntryKind_Str = ctrl_CurrentKind_Fn()
    if (ctrlEntryKind_Str == "drive") {
        // Control_1 (Drive)
        renderPage_Drive()
    } else if (ctrlEntryKind_Str == "armJog") {
        // Control_2 (Arms) - NEW
        renderPage_ArmJog()
    // jwc-26-0806-2040: REPLACED - Config split into 3 pages (2/3/4): the Ch-sync-on-entry
    // only matters once, on first entry to the Calibrate group (Cal1, which is the only page
    // showing the Ch param), so it stays on page 2 only; Cal2/Cal3 just render. Trailing pages
    // renumbered +2 (Network 3->5, NETWORK_2 4->6, DEBUG_2 5->7). ORIGINAL:
    // } else if (currentPage == 2) {
    //     configParam_Values_Now_ArrayOfNum[0] = selectedBotGroupChannel
    //     mod_LastSentMsg = ""
    //     renderPage_Mod1()
    // } else if (currentPage == 3) {
    //     ...renderPage_NetAll()
    // } else if (currentPage == 4) {
    //     ...renderPage4_Network2()
    // } else if (currentPage == 5) {
    //     ...renderPage_NetMy()
    // } \/
    // jwc-26-0806-2040: NEW - entering any of the 3 Calibrate pages now requests a fresh
    // GET_IN:ALL from the bot, same as the B-button's old "entering Calibrate" trigger used to
    // (that trigger only covered backward-entry via LANS_ALL->Cal3; forward-entry via
    // Control_2->Cal1, the more common path, had NO refresh at all -- confirmed on-device: a
    // value changed via Left/Right + Menu displayed correctly while still on the page, but
    // reverted to a stale cached value after navigating away and back, because nothing ever
    // re-synced configParam_Values_Now_ArrayOfNum from the bot on that path). The B-button's
    // own explicit GET:ALL send is removed as redundant (see controller.B.onEvent) now that
    // this covers every entry vector. \/
    // jwc-26-0807-2200: REPLACED - GET_IN:ALL's reply is a BURST of 14 separate radio.sendString
    // calls from the bot (settingsOverride_SendData_All_Func), not one message. This code was
    // switching the radio back to the NDM channel (255) IMMEDIATELY after sending the request --
    // radio.setGroup() is a hardware channel filter, so once switched back, replies arriving on
    // the bot's channel are no longer received at all, not just delayed. Confirmed on-device:
    // Cal1's params (Ch, wLMax, wRMax, wLMin, wRMin) are the FIRST 5 of the 14 sent, and Cal1
    // specifically showed stale values -- consistent with the controller switching away before
    // the bot even starts replying, so nothing in the burst lands. Fix: extracted to
    // settingsOverride_SendGetAll_AndWaitForReply_Fn, which stays tuned to the bot's channel
    // until the burst's last message is confirmed received (event-driven, not a guessed fixed
    // delay -- a timer can't adapt to real radio/processing conditions the way waiting for the
    // actual reply can). See that function's own comment for the full mechanism. ORIGINAL (all 3
    // branches identical apart from the render call):
    // radio.setGroup(selectedBotGroupChannel)
    // health_CountTx_Fn()
    // radio.sendString("" + (configBotId == "" ? "GET_IN:ALL" : (configBotId + ":G:ALL")))
    // radio.setGroup(network_GroupChannel_NetworkDeviceManager_Base0_Int) \/
    // jwc-26-0807-2300: REPLACED - Ch is now shown+selectable on Mod_2/Mod_3 too (see
    // calib_NextIndexWithCh_Fn), so the Ch-sync-on-entry that used to be Mod_1-only now runs on
    // all 3. ORIGINAL:
    // } else if (currentPage == 3) {
    //     settingsOverride_SendGetAll_AndWaitForReply_Fn()
    //     renderPage_Mod2()
    // } else if (currentPage == 4) {
    //     settingsOverride_SendGetAll_AndWaitForReply_Fn()
    //     renderPage_Mod3()
    // } \/
    // jwc-26-0808-1250: NEW - reset selectedParamIndex to 0 (Ch) on entry to every Mod page.
    // Previously the index only reset when backing into Mod_3 specifically (see the B-button
    // handler's prevPage_B_Int==4 check above); switching Mod_1<->Mod_2<->Mod_3 any other way
    // (A-forward, or B-backward landing on Mod_1/Mod_2) left selectedParamIndex wherever it was
    // on the PREVIOUS page. Since each page's own CALIB*_IDX range is disjoint (Mod_1=0-4,
    // Mod_2=5-8, Mod_3=9-13), a leftover index from another page's range matched no highlight-box
    // case on the new page -- the red selection rectangle simply vanished, and Up/Down had to be
    // pressed once before the index snapped back into range. 0 (Ch) is a valid, highlighted stop
    // on all 3 pages (see each page's mod_Ch highlight-box case, and calib_NextIndexWithCh_Fn's own
    // use of 0 as the shared entry stop), so resetting there on every entry is consistent with the
    // existing cycle design and always lands the highlight in a defined position. \/
    // jwc-26-0810-2350: REPLACED - the jwc-26-0810-2230 fix (render, wait, render again -- all
    // still inside this one switchToPage() call) made no visible difference on hardware: this
    // whole function runs as one synchronous unit within a single 50ms engine tick, and nothing
    // guarantees the engine's own per-frame pixel flush to the physical ST7735 runs BETWEEN two
    // render calls in the same tick -- only the FINAL state ever gets flushed. Real fix: render
    // once immediately here (fast, no wait -- restores switchToPage()'s "atomic, no yield points"
    // property for these 3 branches too), and defer the GET_ALL wait + re-render to a LATER tick
    // via pendingModRefresh_PageNum_Int (see its own declaration comment, and the new consumer
    // block in game.onUpdateInterval, for the full two-tick mechanism). ORIGINAL:
    // } else if (currentPage == 2) {
    //     configParam_Values_Now_ArrayOfNum[0] = selectedBotGroupChannel
    //     selectedParamIndex = 0
    //     mod_LastSentMsg = ""
    //     renderPage_Mod1()
    //     settingsOverride_SendGetAll_AndWaitForReply_Fn()
    //     renderPage_Mod1()
    // } else if (currentPage == 3) {
    //     configParam_Values_Now_ArrayOfNum[0] = selectedBotGroupChannel
    //     selectedParamIndex = 0
    //     renderPage_Mod2()
    //     settingsOverride_SendGetAll_AndWaitForReply_Fn()
    //     renderPage_Mod2()
    // } else if (currentPage == 4) {
    //     configParam_Values_Now_ArrayOfNum[0] = selectedBotGroupChannel
    //     selectedParamIndex = 0
    //     renderPage_Mod3()
    //     settingsOverride_SendGetAll_AndWaitForReply_Fn()
    //     renderPage_Mod3()
    // } \/
    // jwc-26-0811-0700: NEW - blank mod_LastGetAllMsg BEFORE the immediate render, on every Mod
    // page entry. Without this, the immediate render (which happens before the deferred wait even
    // starts) shows whatever lag value was last measured -- possibly from a DIFFERENT Mod page's
    // own prior visit, or this same page's previous visit -- which reads as misleading residue
    // rather than a fresh-for-this-visit measurement. Blanking first means the Lag: readout stays
    // empty until THIS visit's own wait genuinely completes. \/
    } else if (ctrlEntryKind_Str == "calibWhl") {
        // Cal1 (Whl): sync Ch param from actual channel on entry
        // jwc-26-1115-1000: NEW - discard unsent edits on page entry (revert to the bot's last-known values) \/
        mod_RevertUnsent_Fn()
        configParam_Values_Sent_ArrayOfNum[0] = selectedBotGroupChannel
        // jwc-26-1115-1000: NEW /\
        configParam_Values_Now_ArrayOfNum[0] = selectedBotGroupChannel
        selectedParamIndex = 0
        mod_LastSentMsg = ""
        mod_LastGetAllMsg = ""
        renderPage_Mod1()
        // jwc-26-0825-1930: REPLACED - store the CURRENT flat page number (whatever it is right
        // now) rather than a hardcoded literal, so the deferred consumer's identity check still
        // works no matter which flat number this kind currently occupies. ORIGINAL:
        // pendingModRefresh_PageNum_Int = 2  \/
        pendingModRefresh_PageNum_Int = currentPage
        // jwc-26-0825-1930: REPLACED /\
    } else if (ctrlEntryKind_Str == "calibWhlTrbo") {
        // Cal2 (WhlTrbo): sync Ch param from actual channel on entry
        // jwc-26-1115-1000: NEW - discard unsent edits on page entry (revert to the bot's last-known values) \/
        mod_RevertUnsent_Fn()
        configParam_Values_Sent_ArrayOfNum[0] = selectedBotGroupChannel
        // jwc-26-1115-1000: NEW /\
        configParam_Values_Now_ArrayOfNum[0] = selectedBotGroupChannel
        selectedParamIndex = 0
        mod_LastGetAllMsg = ""
        renderPage_Mod2()
        pendingModRefresh_PageNum_Int = currentPage
    } else if (ctrlEntryKind_Str == "calibArm") {
        // Cal3 (Arm): sync Ch param from actual channel on entry
        // jwc-26-1115-1000: NEW - discard unsent edits on page entry (revert to the bot's last-known values) \/
        mod_RevertUnsent_Fn()
        configParam_Values_Sent_ArrayOfNum[0] = selectedBotGroupChannel
        // jwc-26-1115-1000: NEW /\
        configParam_Values_Now_ArrayOfNum[0] = selectedBotGroupChannel
        selectedParamIndex = 0
        mod_LastGetAllMsg = ""
        renderPage_Mod3()
        pendingModRefresh_PageNum_Int = currentPage
    // jwc-26-0811-0700: NEW /\
    // jwc-26-0810-2350: REPLACED /\
    // jwc-26-0808-1250: NEW /\
    // jwc-26-0807-2300: REPLACED /\
    // jwc-26-0807-2200: REPLACED /\
    // jwc-26-0806-2040: NEW /\
    } else if (ctrlEntryKind_Str == "netAll") {
        // Network/Bot List (was page 3) - clear for fresh telemetry
        scoreboard_BotsAll_ArrayListOfText_2D = []
        page1_selectedBotIndex = 0
        scrollOffset = 0
        renderPage_NetAll()
    } else if (ctrlEntryKind_Str == "credit") {
        // jwc-26-0825-1930: NEW - the new Credit page. Nothing to reset on entry (matches the
        // read-only pages' pattern just below).
        renderPage_Credit()
    // jwc-26-0827-0650: REPLACED - NET_MY_1 split into Health_1/2/3. All three keep the old page's
    // read-only contract: nothing is reset on entry, so counters survive navigating away and back,
    // and MENU on Health_1 clears them explicitly. ORIGINAL:
    // } else if (ctrlEntryKind_Str == "netMy1") {
    //     // NETWORK_2 (was page 4, health). Read-only page; nothing to reset on
    //     // entry, and deliberately NOT clearing any counters here so the numbers survive
    //     // navigating away and back. Menu clears them explicitly.
    //     renderPage4_Network2() \/
    } else if (ctrlEntryKind_Str == "health1") {
        renderPage_Health1_Timing()
    } else if (ctrlEntryKind_Str == "health2") {
        renderPage_Health2_Net()
    } else if (ctrlEntryKind_Str == "health3") {
        renderPage_Health3_Memory()
    // jwc-26-0827-0650: REPLACED /\
    } else if (ctrlEntryKind_Str == "netMy2") {
        // DEBUG_2 (was page 5, message log). Read-only/scrollable; nothing to reset
        // on entry so the log survives navigating away and back, same as DEBUG_1.
    // jwc-26-0828-1130: REPLACED the dirty-key reset with a PAUSE reset. \/
    // The dirty check is gone with the rebuild (the Health pages have none and never freeze), so
    // there is no key to invalidate. What entry DOES need to reset is the pause state: arriving on
    // the page should always start live, never silently frozen from a previous visit.
    // ORIGINAL:
    // // jwc-26-0827-1530: NEW - invalidate the dirty-check key so entry ALWAYS draws. \/
    // // Every render on every page starts with sprites.destroyAllSpritesOfKind, so arriving
    // // here the previous page has already wiped this one's sprites -- even though the log DATA
    // // may be identical to when we left. Without this line the key would still match, the
    // // render would be skipped, and the screen would keep showing the page we just left.
    // // This is the one call site that needs it: the four scroll handlers move
    // // netMy_ScrollOffset_Int and Menu:Clr empties the log, so those all change the key on
    // // their own.
    // netMy_LastRenderKey_Str = ""
    // // jwc-26-0827-1530: NEW /\
    netMy_ScrollUp_Int = 0   // jwc-26-0829-1320: arrive on the page live
    // jwc-26-0828-1130: REPLACED /\
        renderPage_NetMy()
    }
    // jwc-26-0806-2040: REPLACED /\
}
// jwc-26-0825-1930: REPLACED /\
// jwc-26-0825-1930: NEW - the new Credit page, last member of the Standard tier. Follows the same
// title/subtitle/page-num/nav-row skeleton every other page uses (same sprite API, same
// centerX=3.5*(charCount+1) title-position formula, same A:Next/B:Prev nav-row anchors at x=25/141
// -- see e.g. renderPage_Drive just below for the identical pattern this borrows). Body is 5
// lines (plus one blank spacer row), roughly centered across the FULL 160px width (this area has
// no competing sprites, unlike the title row) using the same ~3.5px/char assumption the
// title-position formula already relies on elsewhere in this file. \/
let ctrlCreditTitle: TextSprite = null
let ctrlCreditPageNum: TextSprite = null
let ctrlCreditLine1: TextSprite = null
let ctrlCreditLine2: TextSprite = null
let ctrlCreditLine3: TextSprite = null
// jwc-26-0826-1110: NEW - final wording grew from 3 lines to 5 (2 text + blank + 3 text) after
// several rounds of artifact-demo iteration; two more line sprites needed.
let ctrlCreditLine4: TextSprite = null
let ctrlCreditLine5: TextSprite = null
// jwc-26-0826-1110: NEW /\
let ctrlCreditNav2: TextSprite = null
let ctrlCreditMenuAdvance: TextSprite = null
let ctrlCreditNav2B: TextSprite = null
function renderPage_Credit () {
    health_RenderEnter_Fn()
    scene.setBackgroundColor(15)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    // jwc-26-0826-1150: REPLACED (self-reverted jwc-26-0826-1200) - centered the title here on
    // the theory that the earlier "not centered, margin on right" complaint was about this title.
    // Wrong target: confirmed by the user that the complaint was about the BODY text, and the
    // title should stay left-justified like every other page's title. Reverting to the original
    // shared-formula position. ORIGINAL (pre-1150): ctrlCreditTitle.setPosition(25, 8)
    // (jwc-26-0826-1150's own centered version, now itself reverted): ctrlCreditTitle.setPosition(70, 8)  \/
    // "CREDIT" is 6 chars: centerX=3.5*(6+1)=24.5, rounded to 25 (same rounding precedent as
    // "A:Next", also 6 chars, also rounds 24.5->25).
    ctrlCreditTitle = textsprite.create("CREDIT", 0, 8)
    ctrlCreditTitle.setMaxFontHeight(5)
    ctrlCreditTitle.setPosition(25, 8)
    // jwc-26-0826-1200: REPLACED /\
    ctrlCreditPageNum = textsprite.create(ctrl_CounterText_Fn(), 0, 5)
    ctrlCreditPageNum.setMaxFontHeight(5)
    ctrlCreditPageNum.setPosition(151, 8)
    // jwc-26-0826-1110: REPLACED - final wording, settled after several rounds of artifact-demo
    // iteration: 5 lines (2 text + blank + 3 text) instead of the original 3. Each centerX uses
    // the same ~3.5px/char, centerX=(160-len*3.5)/2 formula this file's title positions already
    // rely on. ORIGINAL:
    // ctrlCreditLine1 = textsprite.create("QuestX AiBot", 0, 8) ... setPosition(59, 40)
    // ctrlCreditLine2 = textsprite.create("Stemnovation", 0, 8) ... setPosition(59, 52)
    // ctrlCreditLine3 = textsprite.create("features EnE Edu-Tech", 0, 1) ... setPosition(42, 76)  \/
    // jwc-26-0826-1240: REPLACED - root cause of the two earlier failed rounds (green-highlight,
    // then bright-blue-highlight), found by reading the real microsoft/arcade-text v1.3.0 source
    // (text.ts) this project depends on: textsprite.create's real signature is
    // create(text, bg=0, fg=1) -- BACKGROUND first, FOREGROUND (text color) second. The earlier
    // attempts passed the desired color as the SECOND argument, which is bg, not fg -- e.g.
    // textsprite.create(text, 7, 1) set a solid GREEN BACKGROUND FILL with WHITE text drawn on
    // top of it, which is exactly the "highlighted block" seen in the hardware photo. This was
    // never a font/highlighting quirk; it was two swapped constructor arguments. Every other
    // clean-rendering call in this file (this page's own title/counter included) already uses
    // bg=0 with the desired color in the THIRD slot -- fg -- which is what these five calls now
    // do too. ORIGINAL (the reverted, colorless jwc-26-0826-1220 state): fg was 8 for line1, 1
    // for lines 2-5 (i.e. bg=0 correctly, but no color chosen yet). (1150's swapped-argument
    // attempt: bg=7 for all five. 1200's swapped-argument attempt: bg=9 for line1/2.)  \/
    // jwc-26-0826-1240: REPLACED - my own "(160-len*3.5)/2" centering formula was never verified
    // against anything real and left the block sitting too far left on hardware (no left margin,
    // margin on right). Replaced with x=86, the exact position Mod_1/2/3's mod_Nav1 already uses
    // for its own solo hint row ("U/D:Sel L/R:Mod Menu:OK", 23 chars) -- confirmed by the user to
    // look well-centered on real hardware. Used as ONE fixed constant for all five lines here
    // (not recomputed per length) because that's what this codebase already does for comparable
    // solo/shared hint text of varying length elsewhere (the "MENU:Reset"/"MENU:Clr" middle-hint
    // labels on other pages all share a single x too, rather than each getting its own formula).
    // ORIGINAL (the never-verified per-line formula): 59 / 45 / 50 / 43 / 56  \/
    // jwc-26-1116-0920: REPLACED - Credit wording now matches the bot's Credit screen (same 6-row shape: 2 text + 1 blank + 3 text, the
    // blank being y=52 where no sprite exists). Positions/colors unchanged; only the text strings changed.
    // ORIGINAL: ctrlCreditLine1 = textsprite.create("QuestX AiBot", 0, 9)
    ctrlCreditLine1 = textsprite.create("EnE Robo-B050 System", 0, 9)
    ctrlCreditLine1.setMaxFontHeight(5)
    ctrlCreditLine1.setPosition(86, 30)
    // jwc-26-1116-0920: REPLACED - see above.
    // ORIGINAL: ctrlCreditLine2 = textsprite.create("Educational Platform", 0, 9)
    ctrlCreditLine2 = textsprite.create("(Encourage-n-Empower)", 0, 9)
    ctrlCreditLine2.setMaxFontHeight(5)
    ctrlCreditLine2.setPosition(86, 41)
    // jwc-26-0826-1310: "co-developed with" -> "Co-Developed with" (per user's explicit choice)
    // //jwc o ctrlCreditLine3 = textsprite.create("co-developed with", 0, 7)
    // jwc-26-1116-0920: REPLACED - see above.
    // ORIGINAL: ctrlCreditLine3 = textsprite.create("Co-Developed with", 0, 7)
    ctrlCreditLine3 = textsprite.create("with ETA", 0, 7)
    ctrlCreditLine3.setMaxFontHeight(5)
    ctrlCreditLine3.setPosition(86, 63)
    // jwc-26-1116-0920: REPLACED - see above.
    // ORIGINAL: ctrlCreditLine4 = textsprite.create("Encourage and Empower", 0, 7)
    ctrlCreditLine4 = textsprite.create("(Electronic Tech Assist)", 0, 7)
    ctrlCreditLine4.setMaxFontHeight(5)
    ctrlCreditLine4.setPosition(86, 74)
    // jwc-26-0826-1310: fg 7 (green) -> 1 (white)
    // //jwc o ctrlCreditLine5 = textsprite.create("Copyright 2026", 0, 7)
    // jwc-26-0827-1720: REPLACED - the GitHub release tag now rides on the copyright line. \/
    // WHY HERE rather than its own row: the Credit screen's blank rows are deliberate framing
    // (see the 5-line block above), and the version belongs with the copyright as a footer anyway.
    // Reads from _system_Github_VER_STRING, so there is ONE place to update per release.
    // Width: "Copyright 2026  v0.9.0" = 22 chars at ~3.5px = 77px, centred on the same x=86 anchor
    // as the rest of the block -> spans 47.5..124.5, comfortably inside 160.
    // ORIGINAL: textsprite.create("Copyright 2026", 0, 1)
    ctrlCreditLine5 = textsprite.create("Copyright 2026  " + _system_Github_VER_STRING, 0, 1)
    // jwc-26-0827-1720: REPLACED /\
    ctrlCreditLine5.setMaxFontHeight(5)
    ctrlCreditLine5.setPosition(86, 85)
    // jwc-26-0826-1240: REPLACED /\
    // jwc-26-0826-1220: REPLACED /\
    // jwc-26-0826-1110: REPLACED /\
    // jwc-26-0826-1150: REPLACED, now REVERTED (jwc-26-0826-1220) - moved A:Nxt/Menu:Advance/B:Prv
    // inward from the shared x=25/80/141 anchors on the theory that "Menu:Advance" (12 chars) was
    // too long for the standard layout. That theory was wrong: the standard x=25/80/141 pattern
    // already carries a 10-char middle label ("MENU:Reset") fine elsewhere in this file, and the
    // "inward justify" pixel math here (never verified against real glyph widths) produced a
    // worse result on real hardware -- confirmed by photo: all three labels overlapping into one
    // unreadable line. Reverting to the exact same x=25/80/141 anchors every other page uses,
    // rather than re-deriving new pixel math a second time. ORIGINAL (pre-1150, i.e. this revert):
    // ctrlCreditNav2.setPosition(25, 113) / ctrlCreditMenuAdvance.setPosition(80, 113) /
    // ctrlCreditNav2B.setPosition(141, 113). (1150's now-reverted inward-justified version:
    // 38 / 59 / 105.)  \/
    ctrlCreditNav2 = textsprite.create("A:Next", 0, 13)
    ctrlCreditNav2.setMaxFontHeight(5)
    ctrlCreditNav2.setPosition(25, 113)
    // jwc-26-0901-1420: tried "Menu:Advanced", reverted back to "Menu:Advance" per user.
    // jwc-26-0901-1430: "Menu:Advance" -> "Menu : Advance" -- space added on both sides of the
    // colon for clarity, per user.
    // ORIGINAL: ctrlCreditMenuAdvance = textsprite.create("Menu:Advance", 0, 13)
    ctrlCreditMenuAdvance = textsprite.create("Menu : Advance", 0, 13)
    ctrlCreditMenuAdvance.setMaxFontHeight(5)
    // jwc-26-1116-0950: REPLACED - "Menu : Advance" (14 chars) clobbered the neighbouring A:Next / B:Prev labels on the shared y=113
    // nav row, so it moves UP ONE text row (rows here are 11px apart: 113 -> 102), still horizontally centred at x=80 (screen centre).
    // ORIGINAL: ctrlCreditMenuAdvance.setPosition(80, 113)
    ctrlCreditMenuAdvance.setPosition(80, 102)
    ctrlCreditNav2B = textsprite.create("B:Prev", 0, 13)
    ctrlCreditNav2B.setMaxFontHeight(5)
    ctrlCreditNav2B.setPosition(141, 113)
    // jwc-26-0826-1220: REPLACED /\
    health_RenderExit_Fn()
}
// jwc-26-0825-1930: NEW /\
// jwc-26-0523-1900: REPLACED /\
// Navigation instructions
// Display bot rows with selection cursor
// jwc-26-0518-1920: REPLACED renderPage1_LiveMonitor - renamed to renderPage_NetAll, simplified nav
// jwc-26-0518-1920: ORIGINAL \/
// function renderPage1_LiveMonitor () {
// // Clear screen
// // Dark background
// scene.setBackgroundColor(15)
// sprites.destroyAllSpritesOfKind(SpriteKind.Text)
// // Title bar
// title = textsprite.create("NETWORK DEVICE MANAGER", 0, 1)
// // // jwc 26-0120-1540 title.setMaxFontHeight(6)  // Original=8px (default), Reduced to 6px
// // jwc: Original=8px (default), Reduced to 5px to fit screen
// title.setMaxFontHeight(5)
// title.setPosition(80, 8)
// pageNum = textsprite.create("[1/3]", 0, 5)
// // // jwc 26-0120-1540 pageNum.setMaxFontHeight(6)  // Original=8px (default), Reduced to 6px
// // jwc: Original=8px (default), Reduced to 5px
// pageNum.setMaxFontHeight(5)
// pageNum.setPosition(145, 8)
// // Column headers (abbreviated to fit) - W2L/W2R moved to Page 2
// yPos = 20
// // jwc 26-0123-1200: Add up arrow if there's content above visible area
// if (scrollOffset > 0) {
// // Green arrow
// upArrow = textsprite.create("^", 0, 7)
// upArrow.setMaxFontHeight(8)
// // Center position
// upArrow.setPosition(80, yPos)
// }
// // // jwc 26-0120-1540 o headerText = "Id    Ch  WL  WR  W2L W2R AL  AR  Age"
// headerText = "Id    Ch  WL  WR  AL  AR  Age"
// // Green
// header = textsprite.create(headerText, 0, 7)
// // // jwc 26-0120-1540 o header.setMaxFontHeight(6)  // Attempt 6px
// // // jwc 26-0120-1540 o header.setMaxFontHeight(5)  // Attempt 5px
// // // jwc 26-0120-1540 o header.setFont(image.font5)  // setFont() not supported
// // jwc: Arcade minimum font size is 8px (values <8 ignored)
// header.setMaxFontHeight(8)
// // // jwc 26-0120-1620 o header.setPosition(80, yPos)
// // // jwc 26-0120-1640 o header.setPosition(2, yPos)  // 2px left margin
// // // jwc: 82px from left (80+2), 85
// header.setPosition(90, yPos)
// // Sort bots by most recent update (highest cycle_LastUpdate_Int first)
// sortBotsByUpdateRecency()
// // Calculate visible range based on scroll offset
// yPos = 32
// let visibleBots = scoreboard_BotsAll_ArrayListOfText_2D.slice(
// scrollOffset,
// scrollOffset + MAX_CONSOLE_LINES
// )
// for (let bot of visibleBots) {
// // Calculate age
// age = cycle_Current_Int - parseFloat(bot[2])
// // Format with fixed-width columns for alignment - W2L/W2R removed (moved to Page 2)
// // // jwc 26-0120-1540 o Column widths: Id(5) Ch(3) WL(3) WR(3) W2L(3) W2R(3) AL(3) AR(3) Age(3)
// // Column widths: Id(5) Ch(3) WL(3) WR(3) AL(3) AR(3) Age(3)
// botLine = "" + padField(bot[0], 5) + " " + padField(bot[1], 3) + " " + padField(bot[2], 3) + " " + padField(bot[3], 3) + " " + padField(bot[6], 3) + " " + padField(bot[7], 3) + " " + padField("" + age, 3)
// // Add selection cursor if this bot is selected
// actualBotIndex = scrollOffset + botIndex
// if (page1_selectedBotIndex >= 0 && actualBotIndex == page1_selectedBotIndex) {
// botLine = ">" + botLine
// } else {
// botLine = " " + botLine
// }
// // Color based on age
// // Yellow (default - active)
// color = 5
// if (age > 10) {
// // Gray (stale)
// color = 1
// }
// // Highlight selected bot with cyan
// if (page1_selectedBotIndex >= 0 && actualBotIndex == page1_selectedBotIndex) {
// // Cyan for selected
// color = 8
// }
// botText = textsprite.create(botLine, 0, color)
// // // jwc 26-0120-1540 o botText.setMaxFontHeight(6)  // Attempt 6px
// // // jwc 26-0120-1540 o botText.setMaxFontHeight(5)  // Attempt 5px
// // // jwc 26-0120-1540 o botText.setFont(image.font5)  // setFont() not supported
// // jwc: Arcade minimum font size is 8px (values <8 ignored)
// botText.setMaxFontHeight(8)
// // // jwc 26-0120-1620 o botText.setPosition(80, yPos)
// // // jwc 26-0120-1640 o botText.setPosition(2, yPos)  // 2px left margin
// // // jwc: 82px from left (80+2), 85
// botText.setPosition(90, yPos)
// yPos += LINE_HEIGHT
// botIndex += 1
// }
// // jwc 26-0123-1200: Add down arrow if there's content below visible area
// maxScrollOffset = Math.max(0, scoreboard_BotsAll_ArrayListOfText_2D.length - MAX_CONSOLE_LINES)
// if (scrollOffset < maxScrollOffset) {
// // Green arrow
// downArrow = textsprite.create("v", 0, 7)
// downArrow.setMaxFontHeight(8)
// // Below last bot line
// downArrow.setPosition(80, yPos)
// }
// // Update navigation text based on mode
// if (page1_selectedBotIndex >= 0) {
// navText = "Up/Dn:Select A:Config B:Exit"
// } else if (isScrollPaused == 1) {
// navText = "Up/Dn:Scroll Left:Select Right:Resume"
// } else {
// navText = "Up/Dn:Pause Left:Select A:Next"
// }
// nav = textsprite.create(navText, 0, 7)
// nav.setMaxFontHeight(5)
// nav.setPosition(80, 112)
// }
// jwc-26-0518-1920: ORIGINAL /\
// jwc-26-0518-1920: NEW renderPage_NetAll (was renderPage1_LiveMonitor) - always-on highlight, Menu=select
// jwc-26-0530-1000: REPLACED /\
function renderPage_NetAll () {
    // jwc-26-0828-1420: NEW - refuse to start if another render is already in flight. \/
    // Same guard renderPage_NetMy has carried since jwc-26-0828-0500, and NET_ALL needs it more:
    // it has FIVE callers (Up, Down, Menu, switchToPage, the 1500ms timer), and once the bot list
    // exceeds MAX_CONSOLE_LINES the Up/Down scroll handlers start firing renders on top of the
    // timer's. Two concurrent renders are always wrong here -- each begins by destroying every
    // text sprite the other is still positioning.
    // Skipping is safe: NET_ALL is on the 1500ms refresh timer, so a dropped render repaints
    // within 1.5s, and the scroll offset a button handler already changed is untouched -- only the
    // repaint is deferred, never the state change.
    // Placed BEFORE health_RenderEnter_Fn so a skip never sets render_Busy_Bool and cannot strand it.
    if (render_Busy_Bool) {
        render_Skipped_Int += 1
        return
    }
    // jwc-26-0828-1420: NEW /\
    // jwc-26-0727-1840: NEW measure-only instrumentation (does not alter behavior)
    health_RenderEnter_Fn()
    // Clear screen
    // Dark background
    scene.setBackgroundColor(15)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    netAll_BotIndex = 0
    // Title bar
    // jwc-26-0521-1200 (ARCHIVED): REPLACED title color 7→8(blue); [3/3]→3/3 no brackets; x:145→151 \/
    // title = textsprite.create("NETWORK", 0, 7)
    // pageNum = textsprite.create("[3/3]", 0, 5) ... setPosition(145, 8)
    // jwc-26-0521-1200: REPLACED /\
    // jwc-26-0727-1840 (ARCHIVED): title stays "NETWORK" (the _1/_2 suffixes were dropped; the
    // health page is now called DEBUG, so no disambiguation is needed). x back to 28 for 7 chars.
    // jwc-26-0801-2040: RENAMED "NETWORK" -> "LANS_ALL" (8 chars); centerX=3.5*(8+1)=31.5,
    // rounded to x=32 (same as LAN_MY_1/LAN_MY_2 -- all three screens now share this title x).
    // jwc-26-0825-1930: RENAMED "LANS_ALL" -> "NET_ALL" (front-end display name only -- internal
    // function/variable names unchanged, matching precedent: this codebase already tolerates
    // LAN_MY_1/LAN_MY_2's own render functions still being named renderPage4_Network2/
    // renderPage_NetMy years after their on-screen titles moved on). 7 chars now:
    // centerX=3.5*(7+1)=28.
    netAll_Title = textsprite.create("NET_ALL", 0, 8)
    netAll_Title.setMaxFontHeight(5)
    netAll_Title.setPosition(28, 8)
    // jwc-26-0825-1930: RENAMED /\
    // jwc-26-0523-1900 (ARCHIVED): REPLACED Network page indicator "3/3" -> "4/4" (Network shifted from page idx 2 to idx 3, with TOTAL_PAGES now 4) \/
    // ORIGINAL: pageNum = textsprite.create("3/3", 0, 5)
    // jwc-26-0727-1840: REPLACED "4/4" -> "4/5" (NETWORK_2 added at page idx 4)
    // jwc-26-0801-0830: REPLACED "4/5" -> "4/6" (DEBUG_2 added at page idx 5)
    // jwc-26-0806-2040: REPLACED "4/6" -> "6/8" (CALIBRATE split from 1 page into 3, so this
    // page's index shifts 3->5)
    // jwc-26-0825-1930: REPLACED - counter now from ctrl_CounterText_Fn(), same fix as DRIVE.
    // ORIGINAL: netAll_PageNum = textsprite.create("6/8", 0, 5)  \/
    netAll_PageNum = textsprite.create(ctrl_CounterText_Fn(), 0, 5)
    // jwc-26-0825-1930: REPLACED /\
    // jwc-26-0523-1900: REPLACED /\
    netAll_PageNum.setMaxFontHeight(5)
    netAll_PageNum.setPosition(151, 8)
    // jwc-26-0521-1300: NEW - show current bot-id and ch# in white (like CTRL/PROG screens) \/
    netAll_Sub = textsprite.create("" + configBotId + "  Ch:" + selectedBotGroupChannel, 0, 1)
    netAll_Sub.setMaxFontHeight(5)
    // jwc-26-0727-1840: netSub x 94 -> 93 to match the 7-char "NETWORK" title spacing (both ARCHIVED figures)
    netAll_Sub.setPosition(93, 8)
    // jwc-26-0521-1300: NEW /\
    // Column headers (abbreviated to fit) - W2L/W2R moved to Page 2
    netAll_YPos = 20
    // jwc 26-0123-1200: Add up arrow if there's content above visible area
    // jwc-26-0801-0830: REPLACED x 80 -> 2 (left margin) -- was landing almost exactly on top of
    // the header text (header sits at x=81, same y=20), so with 20-30 bots (where scrolled
    // is the normal state) the arrow and header overlapped constantly instead of rarely. \/
    // ORIGINAL: upArrow.setPosition(80, yPos)
    if (scrollOffset > 0) {
        // Green arrow
        netAll_UpArrow = textsprite.create("^", 0, 7)
        netAll_UpArrow.setMaxFontHeight(8)
        // Left margin, clear of the header text
        netAll_UpArrow.setPosition(2, netAll_YPos)
    }
    // jwc-26-0801-0830: REPLACED /\
    // // jwc 26-0120-1540 o headerText = "Id    Ch  WL  WR  W2L W2R AL  AR  Age"
    // jwc 26-0713: dropped AR column, widened WL/WR from 3->4, kept AL, and re-centered
    // (x 90->81) so the Age column fits on-screen (it was clipped off the right edge; line
    // was 29 chars ~174px > 160px screen). Now Id(5) Ch(3) WL(4) WR(4) AL(3) Age(3) = 27
    // chars ~162px; center 81 keeps Id fully visible, the ~2px overflow is Age's trailing blank. \/
    // ORIGINAL: headerText = "Id    Ch  WL  WR  AL  AR  Age"
    // jwc-26-0825-1130: REPLACED - column header "Age" -> "Ago", and the value beneath it is now
    // in SECONDS rather than raw cycles (see the netAll_Age computation below).
    // "Ago" reads correctly in every lifecycle state -- live "Ago 2", stale "Ago 12", gone
    // "Ago 45" all mean "last heard from that many seconds ago". Deliberately not "Off"
    // (offline): a healthy bot heartbeats every 3s, so live rows always show 1-3 and would read
    // as "offline" while the bot is demonstrably fine.
    // Same 3 chars as "Age", so the 27-char row width is unchanged.
    // ORIGINAL: netAll_HeaderText = "Id    Ch  WL   WR   AL  Age" \/
    netAll_HeaderText = "Id    Ch  Ago"
    // jwc-26-0825-1130: REPLACED /\
    // jwc-26-0825-1130: REPLACED (header only) - the "Ago" LABEL pulled 1 char left, by dropping
    // one of the 2 spaces that sat between "AL" and "Ago". Its glyphs were the rightmost thing on
    // the screen and were clipping; the DATA columns are untouched (their last cell is often
    // trailing pad-spaces, which render as nothing, so the numbers themselves were never cut).
    // Only 1 of the 2 spaces can go: removing both would butt the label against "AL" as "ALAgo".
    // ORIGINAL: netAll_HeaderText = "Id    Ch  WL   WR   AL  Ago" \/
    // jwc 26-0713: REPLACED /\
    // Green
    netAll_Header = textsprite.create(netAll_HeaderText, 0, 7)
    // // jwc 26-0120-1540 o header.setMaxFontHeight(6)  // Attempt 6px
    // // jwc 26-0120-1540 o header.setMaxFontHeight(5)  // Attempt 5px
    // // jwc 26-0120-1540 o header.setFont(image.font5)  // setFont() not supported
    // jwc: Arcade minimum font size is 8px (values <8 ignored)
    netAll_Header.setMaxFontHeight(8)
    // // jwc 26-0120-1620 o header.setPosition(80, yPos)
    // // jwc 26-0120-1640 o header.setPosition(2, yPos)  // 2px left margin
    // // jwc: 82px from left (80+2), 85
    // jwc 26-0713: re-centered 90->81 (was pushed right for the wider 29-char line; now 27 chars)
    netAll_Header.setPosition(81, netAll_YPos)
    // jwc 26-0713: REPLACED recency-sort with alphabetical for a STABLE list order \/
    // ORIGINAL:
    // // Sort bots by most recent update (highest cycle_LastUpdate_Int first)
    // sortBotsByUpdateRecency()
    // jwc-26-0830-2130: sort MOVED OUT of the render -- the list is now kept sorted at add-time (see
    // the sortBotsByName() call right after the scoreboard .push). The list is always already sorted
    // when we get here, so re-sorting every repaint was pure wasted O(N^2) load. DO NOT re-add it here.
    // ORIGINAL: sortBotsByName()
    // jwc 26-0713: REPLACED /\
    // Calculate visible range based on scroll offset
    netAll_YPos = 32
    // jwc 26-0713: REPLACED plain index-clamp with IDENTITY resolution so the highlight
    // stays on the SAME micro:bit (selectedBotId) as the list changes (index alone drifts
    // when bots are added/removed above the cursor). \/
    // ORIGINAL:
    // // jwc-26-0518-1920: Ensure selectedBotIndex is valid
    // if (page1_selectedBotIndex >= scoreboard_BotsAll_ArrayListOfText_2D.length) {
    // page1_selectedBotIndex = Math.max(0, scoreboard_BotsAll_ArrayListOfText_2D.length - 1)
    // }
    netAll_BotCountNow = scoreboard_BotsAll_ArrayListOfText_2D.length
    if (netAll_BotCountNow == 0) {
        page1_selectedBotIndex = 0
        selectedBotId = ""
    } else {
        // Re-find the selected bot by ID in the (freshly sorted) list
        netAll_FoundIdx = -1
        for (let fi = 0; fi <= netAll_BotCountNow - 1; fi++) {
            if (scoreboard_BotsAll_ArrayListOfText_2D[fi][0] == selectedBotId) {
                netAll_FoundIdx = fi
                break;
            }
        }
        if (netAll_FoundIdx >= 0) {
            // Still present -> cursor stays on the SAME micro:bit
            page1_selectedBotIndex = netAll_FoundIdx
        } else {
            // Selected bot is gone (deleted) or not yet set: take the next available at the
            // same slot; if it had been the last row, wrap to the top.
            if (page1_selectedBotIndex >= netAll_BotCountNow) {
                page1_selectedBotIndex = 0
            }
            selectedBotId = scoreboard_BotsAll_ArrayListOfText_2D[page1_selectedBotIndex][0]
        }
    }
    // Keep the selected row inside the visible scroll window after re-resolution
    if (netAll_BotCountNow > 0) {
        if (page1_selectedBotIndex < scrollOffset) {
            scrollOffset = page1_selectedBotIndex
        } else if (page1_selectedBotIndex >= scrollOffset + MAX_CONSOLE_LINES) {
            scrollOffset = page1_selectedBotIndex - MAX_CONSOLE_LINES + 1
        }
    }
    let visibleBots = scoreboard_BotsAll_ArrayListOfText_2D.slice(
        scrollOffset,
        scrollOffset + MAX_CONSOLE_LINES
    )
for (let bot of visibleBots) {
        // Calculate age
        netAll_Age = cycle_Current_Int - parseFloat(bot[2])
        // Format with fixed-width columns for alignment - W2L/W2R removed (moved to Page 2)
        // // jwc 26-0120-1540 o Column widths: Id(5) Ch(3) WL(3) WR(3) W2L(3) W2R(3) AL(3) AR(3) Age(3)
        // Column widths: Id(5) Ch(3) WL(3) WR(3) AL(3) AR(3) Age(3)
        // jwc 26-0713: dropped AR(bot[7]) column, widened WL/WR (bot[2]/[3]) 3->4, kept AL(bot[6]),
        // and re-centered the list (x 90->81) to make room for the Age column (was clipped off the
        // right edge). AR data still lives in bot[7]; it's just no longer shown on this list screen.
        // New widths: Id(5) Ch(3) WL(4) WR(4) AL(3) Age(3) = 27 chars ~162px (was 29 ~174px). \/
        // ORIGINAL: botLine = "" + padField(bot[0], 5) + " " + padField(bot[1], 3) + " " + padField(bot[2], 3) + " " + padField(bot[3], 3) + " " + padField(bot[6], 3) + " " + padField(bot[7], 3) + " " + padField("" + age, 3)
        // jwc-26-0825-1130: REPLACED - display the age in SECONDS, not raw cycles.
        // cycle_Current_Int increments every 100ms, and netAll_Age is a difference of those
        // counters, so it was showing TENTHS: a bot last heard from 2.8s ago displayed as "28",
        // and the 30s "gone" threshold as "300". A factor-of-ten misread waiting to happen.
        //
        // netAll_Age itself deliberately STAYS in cycles -- the NET_STALE/GONE_AGE_CYCLES_INT
        // comparisons just below (and health_LiveBots_Count_Int's loop in the 1Hz sampler) are
        // all in cycles, and their names say so. Converting only at the point of display keeps
        // one unit for logic and one for humans, rather than half-converting and breaking the
        // thresholds. Integer-floored -- a "2.8s" fraction is noise on this row.
        //
        // Math.floor rather than Math.idiv deliberately: idiv is a pxt extension to Math, and
        // while it is used freely on the micro:bit side, it has NO existing usage in this Arcade
        // project to prove it resolves here. Math.floor is standard TypeScript and cannot be
        // wrong on either target. netAll_Age is always >= 0, so floor and truncation agree.
        // ORIGINAL: ... + padField("" + netAll_Age, 3) \/
        // jwc-26-0830-0050: sensor columns (WL/WR/AL = bot[2],[3],[6]) removed -- never transmitted,
        // never checked. Row is now Id | Ch | Age; bot[2] holds the age cycle, shown via netAll_Age.
        netAll_BotLine = "" + padField(bot[0], 5) + " " + padField(bot[1], 3) + " " + padField("" + Math.floor(netAll_Age / 10), 3)
        // jwc-26-0825-1130: REPLACED /\
        // jwc 26-0713: REPLACED /\
        // Add selection cursor if this bot is selected
        netAll_ActualBotIndex = scrollOffset + netAll_BotIndex
        // jwc-26-0521-1320: REPLACED - no > prefix; blink orange (like PROG) for selected; others white \/
        // color = 5(yellow) / 1(gray-by-age) → all non-selected = 1(white)
        // jwc-26-0521-1320: REPLACED /\
        // All rows default white (color 1)
        netAll_Color = 1
        // jwc-26-0521-1330: REPLACED blink orange/light-blue → orange/yellow \/
        // color = mod_BlinkOn ? 4 : 6
        // jwc-26-0521-1330: REPLACED /\
        // jwc-26-0825-1130: NEW - three-state lifecycle colouring by how long since this bot last
        // heartbeated. Rows are NEVER removed, deliberately: keying is by bot-id, so a
        // power-cycled bot reuses its existing row and the list is bounded by the number of
        // distinct physical bots (~30 in a class), not by time. Not removing also means array
        // indices never shift, which keeps page1_selectedBotIndex valid -- removal would silently
        // repoint the cursor at a DIFFERENT bot and could have a student driving the wrong robot.
        //   live  (<5s)   : white  -- counted in the expected-RX denominator
        //   stale (5-30s) : orange -- still listed AND still selectable, dropped from the stat
        //   gone  (>30s)  : dim    -- kept visible so "this bot was here and died" is not lost
        // The 5s and 30s thresholds intentionally differ in purpose: 5s answers "is it
        // heartbeating right now?" (the statistic), 30s answers "is it realistically coming
        // back?" (the display). A bot silent 10s correctly leaves the stat while staying visible.
        if (netAll_Age > NET_GONE_AGE_CYCLES_INT) {
            netAll_Color = 13
        } else if (netAll_Age > NET_STALE_AGE_CYCLES_INT) {
            netAll_Color = 4
        }
        // jwc-26-0825-1130: NEW /\
        // jwc-26-0831-0640: selected row is now a solid YELLOW-BACKGROUND highlight bar with black
        // text (per user), replacing the old blinking orange/yellow foreground. The 2nd arg to
        // textsprite.create is the sprite's BACKGROUND colour (0 = transparent); 5 = yellow fills the
        // row box, 15 = black text reads clearly on it. Blink dropped -- the solid bar stands out fine.
        // ORIGINAL: if (selected) { netAll_Color = mod_BlinkOn ? 4 : 5 } ... create(line, 0, netAll_Color)
        let netAll_RowBg_Int = 0
        if (netAll_ActualBotIndex == page1_selectedBotIndex) {
            netAll_RowBg_Int = 5     // yellow highlight bar
            netAll_Color = 15        // black text on the yellow bar
        }
        netAll_BotText = textsprite.create(netAll_BotLine, netAll_RowBg_Int, netAll_Color)
        // // jwc 26-0120-1540 o botText.setMaxFontHeight(6)  // Attempt 6px
        // // jwc 26-0120-1540 o botText.setMaxFontHeight(5)  // Attempt 5px
        // // jwc 26-0120-1540 o botText.setFont(image.font5)  // setFont() not supported
        // jwc: Arcade minimum font size is 8px (values <8 ignored)
        netAll_BotText.setMaxFontHeight(8)
        // // jwc 26-0120-1620 o botText.setPosition(80, yPos)
        // // jwc 26-0120-1640 o botText.setPosition(2, yPos)  // 2px left margin
        // // jwc: 82px from left (80+2), 85
        // jwc 26-0713: re-centered 90->81 (matches header; keeps Id names fully on-screen)
        netAll_BotText.setPosition(81, netAll_YPos)
        // jwc-26-0831-0700: FAUX-BOLD the selected row -- textsprite has no bold font (setFont is
        // unsupported here, see the row comments above), so draw the same black text a 2nd time shifted
        // 1px right, transparent bg. The doubled strokes thicken the glyphs so the yellow-bar row reads
        // clearly instead of thin. Transparent bg = it does not cover the yellow; the 1px overhang lands
        // on black screen bg so it is invisible. Only the selected row pays for the extra sprite.
        if (netAll_ActualBotIndex == page1_selectedBotIndex) {
            let netAll_BotBold = textsprite.create(netAll_BotLine, 0, 15)
            netAll_BotBold.setMaxFontHeight(8)
            netAll_BotBold.setPosition(82, netAll_YPos)
        }
        netAll_YPos += LINE_HEIGHT
        netAll_BotIndex += 1
    }
    // jwc 26-0123-1200: Add down arrow if there's content below visible area
    // jwc-26-0801-0830: x 80 -> 2 to match the up arrow's new left-margin position (same column, so
    // the two read as a matched pair). Also: with MAX_CONSOLE_LINES now 6 (was 7, see below),
    // "yPos" after the loop lands at y=104 -- still exactly on top of the nav1 row, just
    // relocating the same collision from "row 7" onto the down arrow instead of fixing it.
    // Fixed y=98 sits cleanly in the gap between the last row (y=92) and nav1 (y=104). \/
    // ORIGINAL: downArrow.setPosition(80, yPos)
    netAll_MaxScrollOffset = Math.max(0, scoreboard_BotsAll_ArrayListOfText_2D.length - MAX_CONSOLE_LINES)
    if (scrollOffset < netAll_MaxScrollOffset) {
        // Green arrow
        netAll_DownArrow = textsprite.create("v", 0, 7)
        netAll_DownArrow.setMaxFontHeight(8)
        // Left margin, matches the up arrow; fixed y clear of both the last row and nav1
        netAll_DownArrow.setPosition(2, 98)
    }
    // jwc-26-0801-0830: REPLACED /\
    // jwc-26-0801-0830: REPLACED /\
    // jwc-26-0518-1920: REPLACED nav text - was mode-dependent (select/scroll/pause)
    // jwc-26-0518-1920: ORIGINAL \/
    // // Update navigation text based on mode
    // if (page1_selectedBotIndex >= 0) {
    // navText = "Up/Dn:Select A:Config B:Exit"
    // } else if (isScrollPaused == 1) {
    // navText = "Up/Dn:Scroll Left:Select Right:Resume"
    // } else {
    // navText = "Up/Dn:Pause Left:Select A:Next"
    // }
    // jwc-26-0518-1920: ORIGINAL /\
    // jwc-26-0521-1130: REPLACED nav1 - was "Up/Dn:Select  Menu:SelectBot" (cropped) \/
    // let navNet1 = textsprite.create("Up/Dn:Select  Menu:SelectBot", 0, 13)
    // jwc-26-0521-1130: REPLACED /\
    // jwc-26-0521-1305: REPLACED nav1 "U|D:SelectBot Menu:OK" → "U|D:Move A:OK(Select)" \/
    // let navNet1 = textsprite.create("U|D:SelectBot Menu:OK", 0, 13)
    // let navNet2 = textsprite.create("Menu:NextScreen", 0, 13)
    // jwc-26-0521-1305: REPLACED /\
    // jwc-26-0523-1900: REPLACED Network nav text - A=Next now (was OK/Select), B=OK now selects bot, Menu=Prev now (was Next) \/
    // ORIGINAL (verbatim):
    // let navNet1 = textsprite.create("U|D:Move A:OK(Select)", 0, 13)
    // navNet1.setMaxFontHeight(5)
    // navNet1.setPosition(86, 104)
    // let navNet2 = textsprite.create("Menu:NextScreen", 0, 13)
    // navNet2.setMaxFontHeight(5)
    // navNet2.setPosition(86, 113)
    // jwc-26-0530-1000: REPLACED Network nav: B:OK→Menu:OK, Menu:Prev→B:Prev \/
    // PRIOR (jwc-26-0523-1900): navNet1="U|D:Move B:OK(Select)", navNet2="A:Next  Menu:Prev"
    // jwc 26-0713: "OK(Select)" -> "OK/Yes" (standardize confirm-button label) \/
    // ORIGINAL: let navNet1 = textsprite.create("U|D:Move Menu:OK(Select)", 0, 13)
    // jwc-26-0830-1940: per user, collapse the two nav rows into ONE bottom row, freeing a full line for
    // the expanded MsgRx stat. Bottom stack is now (per user): MsgRx (3rd-last), Fps (2nd-last), nav (last).
    // Refr line dropped (per user) -- the MsgRx row carries the rate detail now.
    // ORIGINAL nav (2 rows): netAll_Nav1 "U|D:Move Menu:OK/Yes" @104; netAll_Nav2 "A:Next" @25/113 +
    //          netAll_Nav2B "B:Prev" @141/113; short "MsgRx: N" @80/113; Fps @92; Refr @98.
    // jwc-26-0831-0820: nav back to TWO rows (per user). 2nd-from-last = scroll/menu; last = A/B + clear.
    // MsgRx and Fps shift up one line to make room. <+>:Clear = the Left+Right combo (unchanged action).
    netAll_Nav1 = textsprite.create("^v:Scroll Menu:Ok", 0, 13)
    netAll_Nav1.setMaxFontHeight(5)
    netAll_Nav1.setPosition(80, 105)
    netAll_Nav2 = textsprite.create("A:Nxt <+>:Clear B:Prv", 0, 13)
    netAll_Nav2.setMaxFontHeight(5)
    netAll_Nav2.setPosition(80, 113)
    // Fps: 3rd-from-last row
    let netAll_FpsPct_Int = Math.round(runLoop_Rate_Fps_Int * 100 / runLoop_FPS_EXPECTED_INT)
    let netAll_Fps_Spr = textsprite.create("Fps: " + runLoop_Rate_Fps_Int + " (" + runLoop_FPS_EXPECTED_INT + " max) " + netAll_FpsPct_Int + "%", 0, health_ColorLow_Fn(runLoop_Rate_Fps_Int, runLoop_FPS_EXPECTED_INT))
    netAll_Fps_Spr.setMaxFontHeight(5)
    netAll_Fps_Spr.setPosition(80, 97)
    // MsgRx stat: 4th-from-last row (AA per-sec, BBBB total, CCCC whole-run avg, DDDs elapsed)
    // jwc-26-0901-0710: 1 (white) -> 9 (light-blue), per user -- matches Credits' "QuestX AiBot".
    let netAll_MsgRx_Spr = textsprite.create(netStat_MsgRxRow_Fn(), 0, 9)
    netAll_MsgRx_Spr.setMaxFontHeight(5)
    netAll_MsgRx_Spr.setPosition(80, 88)
    // jwc-26-0827-1640: NEW - live fps in the free centre slot of the bottom row (now the detailed line above).
    // jwc-26-0728-1400: REPLACED /\
    // jwc-26-0727-1840: NEW measure-only instrumentation (must stay the last statement)
    health_RenderExit_Fn()
}
// jwc-26-0727-1840: NEW - Screen 5/5 "NETWORK_2": controller + radio health. \/
//
// PURPOSE: make the NETWORK_1 (screen 4/5) white-screen lockup MEASURABLE rather than
// inferred. Nothing on this page changes behavior -- every value shown is read from a
// counter incremented at its source elsewhere in this file.
//
// HOW TO READ IT: the "/s" figures are for whichever page you are currently ON, so while
// you are looking at THIS page "Render" just shows this page's own flat 2/sec. The readings
// that matter are the "pk" peaks and the max watermarks (ms, Gap) -- those accumulate
// while you are on the other screens and survive navigation.
//   Workflow: sit on NETWORK_1 under real bot load, then press A to land here and read the
//   peaks. Menu clears them so the next run starts from zero.
//
// KEY METRICS:
//   Ovl  - renders that STARTED while another render was still in progress. Any non-zero
//          reading is a live fiber collision (radio RX vs game update vs controller event)
//          and is the direct evidence for the suspected cause of the Screen-4 lockup.
//   Gap  - worst gap between consecutive 100ms ticks. Nominal 100; well above that means
//          the game update fiber stalled, which is the freeze precursor.
//   Sprt - live text sprites; expect <=19. A climbing value means sprites are leaking.
//   Bad  - malformed packet headers; each one lands a junk row in the uncapped bot array.
//
// This page is rendered by the 500ms timer ONLY -- deliberately never from
// radio.onReceivedString -- so its own render cost stays flat regardless of radio load.
// It also allocates NO image.create(160,120), unlike CONTROL_1/CONTROL_2/PROGRAM.
// jwc-26-0827-0650: NEW - Health_1/2/3, replacing the single NET_MY_1 page below. \/
//
// WHY THREE SCREENS. The old page crammed 9 rows of abbreviations into one screen, several of
// them mixing unrelated metrics on a single row because space ran out ("Heart 1s Sprt 15 Bots 4"),
// and one row -- "Draw 0 pk 2ms 385/397" -- packing four values of two different kinds, where the
// "pk 2ms" field is actually a RATE mislabelled with a time unit. During the 26-0826 freeze hunt
// that density actively cost time: the metric that finally explained everything (redraw LOAD) was
// never shown at all, and the metric that cost three wrong theories (flash write time) was never
// measured. Splitting by QUESTION -- am I keeping up / is the network ok / what is growing --
// gives each metric a full row, a real unit, and its target beside it.
//
// COST: this is CHEAPER, not more expensive. Fewer rows per screen means fewer sprites per
// redraw, and redraw cost is exactly what caused the freezes (see jwc-26-0826-2010).
//
// LAYOUT: header matches the Mod_1/2/3 convention exactly -- title at y=8, subtitle at y=17 in
// colour 6, subtitle x from this file's own centering formula 3.5*(len+1). Data rows then start
// at y=30 (not NET_MY_1's y=22, which would collide with the new subtitle) and step 12px through
// y=90, leaving the y=104 slot free and the nav row at y=113 untouched. Six rows, 25 chars each,
// inside the proven-safe boundary documented on LAN_MY_1_ROW_WIDTH_INT.
//
// Shared header/nav helpers rather than triplicated sprite setup: three screens with identical
// chrome is exactly the case where copy-paste drift starts.
// jwc-26-0901-0920: sentinel was -1; MakeCode's compiler rejects a negative-literal default
// ("only numbers, null, true and false supported as default arguments" -- a bare "-1" is parsed as
// unary-minus-applied-to-1, not a literal, so it doesn't qualify). Switched to 0: colour 0 is
// "transparent" in this palette and is never a real subtitle text colour, so it's a safe sentinel.
// ORIGINAL default was -1; the == check below compared against -1 too.
// jwc-26-0901-0820: optional 5th arg, subtitleColorArg, defaulted so every EXISTING call
// (Health_1/2/3, all still wanting the shared teal-6 "Advanced tier family" colour) needs no
// change. Added so NET_MY can pass a STATE colour (green when On_Line, gray when Off_Line, per
// user) instead of the fixed teal that made both states look identical.
function health_Header_Fn (titleArg: string, titleX: number, subtitleArg: string, subtitleX: number, subtitleColorArg: number = 0) {
    health_TitleSpr = textsprite.create(titleArg, 0, 8)
    health_TitleSpr.setMaxFontHeight(5)
    health_TitleSpr.setPosition(titleX, 8)
    health_BotIdSpr = textsprite.create("" + configBotId + "  Ch:" + selectedBotGroupChannel, 0, 1)
    health_BotIdSpr.setMaxFontHeight(5)
    health_BotIdSpr.setPosition(93, 8)
    health_PageNumSpr = textsprite.create(ctrl_CounterText_Fn(), 0, 5)
    health_PageNumSpr.setMaxFontHeight(5)
    health_PageNumSpr.setPosition(151, 8)
    // Colour 6 = the same teal Mod_1/2/3 use for "Servo_Wheel" etc. Matched deliberately so the
    // whole Advanced tier reads as one family. 0 (the default sentinel) keeps that; a caller that
    // wants a state-specific colour (e.g. NET_MY's On_Line/Off_Line) passes it explicitly.
    health_SubtitleSpr = textsprite.create(subtitleArg, 0, subtitleColorArg == 0 ? 6 : subtitleColorArg)
    health_SubtitleSpr.setMaxFontHeight(5)
    health_SubtitleSpr.setPosition(subtitleX, 17)
    health_YPos = 30
}
// jwc-26-0827-1140: NEW - the run-loop fps readout, shown on ALL THREE Health screens. \/
// Sits at y=104, the row left empty when the data rows moved to y=30..90 -- so it displaces
// nothing, and in particular does not evict MENU:Reset from the nav row at y=113.
// Centred at x=80 to match every other centred element in this file.
// On all three screens deliberately: this is the "is the controller healthy right now" number, and
// it should follow you regardless of which Health page you happen to be reading.
// Colour uses the existing health_Color_Fn, but note the arguments are INVERTED relative to its
// usual use: for fps LOWER is worse, so the thresholds are expressed as a shortfall from expected
// via health_ColorLow_Fn, exactly as the Rx-vs-expected row does on Health_2.
// jwc-26-0827-1630: ARCHIVED - superseded by the fps field folded into health_NavRow_Fn, which
// puts it in the BOTTOM row's centre on all three Health screens. Kept for reference: this is the
// y=104 strip form, which also carried the min. Commented out rather than left uncalled so it
// cannot be resurrected by accident and cannot cost binary space. /
// function health_RunLoopRow_Fn () {
//     // jwc-26-0827-1320: REPLACED - added the low-water mark alongside the live figure, so a stall
//     // that has already passed still leaves evidence on screen. Colour still keys off the LIVE
//     // value: the min is history, the colour should reflect now. ORIGINAL:
//     // health_RunLoopSpr = textsprite.create("RunLoop: " + runLoop_Rate_Fps_Int + " fps", 0, ...)
//     health_RunLoopSpr = textsprite.create("RunLoop: " + runLoop_Rate_Fps_Int + " fps  min " + runLoop_Fps_Min_Int, 0, health_ColorLow_Fn(runLoop_Rate_Fps_Int, runLoop_FPS_EXPECTED_INT))
//     // jwc-26-0827-1320: REPLACED /\
//     health_RunLoopSpr.setMaxFontHeight(5)
//     health_RunLoopSpr.setPosition(80, 104)
// }
// jwc-26-0827-1630: ARCHIVED /\
// jwc-26-0827-1140: NEW /\
// jwc-26-0827-1630: REPLACED - the fps readout moves to the BOTTOM row's centre slot, and
// MENU:Reset moves up one row to y=104 to make space. \/
// WHY: this is what was asked for originally ("screens 1-3, bottom row in middle"). I proposed
// y=104 instead at the time, because the bottom row's centre already held MENU:Reset -- but
// swapping the two is strictly better than displacing either: the fps lands where it was wanted,
// and MENU:Reset stays visible one row up on the row that was otherwise empty.
// Folding it into this function (rather than the separate health_RunLoopRow_Fn) means all THREE
// Health screens get it automatically -- including Health_1, which had dropped the old y=104
// strip as redundant. In the bottom row it is not redundant: it is a fixed-position indicator
// you can find without reading, on every Health screen, which is the point of it.
// Health_1's body still carries the detail (current/expected and the low-water min); this is the
// at-a-glance summary. Health_2/3 show fps here and the min on Health_1, the CPU screen (jwc-26-1117-2350: was "Timing").
// SPACING VERIFIED (3.5px/char, each field its own sprite):
//   A:Next  x=25  spans  14.5..35.5
//   ## fps  x=80  spans  69.5..90.5     -> 34px clear left, 40px clear right
//   B:Prev  x=141 spans 130.5..151.5
// ORIGINAL: MENU:Reset at (80, 113); no fps on this row.
// jwc-26-0827-1640: NEW - the fps readout as a SHARED row, so the everyday Standard screens can
// carry it too, not just the Health pages. \/
// WHY THE STANDARD SCREENS: DRIVE / CONTROL / NET_ALL are where a student actually spends their
// time -- including while DRIVING, which is precisely the load case worth watching. A health
// number is only useful if it is in front of you when the trouble happens; on the Health pages
// alone you can only ever inspect it after the fact.
// FREE SLOT, NOTHING DISPLACED: all three Standard pages already put A:Next at x=25 and B:Prev at
// x=141 on y=113 with the centre empty, and their MENU hint lives on y=104. Verified per page
// before writing this. Spacing at 3.5px/char: A:Next spans 14.5..35.5, "## fps" spans 69.5..90.5,
// B:Prev spans 130.5..151.5 -- 34px and 40px of clearance.
// CREDIT is deliberately excluded: it is a branding screen, and a diagnostic number does not
// belong on it.
// Colour keys off the LIVE value against the expected 50, via health_ColorLow_Fn (lower = worse),
// so the number turns yellow then red as the loop falls behind without needing to be read.
function ctrl_RunLoopFps_Row_Fn () {
    health_RunLoopSpr = textsprite.create("" + runLoop_Rate_Fps_Int + " fps", 0, health_ColorLow_Fn(runLoop_Rate_Fps_Int, runLoop_FPS_EXPECTED_INT))
    health_RunLoopSpr.setMaxFontHeight(5)
    health_RunLoopSpr.setPosition(80, 113)
}
// jwc-26-0827-1650: NEW - keep that one sprite LIVE without re-rendering the page. \/
// THE BUG THIS EXISTS TO PREVENT: most pages do not redraw on a timer, so a value drawn once at
// render time silently freezes.
//   DRIVE / CONTROL  - redrawn only when driveRenderKey_Str CHANGES. Hold a direction and the key
//                      is constant, so the page never redraws -- the fps would be frozen exactly
//                      while driving, the one case worth watching.
//   NET_MY           - dirty-checked (jwc-26-0827-1530), so it redraws only on a new message or a
//                      scroll. On a quiet network that could be minutes.
//   NET_ALL, Health  - on the 1500ms timer, so those were already live.
// Putting fps in the key instead would defeat both mechanisms: DRIVE's dirty check and NET_MY's
// are load reductions, and a value that ticks every second would force a full ~15-sprite redraw
// every time -- undoing the freeze mitigation this whole pass was for.
// So: update the ONE sprite in place. Verified against the real arcade-text v1.3.0 source rather
// than assumed -- `fg` is a public field and setText() calls update(), so assigning fg then
// calling setText re-renders the sprite with BOTH the new number and the new colour.
// Cost: one small sprite rebuild per second, versus ~15 for a page render.
// The excluded list below must stay in step with the callers of ctrl_RunLoopFps_Row_Fn. Phrased
// as an EXCLUSION (the 4 pages without the row) rather than an inclusion (the 7 with it) because
// the excluded set -- CREDIT and the three Mod pages -- is the more stable half.
function ctrl_RunLoopFps_Update_Fn () {
    let fpsKind_Str = ctrl_CurrentKind_Fn()
    if (fpsKind_Str == "credit" || fpsKind_Str == "calibWhl" || fpsKind_Str == "calibWhlTrbo" || fpsKind_Str == "calibArm") {
        return
    }
    if (!health_RunLoopSpr) {
        return
    }
    health_RunLoopSpr.fg = health_ColorLow_Fn(runLoop_Rate_Fps_Int, runLoop_FPS_EXPECTED_INT)
    health_RunLoopSpr.setText("" + runLoop_Rate_Fps_Int + " fps")
}
// jwc-26-0827-1650: NEW /\
// jwc-26-0827-1640: NEW /\
function health_NavRow_Fn () {
    health_NavA = textsprite.create("A:Next", 0, 13)
    health_NavA.setMaxFontHeight(5)
    health_NavA.setPosition(25, 113)
    // jwc-26-0827-1640: REPLACED - inline fps sprite extracted to ctrl_RunLoopFps_Row_Fn above so
    // the Standard screens share the identical row rather than a copy that could drift.
    ctrl_RunLoopFps_Row_Fn()
    health_NavB = textsprite.create("B:Prev", 0, 13)
    health_NavB.setMaxFontHeight(5)
    health_NavB.setPosition(141, 113)
    health_NavMenu = textsprite.create("MENU:Reset", 0, 13)
    health_NavMenu.setMaxFontHeight(5)
    health_NavMenu.setPosition(80, 104)
}
// jwc-26-0827-1630: REPLACED /\
// Health_1 : CPU -- "is the controller keeping up?"
// Crash lives here rather than on Memory because a freeze IS a timing failure, and Uptime is here
// because it is the window the two "worst" figures above it are measured over -- a peak of 420ms
// means something different after 6 seconds than after 30 minutes.
function renderPage_Health1_Timing () {
    health_RenderEnter_Fn()
    scene.setBackgroundColor(15)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    // "Health_1" = 8 chars -> 3.5*(8+1) = 31.5 -> 32, the same x NET_MY_1 used for its own 8-char
    // title. "CPU" = 3 chars -> 3.5*(3+1) = 14.
    // jwc-26-0827-1410: REPLACED - subtitle "CPU" -> "Timing", and the two Tick rows replaced by
    // RunLoop rows. \/
    // SUBTITLE: "CPU" was the last survivor of the terminology retired at jwc-26-0827-0650 -- it
    // implies processor utilisation, which nothing on this screen measures. "Timing" describes
    // what the six rows actually are. x recalculated per this file's centering formula
    // 3.5*(len+1): "Timing" is 6 chars -> 3.5*7 = 24.5 -> 25 (same .5-rounds-up precedent as
    // "A:Next"); "CPU" at 3 chars was 14.
    // ROWS: this screen was showing BOTH concepts at once -- "Tick now/worst" (the 100ms timer's
    // gap) here, and RunLoop fps at y=104 below -- which is the exact double-naming confusion the
    // rename existed to remove. The Tick rows are also the INFERIOR instrument:
    //   - tick_Gap_* measures the 100ms timer, whose interval is LOAD-BEARING for NET_ALL's Age
    //     column (cycle_Current_Int vs NET_STALE_AGE_CYCLES_INT = 5s) and so cannot be retuned
    //     for measurement purposes;
    //   - RunLoop reads the engine's own 20ms frame loop, samples 5x more often, and is judged
    //     against a 50 fps target the runtime imposes rather than one anyone picked.
    // Format "RunLoop  50/50 fps" mirrors the bot's actual/expected style.
    // tick_Gap_* is still measured and still feeds the crash snapshot; only the DISPLAY changes.
    // ORIGINAL:
    // health_Header_Fn("Health_1", 32, "CPU", 14)
    // health_LineStr = "Tick now" + health_Pad_Fn(tick_Gap_Last_Ms_Int, 4) + " ms aim 100"
    // health_Row_Fn(health_LineStr, health_Color_Fn(tick_Gap_Last_Ms_Int, 200, 400))
    // health_LineStr = "Tick worst" + health_Pad_Fn(tick_Gap_Max_Ms_Int, 5) + " ms"
    // health_Row_Fn(health_LineStr, health_Color_Fn(tick_Gap_Max_Ms_Int, 200, 400))
    // jwc-26-1117-2350: REPLACED - subtitle "Timing" -> "CPU" (3 chars -> 3.5*(3+1) = 14, the pre-0827 x)
    // ORIGINAL: health_Header_Fn("Health_1", 32, "Timing", 25)
    health_Header_Fn("Health_1", 32, "CPU", 14)
    // Expected is printed on the row itself so "is 39 good?" never needs outside knowledge.
    health_LineStr = "RunLoop " + health_Pad_Fn(runLoop_Rate_Fps_Int, 3) + "/" + runLoop_FPS_EXPECTED_INT + " fps"
    health_Row_Fn(health_LineStr, health_ColorLow_Fn(runLoop_Rate_Fps_Int, runLoop_FPS_EXPECTED_INT))
    health_LineStr = "RunLoop min" + health_Pad_Fn(runLoop_Fps_Min_Int, 4) + " fps"
    health_Row_Fn(health_LineStr, health_ColorLow_Fn(runLoop_Fps_Min_Int, runLoop_FPS_EXPECTED_INT))
    // jwc-26-0827-1410: REPLACED /\
    // jwc-26-0828-0500: REPLACED - surface render_Skipped_Int on this row. \/
    // Health_1's rows are full (6 body rows, nav at y=104), but this row had spare width: the old
    // text used 19 of 25 chars. Shortened "Redraw cost" to "Redraw" to make room rather than
    // dropping a row. Reads e.g. "Redraw  340ms  skip   3".
    // This is the number that decides the re-entrancy question: every crash report showed
    // "overlaps 0", but that snapshot is written at the last page TRANSITION, so collisions while
    // RESIDENT on a page were never captured, and neither counter was ever displayed anywhere.
    // ORIGINAL: health_LineStr = "Redraw cost" + health_Pad_Fn(render_Ms_Last_Int, 5) + " ms"
    health_LineStr = "Redraw" + health_Pad_Fn(render_Ms_Last_Int, 5) + "ms  skip" + health_Pad_Fn(render_Skipped_Int, 4)
    // jwc-26-0828-0500: REPLACED /\
    health_Row_Fn(health_LineStr, health_Color_Fn(render_Ms_Last_Int, 200, 350))
    // The headline number: cost x rate, as a percentage of the processor. See
    // render_Ms_Window_Int for why this is summed elapsed ms rather than a rate multiplication.
    health_LineStr = "Redraw load" + health_Pad_Fn(render_Load_Pct_Int, 5) + " %  " + (render_Load_Pct_Int >= 60 ? "OVER" : (render_Load_Pct_Int >= 40 ? "BUSY" : "OK"))
    health_Row_Fn(health_LineStr, health_Color_Fn(render_Load_Pct_Int, 40, 60))
    health_LineStr = "Crash " + (crash_LastDeathTransition_Int >= 0 ? "" + (Math.floor(crash_LastDeathTransition_Int / 100) + 1) + ">" + (crash_LastDeathTransition_Int % 100 + 1) : "none") + "   count" + health_Pad_Fn(crash_Count_Int, 2)
    health_Row_Fn(health_LineStr, crash_Count_Int > 0 ? 2 : 7)
    health_LineStr = "Uptime" + health_Pad_Fn(health_Uptime_Sec_Int, 9) + " s"
    health_Row_Fn(health_LineStr, 7)
    // jwc-26-0827-1410: REMOVED - the y=104 RunLoop strip, which Health_2 and Health_3 still show.
    // It is redundant HERE now: this screen's first two body rows carry the same figure in more
    // detail (current/expected, and the minimum). Keeping both would print RunLoop twice on one
    // screen. ORIGINAL: health_RunLoopRow_Fn()
    health_NavRow_Fn()
    health_RenderExit_Fn()
}
// Health_2 : Net -- "is the network healthy?"
// Rx carries its EXPECTED rate inline because radio loss is otherwise completely silent: CODAL
// drops a packet when its RX queue is full with no counter and no retry, so the shortfall of
// observed against expected IS the loss rate. Units are spelled "msg/s" rather than "/s" so the
// quantity never has to be inferred from the row label.
function renderPage_Health2_Net () {
    health_RenderEnter_Fn()
    scene.setBackgroundColor(15)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    // "Net" = 3 chars -> 3.5*(3+1) = 14.
    health_Header_Fn("Health_2", 32, "Net", 14)
    let rx_Rate_Expected_Int = Math.round(health_LiveBots_Count_Int / bot_Heartbeat_INTERVAL_SEC_INT)
    health_LineStr = "Rx now" + health_Pad_Fn(rx_Rate_PerSec_Int, 5) + " msg/s aim" + health_Pad_Fn(rx_Rate_Expected_Int, 2)
    health_Row_Fn(health_LineStr, health_ColorLow_Fn(rx_Rate_PerSec_Int, rx_Rate_Expected_Int))
    health_LineStr = "Rx total" + health_Pad_Fn(rx_Total_Int, 8) + " msgs"
    health_Row_Fn(health_LineStr, 7)
    health_LineStr = "Tx now" + health_Pad_Fn(tx_Rate_PerSec_Int, 5) + " msg/s"
    health_Row_Fn(health_LineStr, health_Color_Fn(tx_Rate_PerSec_Int, 25, 40))
    health_LineStr = "Tx total" + health_Pad_Fn(tx_Total_Int, 8) + " msgs"
    health_Row_Fn(health_LineStr, 7)
    health_LineStr = "Bad msgs" + health_Pad_Fn(rx_Bad_Int, 7)
    health_Row_Fn(health_LineStr, health_Color_Fn(rx_Bad_Int, 1, 5))
    // "seen" never evicts (the bot list is append/update-only by design); "live" is those heard
    // from within NET_STALE_AGE_CYCLES_INT. A gap between them means bots went quiet.
    health_LineStr = "Bots" + health_Pad_Fn(scoreboard_BotsAll_ArrayListOfText_2D.length, 5) + " seen" + health_Pad_Fn(health_LiveBots_Count_Int, 4) + " live"
    health_Row_Fn(health_LineStr, 7)
    // jwc-26-0827-1630: REMOVED - the fps readout moved into health_NavRow_Fn's bottom row, which
    // every Health screen already calls. Leaving this call would draw a SECOND sprite at y=104,
    // colliding with MENU:Reset which now lives there. ORIGINAL: health_RunLoopRow_Fn()
    health_NavRow_Fn()
    health_RenderExit_Fn()
}
// Health_3 : Memory -- "what is growing, and what is slow to store?"
// Flash rate is an AVERAGE since reset (total writes over uptime) rather than a windowed rate:
// writes are sparse enough that a 1-second window reads 0 almost always, and the thing worth
// knowing is the sustained frequency, since that is what drives how often compaction fires.
function renderPage_Health3_Memory () {
    health_RenderEnter_Fn()
    scene.setBackgroundColor(15)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    // "Memory" = 6 chars -> 3.5*(6+1) = 24.5 -> 25, same .5 rounding precedent as "A:Next".
    health_Header_Fn("Health_3", 32, "Memory", 25)
    health_LineStr = "Sprites" + health_Pad_Fn(health_SpriteCount_Int, 7) + "  max 19"
    health_Row_Fn(health_LineStr, health_Color_Fn(health_SpriteCount_Int, 20, 30))
    health_LineStr = "Bot list" + health_Pad_Fn(scoreboard_BotsAll_ArrayListOfText_2D.length, 6) + " rows"
    health_Row_Fn(health_LineStr, health_Color_Fn(scoreboard_BotsAll_ArrayListOfText_2D.length, 25, 40))
    health_LineStr = "Flash last" + health_Pad_Fn(flash_Last_Ms_Int, 6) + " ms"
    health_Row_Fn(health_LineStr, health_Color_Fn(flash_Last_Ms_Int, 100, 300))
    // The row that would have short-circuited the 26-0826 hunt. ~8ms normally; a compaction
    // (erase + rewrite of the settings store) measured ~470ms on this hardware.
    health_LineStr = "Flash worst" + health_Pad_Fn(flash_Max_Ms_Int, 5) + " ms" + (flash_Max_Ms_Int >= 300 ? " SLOW" : "")
    health_Row_Fn(health_LineStr, health_Color_Fn(flash_Max_Ms_Int, 100, 300))
    health_LineStr = "Flash rate" + health_Pad_Fn(health_Uptime_Sec_Int > 0 ? Math.idiv(flash_Count_Total_Int * 60, health_Uptime_Sec_Int) : 0, 6) + " /min"
    health_Row_Fn(health_LineStr, 7)
    // jwc-26-0828-1500: REMOVED the Version row -- redundant with the Credit screen (user request). \/
    // _system_Github_VER_STRING is already shown on Credit, which is where a version belongs: it is
    // identity, not a health metric. Health_3 is the "what is growing, what is slow to store" page,
    // and every other row on it is a live measurement. Removing this leaves 5 measurement rows and
    // frees the slot if a real memory/flash metric ever needs it.
    // ORIGINAL:
    // health_LineStr = "Version" + health_PadRight_Fn("", 8) + _system_Github_VER_STRING
    // health_Row_Fn(health_LineStr, 13)
    // jwc-26-0828-1500: REMOVED /\
    // jwc-26-0827-1630: REMOVED - the fps readout moved into health_NavRow_Fn's bottom row, which
    // every Health screen already calls. Leaving this call would draw a SECOND sprite at y=104,
    // colliding with MENU:Reset which now lives there. ORIGINAL: health_RunLoopRow_Fn()
    health_NavRow_Fn()
    health_RenderExit_Fn()
}
// jwc-26-0827-0650: NEW /\
// jwc-26-0827-0650: ARCHIVED - superseded by renderPage_Health1_Timing / _2_Net / _3_Memory above. /
// Commented out rather than deleted (jwc convention) AND rather than left as uncalled live code:
// this is a memory-constrained device, and an unreferenced 300-line function is not guaranteed to
// be dropped by the compiler. Kept verbatim so the old row formulas remain recoverable.
// The three replacements carry its metrics forward with units, targets and one metric per row.
// function renderPage4_Network2 () {
//     health_RenderEnter_Fn()
//     scene.setBackgroundColor(15)
//     sprites.destroyAllSpritesOfKind(SpriteKind.Text)
//     // === Title bar (same geometry as NETWORK_1 / CONTROL_1) ===
//     // jwc-26-0727-1840 (ARCHIVED): RENAMED "NETWORK_2" -> "DEBUG"; x 35 -> 21 for the 5-char title
//     // jwc-26-0801-0830 (ARCHIVED): RENAMED "DEBUG" -> "DEBUG_1" (Screen 6 "DEBUG_2" added);
//     // 7-char title per the centerX=3.5*(charCount+1) formula -> x=28 (was x=21 for 5-char "DEBUG")
//     // jwc-26-0801-1900 (ARCHIVED): RENAMED "DEBUG_1" -> "LAN-ADMIN_CH" (12 chars); x=46.
//     // jwc-26-0801-2040: RENAMED "LAN-ADMIN_CH" -> "LAN_MY_1" (8 chars); centerX=3.5*(8+1)=31.5,
//     // rounded to x=32 (same rounding precedent as before: "A:Next", 6 chars, 3.5*7=24.5 -> x=25).
//     // jwc-26-0825-1930: RENAMED "LAN_MY_1" -> "NET_MY_1" (front-end display only, same precedent
//     // as NET_ALL above). Same 8-char length, so x=32 is unchanged.
//     health_TitleOld = textsprite.create("NET_MY_1", 0, 8)
//     health_TitleOld.setMaxFontHeight(5)
//     health_TitleOld.setPosition(32, 8)
//     // jwc-26-0825-1930: RENAMED /\
//     health_SubOld = textsprite.create("" + configBotId + "  Ch:" + selectedBotGroupChannel, 0, 1)
//     health_SubOld.setMaxFontHeight(5)
//     // jwc-26-0727-1840: x 100 -> 86 to track the shorter "DEBUG" title (5 chars)
//     // jwc-26-0801-0830: x 86 -> 93 to track "DEBUG_1" (7 chars, +2 over "DEBUG" -> +7px at 3.5px/char)
//     health_SubOld.setPosition(93, 8)
//     // jwc-26-0806-2040: REPLACED "5/6" -> "7/8" (CALIBRATE split from 1 page into 3, so this
//     // page's index shifts 4->6)
//     // jwc-26-0825-1930: REPLACED - counter now from ctrl_CounterText_Fn(), same fix as DRIVE.
//     // ORIGINAL: health_PageNumOld = textsprite.create("7/8", 0, 5)  \/
//     health_PageNumOld = textsprite.create(ctrl_CounterText_Fn(), 0, 5)
//     // jwc-26-0825-1930: REPLACED /\
//     health_PageNumOld.setMaxFontHeight(5)
//     health_PageNumOld.setPosition(151, 8)
//     // === Data rows (6 rows, 12px apart, starting y=22 -> last at y=82) ===
//     health_YPos = 22
//     // Inbound air traffic. This is what currently drives how often the RADIO fiber
//     // re-renders NETWORK_1: once per received packet, with no rate limit.
//     // jwc-26-0825-0230: REPLACED - show EXPECTED alongside observed RX, because radio drops are
//     // otherwise completely invisible: CODAL silently discards a packet when its 4-buffer RX queue
//     // is full (queueRxBuf returns DEVICE_NO_RESOURCES, no counter, no notification), there are no
//     // ACKs or retries, MsgBad counts only malformed headers, and Lag measures scheduler stall.
//     // The shortfall of observed against expected IS the loss rate -- e.g. 30 bots should yield
//     // ~10/s, so seeing 7/s means roughly 30% loss.
//     //
//     // Expected = (LIVE bots) / (bot heartbeat interval in seconds).
//     //
//     // Width: "/s" -> "/<expected>" costs +1 char, paid for by narrowing the rate pad 4 -> 3, so
//     // the row stays exactly 25 chars as before (rates above 999/s are not reachable here).
//     // ORIGINAL:
//     // health_LineStr = "RX " + health_Pad_Fn(rx_Rate_PerSec_Int, 4) + "/s pk" + health_Pad_Fn(rx_Rate_Peak_Int, 4) + " tot" + health_Pad_Fn(rx_Total_Int, 5) \/
//     // jwc-26-0825-1130: REPLACED - denominator now uses health_LiveBots_Count_Int (bots heard from
//     // within NET_STALE_AGE_CYCLES_INT) instead of the raw list length.
//     //
//     // The previous caveat here -- "over-estimates once bots leave, because the scoreboard never
//     // evicts" -- is now OBSOLETE and has been deleted rather than left to mislead: the raw length
//     // counted every bot ever seen this session, including powered-off ones, so switching bots off
//     // made a healthy network read as heavy loss. The list still never evicts (deliberately, so
//     // indices stay stable and a departed bot stays visible), but the STAT no longer counts them.
//     //
//     // Remaining, much narrower caveat: a bot that stops heartbeating takes up to ~5s to drop out
//     // of the denominator, so expected runs briefly high right after a bot is switched off.
//     // ORIGINAL:
//     // let rx_Rate_Expected_Int = Math.round(scoreboard_BotsAll_ArrayListOfText_2D.length / bot_Heartbeat_INTERVAL_SEC_INT) \/
//     let rx_Rate_Expected_Int = Math.round(health_LiveBots_Count_Int / bot_Heartbeat_INTERVAL_SEC_INT)
//     health_LineStr = "RX " + health_Pad_Fn(rx_Rate_PerSec_Int, 3) + "/" + health_Pad_Fn(rx_Rate_Expected_Int, 2) + " pk" + health_Pad_Fn(rx_Rate_Peak_Int, 4) + " tot" + health_Pad_Fn(rx_Total_Int, 5)
//     // jwc-26-0825-0230: REPLACED /\
//     // jwc-26-0825-1130: REPLACED - colour by observed-vs-expected (lower is worse) rather than by
//     // absolute rate. The old health_Color_Fn(rx_Rate_PerSec_Int, 20, 40) reddened on HIGH traffic,
//     // which is backwards here: a high RX rate with many bots is healthy, and the thing worth
//     // alerting on is observed falling BELOW expected -- i.e. packets going missing.
//     // ORIGINAL: health_Row_Fn(health_LineStr, health_Color_Fn(rx_Rate_PerSec_Int, 20, 40)) \/
//     health_Row_Fn(health_LineStr, health_ColorLow_Fn(rx_Rate_PerSec_Int, rx_Rate_Expected_Int))
//     // jwc-26-0825-1130: REPLACED /\
//     // Outbound. The drive loop alone emits 20/sec while a D-pad direction is held, and each
//     // send also performs two radio.setGroup() channel switches.
//     health_LineStr = "TX " + health_Pad_Fn(tx_Rate_PerSec_Int, 4) + "/s pk" + health_Pad_Fn(tx_Rate_Peak_Int, 4) + " tot" + health_Pad_Fn(tx_Total_Int, 5)
//     health_Row_Fn(health_LineStr, health_Color_Fn(tx_Rate_PerSec_Int, 25, 40))
//     // Render load and cost. "ms" is last/max for a single render call. NOTE: the "last"
//     // value shown is from the PREVIOUS render, since this render's own duration is not
//     // recorded until health_RenderExit_Fn() runs at the bottom of this function.
//     // jwc-26-0728-1400: REPLACED "Rndr" -> "Render", and added a space AFTER "ms" (not
//     // before it) -- "ms" stays tight against the pk-value on its left (that's the "moved
//     // left" part), but now has a real separator before the "###/###" reading on its right,
//     // which is the side that was actually colliding ("hitting subsequent ###/###").
//     // ORIGINAL (jwc-26-0728-1300): "Rndr" + ... + "ms" + pad(last,3) + "/" + pad(max,3)
//     // jwc-26-0728-1600: REPLACED - trimmed 4 chars (dropped "/s"; rate/peak pad 4->3) after
//     // an on-device photo showed the WHOLE screen clipping on both edges: LAN_MY_1_ROW_WIDTH_INT
//     // had grown to 29 (this row's natural length) but was never re-validated against the
//     // 160px screen -- the very first DEBUG screenshot (before any renames) proved 26 chars
//     // renders fully visible at this same x=81 anchor, so 29 was always going to overflow.
//     // rate/peak realistically never exceed 2 digits in testing; pad(_,3) still allows 3. \/
//     // ORIGINAL: pad(rate,4) + "/s pk" + pad(peak,4) + "ms " + ...
//     // jwc-26-0825-1130: REPLACED - label "Render" -> "Draw". Plainer word for the same thing
//     // (screen redraws), and 2 chars shorter on a row already tight against the 25-char budget
//     // (see the jwc-26-0728-1600 note about every row clipping when the width crept to 29).
//     // Deliberately NOT renamed to "CPU": this counts redraws, which are dirty-checked on purpose
//     // (jwc 26-0713), so a low value usually means the anti-lag optimisation is working. The
//     // CPU-health stat is the row formerly labelled "Lag" below.
//     // ORIGINAL: health_LineStr = "Render" + health_Pad_Fn(render_Rate_PerSec_Int, 3) + ... \/
//     health_LineStr = "Draw" + health_Pad_Fn(render_Rate_PerSec_Int, 3) + " pk" + health_Pad_Fn(render_Rate_Peak_Int, 3) + "ms " + health_Pad_Fn(render_Ms_Last_Int, 3) + "/" + health_Pad_Fn(render_Ms_Max_Int, 3)
//     // jwc-26-0825-1130: REPLACED /\
//     // jwc-26-0728-1600: REPLACED /\
//     // jwc-26-0728-1400: REPLACED /\
//     // jwc-26-0727-1840: RECALIBRATED thresholds against the first real on-device reading. \/
//     // ORIGINAL (guesses): rate (5, 10) and ms (30, 60).
//     // Measured reality: a single render costs 200-223ms -- 3-4x my original "red" bar, so
//     // the old numbers were useless. Recalibrated against what actually matters:
//     //   ms   -> warn 50 / bad 100. The game loop ticks every 50ms, so any render longer
//     //           than that already drops frames; 100ms+ means two frames lost per render.
//     //   rate -> warn 3 / bad 5. At ~220ms each, even 5 renders/sec is >100% CPU.
//     // EXPECT ms to stay RED after the L1 fix: L1 cuts how OFTEN we render, not how much
//     // each render costs. Red here is now an honest standing signal that per-render cost
//     // (destroy-all + rebuild ~11 text sprites, ~20ms each) is still unaddressed.
//     health_Row_Fn(health_LineStr, health_WorstColor_Fn(health_Color_Fn(render_Rate_Peak_Int, 3, 5), health_Color_Fn(render_Ms_Max_Int, 50, 100)))
//     // jwc-26-0727-1840: RECALIBRATED /\
//     // jwc-26-0728-1000: REPLACED - "Ovl" row -> live heartbeat-gap row. \/
//     // ORIGINAL: "Ovl" (render_Overlap_Int) + "Sprt" + "Bots"
//     // WHY: render_Overlap_Int is now KNOWN structurally dead -- MakeCode fibers are
//     // cooperative and no render path contains a yield point, so render-vs-render overlap
//     // is mechanically impossible and this reading was always going to be 0 (confirmed:
//     // 0 over 5+ minutes under load). The row it occupied is more useful as a LIVE
//     // liveness indicator instead: seconds since the independent heartbeat timer (a SEPARATE
//     // 3s interval, unrelated to any transition) last actually ran. During normal operation
//     // this should sit in the 0-3s range; if it starts climbing while you can still read
//     // this screen, that's a live warning the scheduler is degrading BEFORE a hard freeze,
//     // which the transition marker alone could never show you.
//     // jwc-26-0728-1400: REPLACED "Hb" -> "Heart" (more immediately readable as "heartbeat").
//     // ORIGINAL: "Hb" + ...
//     // jwc-26-0728-1600: REPLACED - trimmed 3 chars (gap pad 4->3; double-space -> single
//     // before Sprt/Bots) -- same edge-clip fix as the Render row above; see that comment. \/
//     // ORIGINAL: pad(gapSeconds,4) + "s  Sprt" + ... + "  Bots" + ...
//     health_LineStr = "Heart" + health_Pad_Fn(Math.floor((control.millis() - heartbeat_LastMs_Int) / 1000), 3) + "s Sprt" + health_Pad_Fn(health_SpriteCount_Int, 3) + " Bots" + health_Pad_Fn(scoreboard_BotsAll_ArrayListOfText_2D.length, 3)
//     // jwc-26-0728-1600: REPLACED /\
//     health_Row_Fn(health_LineStr, health_WorstColor_Fn(health_Color_Fn(Math.floor((control.millis() - heartbeat_LastMs_Int) / 1000), 4, 9), health_Color_Fn(health_SpriteCount_Int, 20, 30)))
//     // jwc-26-0728-1400: REPLACED /\
//     // jwc-26-0728-1800: REPLACED "Gap" -> "Lag", now live+peak like RX/TX, plus an
//     // excess-over-100ms percentage. Bad/Idle moved off this row entirely: MsgBad now lives
//     // on the Ch row below (jwc-26-0728-1900; briefly the Rx: row first); Idle (dead bots)
//     // was dropped -- it was a network-quality signal, not tied to the scheduler-stall
//     // investigation this row exists for. \/
//     // ORIGINAL (jwc-26-0728-1300, verbatim):
//     // // Gap = freeze precursor. Bad = malformed headers. Idle = bot rows gone quiet.
//     // health_LineStr = "Gap " + pad(tick_Gap_Max_Ms_Int,4) + "ms Bad" + pad(rx_Bad_Int,3) + " Idle" + pad(health_Stale_Count_Int,3)
//     // health_Row_Fn(health_LineStr, health_WorstColor_Fn(health_Color_Fn(tick_Gap_Max_Ms_Int,200,400), health_Color_Fn(rx_Bad_Int,1,5)))
//     //
//     // The percentage is deliberately EXCESS-only, not a raw ratio: this tick can't fire
//     // sooner than 100ms (see the 100ms handler), so the raw gap has a natural floor around
//     // 100 even when perfectly healthy -- a raw Gap/100 ratio would read ~100% at baseline,
//     // which reads as "at capacity" when nothing is wrong. (Gap-100)/100*100 simplifies
//     // algebraically to just (Gap-100), so no division needed: 0% at baseline, growing only
//     // when the fiber falls behind its normal cadence. Math.max(0, ...) guards a slim gap
//     // reading (e.g. 99ms from ordinary clock jitter) from showing a negative percentage.
//     // jwc-26-0825-1130: REPLACED - label "Lag" -> "CPU". This row measures whether the 100ms
//     // scheduler tick is being starved, which IS this device's CPU-health stat -- the direct
//     // counterpart to the bot's "CPU 20/20 pk52ms" row (the bot expresses it as a rate, this as a
//     // gap; same underlying question: is the main loop keeping up?). Giving both devices the same
//     // headline name means a teacher reads one concept, not two.
//     //
//     // NOTE the "Render" row is deliberately NOT the one renamed to CPU, despite looking like the
//     // obvious candidate: it counts REDRAWS, and redraws are dirty-checked on purpose (jwc
//     // 26-0713), so a LOW render rate usually means the anti-lag optimisation is working, not that
//     // anything is wrong. Labelling that CPU would invite reading low-as-bad, exactly backwards.
//     //
//     // Also disambiguates: "Lag" was doing double duty, since mod_LastGetAllMsg on the Mod pages
//     // shows an unrelated "Lag:<n>ms" (the Ask-ALL round-trip). That one keeps the name; now only
//     // one thing in the UI is called Lag.
//     // Width unchanged -- "CPU" and "Lag" are both 3 chars, so the 25-char row budget is unaffected.
//     // ORIGINAL: health_LineStr = "Lag" + health_Pad_Fn(tick_Gap_Last_Ms_Int, 3) + ... \/
//     // jwc-26-0825-1130: REPLACED (spacing) - added a space after "CPU". The old label butted
//     // straight against the value, so a 3-digit gap rendered as "CPU999/..." with no separator.
//     // The previous label "Lag" had the same flaw but hid it: gaps are usually 2 digits, so the
//     // pad supplied a leading space and the collision only appeared once the value hit 3 digits --
//     // i.e. exactly when the reading matters most. Row is 19 chars worst case, inside the 25 cap.
//     // ORIGINAL: health_LineStr = "CPU" + health_Pad_Fn(tick_Gap_Last_Ms_Int, 3) + ... \/
//     health_LineStr = "CPU " + health_Pad_Fn(tick_Gap_Last_Ms_Int, 3) + "/" + health_Pad_Fn(tick_Gap_Max_Ms_Int, 4) + "ms " + health_Pad_Fn(Math.max(0, tick_Gap_Last_Ms_Int - 100), 3) + "%"
//     // jwc-26-0825-1130: REPLACED /\
//     // jwc-26-0825-1130: REPLACED /\
//     health_Row_Fn(health_LineStr, health_WorstColor_Fn(health_Color_Fn(tick_Gap_Last_Ms_Int, 200, 400), health_Color_Fn(tick_Gap_Max_Ms_Int, 200, 400)))
//     // jwc-26-0728-1800: REPLACED /\
//     // jwc-26-0727-1840: NEW rows -- radio-group state, uptime, and last raw packet. \/
//     // Ch = the channel drive/config commands are sent on, over the channel telemetry is
//     // received on. The controller flips groups constantly (sendDriveCommand does
//     // setGroup(botCh) -> send -> setGroup(NDM), i.e. 40 switches/sec while driving), so a
//     // desync here silently kills telemetry: RX falls to 0 while everything else looks fine.
//     // Mismatch between Ch's left value and the bot's actual channel = commands go nowhere.
//     health_Mins = Math.floor(health_Uptime_Sec_Int / 60)
//     health_Secs = health_Uptime_Sec_Int % 60
//     // jwc-26-0728-1300: REPLACED "Grp" -> "Ch " (kept the 3-char width so nothing downstream
//     // reflows) -- "Ch" (channel) is more immediately readable than "Grp" (group). \/
//     // ORIGINAL: "Grp" + ...
//     // jwc-26-0728-1900: REPLACED - append MsgBad here (row 7) instead of on the Rx: row (row
//     // 8) below -- corrects the row placement per user clarification (counting the whole
//     // screen: 1=title, 2-8=data rows, 9=Crash, 10=nav). \/
//     // ORIGINAL: health_LineStr = "Ch " + health_Pad_Fn(selectedBotGroupChannel, 4) + "/" + health_Pad_Fn(network_GroupChannel_NetworkDeviceManager_Base0_Int, 3) + "  Up" + health_Pad_Fn(health_Mins, 3) + ":" + (health_Secs < 10 ? "0" : "") + health_Secs
//     //           health_Row_Fn(health_LineStr, 1)
//     // jwc-26-0728-1530: REPLACED - spell out "MsgBad" in full instead of abbreviating to "Bd"
//     // (the user's literal wording). To make room, trimmed 4 chars elsewhere in this SAME row
//     // rather than letting it grow further past the already-used 26-char exception: "Ch "->"Ch"
//     // (-1, the pad's own leading space still separates it), selectedBotGroupChannel pad 4->3
//     // (-1, safe: its sibling network_Group value caps at 255, 3 digits, so 3 is the realistic
//     // max here too), "  Up"->" Up" (-1), health_Mins pad 3->2 (-1, safe for realistic uptimes;
//     // only overflows past 99 minutes without a Menu:Reset, which is rare and self-correcting).
//     // Net: "Bd"(2) -> "MsgBad"(6) is +4, exactly offset by the -4 trimmed, landing back at the
//     // same 26-char total as before (the file's established one-row exception ceiling). \/
//     // ORIGINAL (jwc-26-0728-1900):
//     // health_LineStr = "Ch " + health_Pad_Fn(selectedBotGroupChannel, 4) + "/" + health_Pad_Fn(network_GroupChannel_NetworkDeviceManager_Base0_Int, 3) + "  Up" + health_Pad_Fn(health_Mins, 3) + ":" + (health_Secs < 10 ? "0" : "") + health_Secs + " Bd" + health_Pad_Fn(rx_Bad_Int, 2)
//     // jwc-26-0801-0830: REPLACED - the 26-char version above was STILL rendering clipped on both
//     // sides on real hardware (the "exception ceiling" wasn't actually safe for this row).
//     // Dropped "Up" (-2) and swapped ":" -> "." with both mins/secs zero-padded to 2 digits
//     // (clock-style "03.07" instead of "Up 3:07"), landing at 24 chars -- under the normal
//     // 25-char row width, no exception needed anymore. \/
//     // ORIGINAL (jwc-26-0728-1530):
//     // health_LineStr = "Ch" + health_Pad_Fn(selectedBotGroupChannel, 3) + "/" + health_Pad_Fn(network_GroupChannel_NetworkDeviceManager_Base0_Int, 3) + " Up" + health_Pad_Fn(health_Mins, 2) + ":" + (health_Secs < 10 ? "0" : "") + health_Secs + " MsgBad" + health_Pad_Fn(rx_Bad_Int, 2)
//     health_LineStr = "Ch" + health_Pad_Fn(selectedBotGroupChannel, 3) + "/" + health_Pad_Fn(network_GroupChannel_NetworkDeviceManager_Base0_Int, 3) + " " + (health_Mins < 10 ? "0" : "") + health_Mins + "." + (health_Secs < 10 ? "0" : "") + health_Secs + " MsgBad" + health_Pad_Fn(rx_Bad_Int, 2)
//     health_Row_Fn(health_LineStr, health_Color_Fn(rx_Bad_Int, 1, 5))
//     // jwc-26-0801-0830: REPLACED /\
//     // jwc-26-0728-1530: REPLACED /\
//     // jwc-26-0728-1900: REPLACED /\
//     // jwc-26-0728-1300: REPLACED /\
//     // Last raw packet received, of ANY type (captured before the GET_BACK:/telemetry split --
//     // jwc-26-0801-1300 renamed from "DAT:" -- so config read-backs show here too). radio.sendString
//     // jwc-26-0811-0830: REPLACED "caps at 18 chars" -> 19 (see full trace 2 comment-blocks below).
//     // ORIGINAL: caps at 18 chars so it always fits. \/
//     // caps at 19 chars so it always fits.
//     // jwc-26-0811-0830: REPLACED /\
//     // Shown RED when nothing has ever arrived -- that points at channel/group, not at load.
//     // jwc-26-0811-0830: REPLACED - "the radio string cap is 18 chars" was wrong. Traced to a real
//     // pxt-common-packages bug (MAX_PAYLOAD_LENGTH miscalculated as -2 instead of -1) that capped
//     // sendString at 18 chars; fixed upstream 2023-05-27 (pxt-common-packages#1448). Confirmed on
//     // current master: MAX_PAYLOAD_LENGTH-1 = 19. Both this target (pxt-arcade) and the bot's
//     // (pxt-microbit) pull the same shared radio.ts, so 19 applies to both ends of this link. Full
//     // trace: 11h-README-KEYNOTES-Level_03-26-0808-0950.md, 26-0811-0830 entry.
//     // ORIGINAL: substr(0,18) guards the layout: the radio string cap is 18 chars, but a malformed
//     // or future longer packet would otherwise push this row off both edges of the screen. \/
//     // substr(0,19) guards the layout: the real radio string cap is 19 chars, but a malformed or
//     // future longer packet would otherwise push this row off both edges of the screen.
//     // jwc-26-0811-0830: REPLACED /\
//     // jwc-26-0728-1900: REPLACED - MsgBad moved to the Ch row (row 7) above; this row is back
//     // to just the raw packet, as it was before jwc-26-0728-1800 briefly added MsgBad here. \/
//     // ORIGINAL (jwc-26-0728-1800):
//     // health_LineStr = "Rx:" + (rx_LastMsg_Str == "" ? "(none yet)" : rx_LastMsg_Str.substr(0, 18)) + " Bd" + health_Pad_Fn(rx_Bad_Int, 2)
//     // health_Row_Fn(health_LineStr, health_WorstColor_Fn(rx_LastMsg_Str == "" ? 2 : 1, health_Color_Fn(rx_Bad_Int, 1, 5)))
//     // jwc-26-0811-0830: REPLACED - substr cap 18 -> 19 (see comment block above).
//     // ORIGINAL: rx_LastMsg_Str.substr(0, 18) \/
//     health_LineStr = "Rx:" + (rx_LastMsg_Str == "" ? "(none yet)" : rx_LastMsg_Str.substr(0, 19))
//     // jwc-26-0811-0830: REPLACED /\
//     health_Row_Fn(health_LineStr, rx_LastMsg_Str == "" ? 2 : 1)
//     // jwc-26-0728-1900: REPLACED /\
//     // jwc-26-0727-1840: NEW /\
//     // === Nav ===
//     // jwc-26-0727-1840: REPLACED - nav row 1 was "Menu:Reset  <firmware version>". \/
//     // jwc-26-0728-0700: now shows the flight-recorder crash status instead. Build verification
//     // no longer needs an on-screen stamp (confirmed via GitHub download + the micro:bit's
//     // flashing LED during copy instead), which freed this row for the more urgent signal:
//     // whether a page transition has ever killed the device this session.
//     // "Crash:-  #:0" (white) = clean. "Crash:4>5 #:2" (red) = died switching page 4->5,
//     // twice total (crash_Count_Int survives resets via flash; this session logged the
//     // most recent one's from>to in crash_LastDeathTransition_Int, session-only).
//     // jwc-26-0728-1300: REPLACED "n:" -> "#:" (reads more clearly as "count of"). \/
//     // ORIGINAL: ... + "  n:" + crash_Count_Int
//     health_LineStr = "Crash:" + (crash_LastDeathTransition_Int >= 0 ? "" + (Math.floor(crash_LastDeathTransition_Int / 10) + 1) + ">" + (crash_LastDeathTransition_Int % 10 + 1) : "-") + "  #:" + crash_Count_Int
//     // jwc-26-0728-1300: REPLACED /\
//     // jwc-26-0728-1600: REPLACED - left-justify, same reasoning as the data rows above:
//     // right-pad the (length-variable, since crash_Count_Int can grow) string to a fixed
//     // width, then center at a fixed x calibrated for that width, using this file's own
//     // validated left-anchor formula (centerX = 3.5*(charCount+1), from the title-row
//     // calibration -- 5/7/9-char titles sit at x=21/28/35). Width 18 comfortably covers the
//     // realistic max ("Crash:4>5  #:99" = 16 chars) with a couple chars of margin. \/
//     // ORIGINAL: netMy_Nav1 = textsprite.create(health_LineStr, 0, ...)
//     //           netMy_Nav1.setPosition(86, 104)
//     netMy_Nav1 = textsprite.create(health_PadRight_Fn(health_LineStr, 18), 0, crash_Count_Int > 0 ? 2 : 13)
//     netMy_Nav1.setMaxFontHeight(5)
//     // jwc-26-0728-1700: REPLACED 67 -> 60 (1 char/~7px further left) -- on-device photo
//     // showed this row still sitting ~1 char right of true left-justified. Likely cause:
//     // this string carries several TRAILING SPACES from health_PadRight_Fn, and a bitmap
//     // font's space glyph can advance narrower than a letter glyph, so the padded string's
//     // true rendered width is slightly less than the 7px/char estimate assumed -- shifting
//     // the actual (narrower) visual left edge further right than the formula predicted.
//     // ORIGINAL: netMy_Nav1.setPosition(67, 104)
//     netMy_Nav1.setPosition(60, 104)
//     // jwc-26-0728-1700: REPLACED /\
//     // jwc-26-0728-1600: REPLACED /\
//     // jwc-26-0728-1900: NEW - version number moved onto THIS row (9), right-justified,
//     // alongside Crash. \/
//     // jwc-26-0728-2000: REPLACED - on-device photo showed the version number cropped on the
//     // RIGHT edge. Root cause: the left-pad-to-8-chars approach assumed the 2 padding SPACE
//     // chars cost the same ~3.5px/char half-width as a real letter (giving x=148), but this
//     // file already knows space glyphs render narrower than letter glyphs (see the Crash row's
//     // own 67->60 correction) -- so the padding pushed the center, and with it the visible
//     // text's right edge, further right than intended, off the 160px screen. Fix: drop the
//     // padding entirely. "v0.7.x" is exactly 6 characters -- the SAME length as "B:Prev",
//     // this file's only other validated right-justified string, already confirmed to render
//     // fully on-screen at x=141 on every nav row. Reuse that exact proven anchor instead of
//     // deriving a new one. (If a future version string grows past 6 chars, expect another
//     // empirical nudge from the next screenshot -- same iterative process used throughout.) \/
//     // ORIGINAL (jwc-26-0728-1900):
//     // health_LineStr = _system_Github_VER_STRING
//     // while (health_LineStr.length < 8) {
//     //     health_LineStr = " " + health_LineStr
//     // }
//     // netMy_Ver = textsprite.create(health_LineStr, 0, 13)
//     // netMy_Ver.setMaxFontHeight(5)
//     // netMy_Ver.setPosition(148, 104)
//     health_VerOld = textsprite.create(_system_Github_VER_STRING, 0, 13)
//     health_VerOld.setMaxFontHeight(5)
//     health_VerOld.setPosition(141, 104)
//     // jwc-26-0728-2000: REPLACED /\
//     // jwc-26-0728-1900: NEW /\
//     // jwc-26-0728-1900: NEW /\
//     // jwc-26-0728-1400: REPLACED - split into three sprites on the same row: A flush-left,
//     // B flush-right (x-values derived the same way as the other 4 screens' identical
//     // split -- see renderPage_Drive), and the firmware version re-added in the MIDDLE.
//     // It was pulled off DEBUG entirely back in jwc-26-0727-1840 in favor of the Crash
//     // status on nav row 1; this puts it back, just relocated to the free middle slot of
//     // row 2 instead of competing with Crash for row 1's width. \/
//     // ORIGINAL: netMy_Nav2 = textsprite.create("A:Next  B:Prev", 0, 13)
//     //           netMy_Nav2.setPosition(86, 113)
//     netMy_Nav2 = textsprite.create("A:Next", 0, 13)
//     netMy_Nav2.setMaxFontHeight(5)
//     netMy_Nav2.setPosition(25, 113)
//     // jwc-26-0728-1900: REPLACED - middle slot was the version number (now moved to row 9,
//     // right-justified, above); this row's free middle slot now shows a hint that Menu resets
//     // this page's stats, restoring the "Menu:Reset" hint DEBUG had before jwc-26-0727-1840
//     // repurposed nav row 1 for the Crash status. \/
//     // ORIGINAL: netMy_VerMid = textsprite.create(_system_Github_VER_STRING, 0, 13)
//     //           netMy_VerMid.setMaxFontHeight(5)
//     //           netMy_VerMid.setPosition(80, 113)
//     health_MenuResetOld = textsprite.create("MENU:Reset", 0, 13)
//     health_MenuResetOld.setMaxFontHeight(5)
//     health_MenuResetOld.setPosition(80, 113)
//     // jwc-26-0728-1900: REPLACED /\
//     netMy_Nav2B = textsprite.create("B:Prev", 0, 13)
//     netMy_Nav2B.setMaxFontHeight(5)
//     netMy_Nav2B.setPosition(141, 113)
//     // jwc-26-0728-1400: REPLACED /\
//     health_RenderExit_Fn()
// }
// jwc-26-0827-0650: ARCHIVED /\
// jwc-26-0727-1840: NEW /\
// jwc-26-0801-1130: REPLACED - left-justified (was centered), added "#### " sequence-number
// prefix per row, added the "msgs ####" total-count badge, moved the down arrow. See details
// on each change inline below. \/
// jwc-26-0801-1200: REPLACED - kept left-justified rows and the "#### " sequence-number prefix
// from 1130, but reverted the row count (5 -> 6), arrow positions (both centered at x=80, up on
// row2/y=20, down on the bottom nav row/y=113), and moved the "msgs ####" badge off the title
// row onto row2 (right-justified, sharing it with the up-arrow). See details inline below. \/
// jwc-26-0801-1240 (ARCHIVED): REPLACED - natural ascending order (oldest top/newest bottom,
// reverting the brief 1230 newest-first attempt), with an auto-follow sticky BOOLEAN FLAG that
// 4 separate button handlers each had to set/clear correctly. Left/Right now jump to the
// first/last entry; nav-row tips text updated (further condensed again at 1350).
// jwc-26-0801-1440: REPLACED - retired that flag. The view now auto-follows the newest entries
// purely by comparing the current scrollOffset against netMy_LastKnownMaxScroll_Int (the max
// as of the PREVIOUS render) -- a single condition in renderPage_NetMy itself decides
// follow-vs-freeze, instead of 4 button handlers each independently managing a shared flag. \/
// jwc-26-0801-0830: NEW - DEBUG_2 (page idx 5): scrollable log of received network strings, one
// per row, format "## msg-text" where ## = the message's char length. Fed by
// netMy_MsgLog_ArrayOfText (appended to in radio.onReceivedString, capped at
// netMy_MsgLog_MAX_INT entries). This function itself is only called on page entry and by
// the 500ms timer -- never from the radio handler -- for the same reason documented on
// NETWORK_2/DEBUG_1's periodic-refresh timer (per-packet rendering measured at 200-223ms
// each, which overloads the event queue under real radio load).
// NOTE: uses 6 visible rows, not MAX_CONSOLE_LINES(7) -- the Network/BotList screen's 7th
// row collides with its nav row at y=104 (same MAX_CONSOLE_LINES/LINE_HEIGHT geometry would
// land row 7 at y=104 here too); capping at 6 avoids reproducing that same collision.
// jwc-26-0828-0700: NEW - serial phase trace for renderPage_NetMy. \/
// Five crash reports have said "In render YES NET_MY" without ever saying WHERE in the render. Three
// separate mechanisms have been proposed and fixed (array desync, shared pad buffer, render
// re-entrancy) and the freeze has outlived all of them, so the next step is to stop inferring and
// print the actual last statement reached.
// SERIAL, not flash: serial.writeLine costs no settings-store writes at all, which matters because
// the in-render flash trap was itself becoming a suspect for the climbing peak-gap figures (see
// jwc-26-0828-0620). Unlimited granularity, zero wear, and it survives the freeze because the host
// terminal already has the bytes.
// TO USE: connect the micro:bit over USB, open a serial monitor at 115200, reproduce the freeze.
// The LAST "NETMY:" line printed is the last statement that completed -- the hang is immediately
// after it. Set the flag below to false to silence it once the location is known.
// jwc-26-0828-1830: NEW - BISECTION SWITCH for the NET_MY freeze. \/
// With every fix applied AND all instrumentation disabled (jwc-26-0828-1700), Screen G still
// freezes on load. So the bug is real, it is not my tracing, and it is not any of the three
// defects already fixed. Tracing has repeatedly perturbed the system, so this narrows it by
// REMOVAL instead: each level renders less of the page and returns early.
//   1  title + botId + page counter        (3 sprites)
//   2  + up-arrow + message-count badge
//   3  + the message rows
//   4  + the nav rows
//   9  full render, including the fps strip  <-- normal
// Every level still calls health_RenderExit_Fn before returning, so render_Busy_Bool is always
// cleared and the guard added at jwc-26-0828-0500 cannot be stranded.
// PROCEDURE: set to 1, flash, hammer Health_3 -> NET_MY.
//   still freezes at 1 -> the page CONTENT is irrelevant; the fault is in switchToPage or the
//                         transition path itself, which would be a major narrowing
//   survives at 1      -> raise the level until it returns; the group that reintroduces it is
//                         the culprit, isolated in about 3 flashes
// jwc-26-0828-1040: REPLACED 1 -> 9 (full render) for the G<->F swap experiment. \/
// The swap must be a SINGLE-variable test: the last confirmed-freezing build (ae64fd9) had no
// level switch at all, so the swap at full render differs from it by exactly one thing -- the
// tier order. Running the swap at level 1 would change two variables at once and make a
// "no freeze" result unreadable. The level-1 bisection is DEFERRED, not abandoned: the switch
// stays in place, and dropping this back to 1 resumes it once the swap has an answer.
// ORIGINAL: let netMy_RenderLevel_Int = 1
// jwc-26-0828-1130: RETIRED - unreferenced after the rebuild (no trace calls, no bisection
// early-exits in the new render).
// ORIGINAL: let netMy_RenderLevel_Int = 9
// jwc-26-0828-1040: REPLACED /\
// jwc-26-0828-1830: NEW /\
// jwc-26-0828-1130: RETIRED - unreferenced after the rebuild (no trace calls, no bisection
// early-exits in the new render).
// ORIGINAL: let netMy_TraceOn_Bool = false
// jwc-26-0828-1200: REPLACED - trace now records a NUMERIC phase to FLASH, not just console text. \/
// The console.log route (jwc-26-0828-0900) still shows nothing on the user's monitor: the boot
// banner "=== CONTROLLER BOOT ===" never appeared even on a build that definitely contains it. So
// console output cannot be relied on, and the trace has to survive the freeze by itself.
// Flash is the only channel that does. It is affordable HERE for two specific reasons:
//   1. The trap is exonerated as a cause of the stalls -- peak gap read 1279ms with it DISARMED,
//      the highest figure recorded, so the writes are not what produces the lag (jwc-26-0828-1030).
//   2. NET_MY's dirty check keys on scrollOffset|msgTotalCount|logLength. On the failing runs RX is
//      0 and nothing scrolls, so none of those change and the render early-returns on nearly every
//      1500ms tick. Renders are RARE in exactly the scenario being debugged -- roughly one on entry.
// Phase numbers are the same 01..09 already used in the labels, so the console text and the flash
// value cannot drift apart.
// On boot, "crashPhase" is the last phase REACHED. The hang is immediately after it.
// jwc-26-0828-1130: RETIRED netMy_Trace_Fn -- the rebuilt render has no trace calls. \/
// It wrote crashPhase to flash on every call (15 writes per render at its peak), which was
// suspected of causing freezes itself and disproven at jwc-26-0828-1700. Kept archived rather
// than deleted: if the rebuilt page ever needs phase tracing again, this is the shape to use --
// but prefer a zero-flash channel next time.
// ORIGINAL:
// function netMy_Trace_Fn (phaseNumArg: number, phaseArg: string) {
//     if (netMy_TraceOn_Bool) {
//         console.log("NETMY: " + phaseArg + "  t=" + control.millis())
//     }
//     if (crash_InRenderTrap_Kind_Str != "") {
//         health_WriteNumber_Fn("crashPhase", phaseNumArg)
//     }
// }
// jwc-26-0828-1130: RETIRED /\n// jwc-26-0828-1200: REPLACED /\
// jwc-26-0828-1130: REPLACED renderPage_NetMy wholesale -- rebuilt on proven tech. \/
// WHY: the swap experiment (jwc-26-0828-1040) showed the freeze FOLLOWS THE PAGE, not its position
// and not its predecessor -- NET_MY froze 3 of 4 times at position F entering from Health_2.
// Meanwhile Health_1/2/3 re-render fully every 1500ms through health_Header_Fn + health_Row_Fn and
// have NEVER frozen once. NET_MY was the only page carrying novel machinery -- scroll offset with
// follow logic, up/down arrows, a sequence badge, a parallel seq array, a dirty check, hand-rolled
// title sprites -- and the only page that freezes. So stop instrumenting it and rebuild it in the
// idiom that demonstrably works. This is both the workaround the user asked for and a clean
// experiment: if it STILL freezes, the page CONTENT is exonerated outright and only the entry path
// itself remains.
// The ENTIRE previous implementation is archived verbatim below, per the standing convention.
// ORIGINAL (verbatim):
// function renderPage_NetMy () {
//     // jwc-26-0827-1530: NEW - dirty check. Skip the whole render when nothing on this page has
//     // changed since it was last drawn. \/
//     // WHY THIS PAGE AND NOT THE OTHERS: its content is genuinely STATIC between events -- the log
//     // only changes when a message arrives or the user scrolls. Every other timer-rendered page
//     // shows something that ticks every second (NET_ALL's Ago column, Health_1/2's rates and
//     // uptime, Health_3's RunLoop strip), so a dirty check there would almost never skip and would
//     // just add overhead. The Mod pages cannot use one at all: their 1000ms timer EXISTS to blink.
//     // WHY IT MATTERS HERE: this is the page every identifiable freeze has been entering
//     // (26-0826 "8>9" x2, 26-0827 "11>1"), and the 1500ms timer was redrawing all ~15 sprites
//     // regardless of need. Fewer renders is proportionally less exposure -- and a straight
//     // performance win either way. Same pattern DRIVE already uses (lastDriveRenderKey_Str) and
//     // the bot uses per row (bot_OLED_ShowSmallRow_IfChanged_Func).
//     // KEY COMPOSITION: scroll offset (user scrolled), all-time message count (a message arrived),
//     // and log length (the log was cleared). Between them these cover every way the drawn content
//     // can differ. The title/sub fields are fixed while the page is showing -- changing the channel
//     // requires leaving the page, which invalidates the key on re-entry (see switchToPage).
//     let debug2Key_Str = "" + netMy_ScrollOffset_Int + "|" + netMy_MsgTotalCount_Int_QuestGlobal + "|" + netMy_MsgLog_ArrayOfText.length
//     if (debug2Key_Str == netMy_LastRenderKey_Str) {
//         return
//     }
//     // jwc-26-0827-1530: NEW /\
//     // jwc-26-0828-0500: NEW - refuse to start if another render is already in flight. \/
//     // The guard added at jwc-26-0828-0110 sat on the 1500ms timer, which covered exactly ONE of the
//     // seven callers of this function. The other six -- five button handlers (up/down/left/right/
//     // menu) and switchToPage -- were unguarded, and those are the MORE likely direction: a render
//     // measures ~340ms against a 1500ms tick, so a refresh is in flight roughly 23% of the time and
//     // a button press during one collides. Checking here covers every caller at once.
//     // WHY SKIPPING IS SAFE ON THIS PAGE: NET_MY is on the 1500ms refresh timer, so a dropped render
//     // repaints within 1.5s. The scroll offset a button handler already updated is untouched -- only
//     // the repaint is deferred, never the state change.
//     // Placed AFTER the dirty-check return above and BEFORE health_RenderEnter_Fn, so a skip never
//     // sets render_Busy_Bool and therefore cannot strand it.
//     if (render_Busy_Bool) {
//         render_Skipped_Int += 1
//         return
//     }
//     // jwc-26-0828-0500: NEW /\
//     health_RenderEnter_Fn()
//     netMy_Trace_Fn(1, "01 render enter")
//     scene.setBackgroundColor(15)
//     sprites.destroyAllSpritesOfKind(SpriteKind.Text)
//     netMy_Trace_Fn(2, "02 sprites cleared")
//     // === Title bar ===
//     // jwc-26-0801-1900 (ARCHIVED): RENAMED "DEBUG_2" -> "LAN-YOUR_CH" (11 chars); x=42.
//     // jwc-26-0801-2040: RENAMED "LAN-YOUR_CH" -> "LAN_MY_2" (8 chars); centerX=3.5*(8+1)=31.5,
//     // rounded to x=32 (same as LAN_MY_1 -- both titles are now the same length).
//     // jwc-26-0825-1930: RENAMED "LAN_MY_2" -> "NET_MY_2" (front-end display only, same precedent
//     // as NET_ALL/NET_MY_1 above). Same 8-char length, x unchanged.
//     // jwc-26-0827-0740: RENAMED "NET_MY_2" -> "NET_MY" (front-end display only, same precedent as
//     // every rename above -- the internal lan_My_2_* identifiers and renderPage_NetMy are
//     // deliberately untouched). \/
//     // WHY: the "_2" only ever meant "the second of the NET_MY pair". NET_MY_1 was retired at
//     // jwc-26-0827-0650 (split into Health_1/2/3), so there is no _1 for this to be the second of
//     // any more -- a bare "NET_MY" is now the honest name.
//     // x RECALCULATED, not left alone: 8 chars -> 6 chars, and this file's centering formula for
//     // this font is 3.5*(len+1), so centerX goes 3.5*9=31.5 (rounded 32) -> 3.5*7=24.5 (rounded
//     // 25), same .5-rounds-up precedent as "A:Next". Leaving x=32 would have shifted the shorter
//     // title visibly right of centre -- exactly the class of stale-position bug the archived
//     // comments above this line were written to catch.
//     // ORIGINAL: netMy_Title = textsprite.create("NET_MY_2", 0, 8)  ... setPosition(32, 8)
//     netMy_Title = textsprite.create("NET_MY", 0, 8)
//     netMy_Title.setMaxFontHeight(5)
//     netMy_Title.setPosition(25, 8)
//     // jwc-26-0827-0740: RENAMED /\
//     // jwc-26-0801-1200: REVERTED - "msgs ####" moved off the title row onto row2 (y=20, next to
//     // the up-arrow, right-justified -- see below) so the original "configBotId  Ch:X" sub-text
//     // can stay here. Archiving the 1130 attempt. \/
//     // jwc-26-0801-1130 (ARCHIVED): netMy_Sub = textsprite.create("msgs " + health_Pad_Fn(netMy_MsgTotalCount_Int_QuestGlobal, 4), 0, 1)
//     //                               netMy_Sub.setPosition(93, 8)
//     netMy_Sub = textsprite.create("" + configBotId + "  Ch:" + selectedBotGroupChannel, 0, 1)
//     netMy_Sub.setMaxFontHeight(5)
//     netMy_Sub.setPosition(93, 8)
//     // jwc-26-0801-1200: REVERTED /\
//     // jwc-26-0806-2040: REPLACED "6/6" -> "8/8" (CALIBRATE split from 1 page into 3, so this
//     // page's index shifts 5->7)
//     // jwc-26-0825-1930: REPLACED - counter now from ctrl_CounterText_Fn(), same fix as DRIVE.
//     // ORIGINAL: netMy_PageNum = textsprite.create("8/8", 0, 5)  \/
//     netMy_PageNum = textsprite.create(ctrl_CounterText_Fn(), 0, 5)
//     // jwc-26-0825-1930: REPLACED /\
//     netMy_PageNum.setMaxFontHeight(5)
//     netMy_PageNum.setPosition(151, 8)
//     if (netMy_RenderLevel_Int <= 1) { netMy_LastRenderKey_Str = "" + netMy_ScrollOffset_Int + "|" + netMy_MsgTotalCount_Int_QuestGlobal + "|" + netMy_MsgLog_ArrayOfText.length; health_RenderExit_Fn(); return }
//     // === Scrollable message rows ===
//     // jwc-26-0801-1200: REVERTED - up-arrow back to centered x=80 (down-arrow is now also
//     // centered, on the bottom nav row -- see below). Archiving the 1130 left-margin attempt. \/
//     // jwc-26-0801-1130 (ARCHIVED): netMy_UpArrow.setPosition(2, 20)
//     if (netMy_ScrollOffset_Int > 0) {
//         netMy_UpArrow = textsprite.create("^", 0, 7)
//         netMy_UpArrow.setMaxFontHeight(8)
//         netMy_UpArrow.setPosition(80, 20)
//     }
//     // jwc-26-0801-1200: REVERTED /\
//     // jwc-26-0801-1200 (ARCHIVED): NEW - "msgs ####" running-total badge, right-justified,
//     // sharing row2 (y=20) with the up-arrow.
//     // jwc-26-0801-1900 (ARCHIVED): REPLACED - "msgs ####" (total ever received) -> "[#### - ####]"
//     // (oldest/newest retained sequence numbers). Right edge was 124+1.75*9=139.75 (old), then
//     // 139.75-1.75*13=117 (13-char bracketed version).
//     // jwc-26-0802-0300: REPLACED - dropped the brackets: "[#### - ####]" -> "#### - ####" (11
//     // chars). Right-edge-preserving: centerX=139.75-1.75*11=120.5, rounded to x=121 (same
//     // rounding precedent as before: "A:Next" 24.5->25). Left edge 121-19.25=101.75, still clears
//     // the up-arrow's right edge (~83) by 18.75px. \/
//     // ORIGINAL: netMy_MsgBadge = textsprite.create("msgs " + health_Pad_Fn(netMy_MsgTotalCount_Int_QuestGlobal, 4), 0, 1)
//     //           netMy_MsgBadge.setPosition(124, 20)
//     // jwc-26-0827-2330: REPLACED - snapshot both parallel arrays ONCE, then read only the copies. \/
//     // THE SCREEN G FREEZE. Confirmed by the crash report of 26-0827: "DIED on NET_MY / resident",
//     // "In render YES NET_MY", "overlaps 0", "Sprt14 Up26s", "RX2 TX0 Bots2".
//     //
//     // netMy_MsgLog_ArrayOfText and netMy_MsgSeqNum_ArrayOfNum are two SEPARATE arrays kept in step
//     // by radio.onReceivedString, which pushes to both and -- once the log is full -- trims both with
//     // removeAt(0). That handler is a different fiber from this render. It is NOT a render, so it
//     // never increments render_Overlap_Int: "overlaps 0" rules out render-vs-render collisions but
//     // says nothing about the radio handler landing in the middle of this function.
//     //
//     // Two places read the two arrays across separate statements, and a trim in between desynced them:
//     //   - here: netMy_SeqCount was captured, then used to index [netMy_SeqCount - 1] afterwards
//     //   - below: two independent .slice() calls, which could return DIFFERENT lengths
//     // Either way an index went out of range and yielded undefined, which was then handed to
//     // health_Pad_Fn / health_PadZero_Fn as a `number`. MakeCode's static TypeScript uses unboxed
//     // numbers, so that is a null dereference -- a panic, not a caught error. The render never
//     // returns, which is exactly what "In render YES" recorded.
//     //
//     // WHY IT ONLY STARTED RECENTLY: the trim branch only runs once the log reaches its 40-message
//     // cap. At the observed 2 msg/s that is ~20s after boot -- and the device died at Up26s, six
//     // seconds later. Before the log fills there is no removeAt, so no desync window exists at all.
//     // A low message rate is enough; this never needed a traffic storm.
//     //
//     // THE FIX: take one local copy of each array up front and derive everything below from the
//     // copies, clamped to the shorter of the two. Locals cannot be mutated by the radio fiber, so
//     // every subsequent index is in range by construction. If a trim does land between the two
//     // snapshots the clamp simply drops one row for a single frame -- invisible, and safe.
//     let netMy_LogSnap_ArrayOfText = netMy_MsgLog_ArrayOfText.slice(0, netMy_MsgLog_ArrayOfText.length)
//     let netMy_SeqSnap_ArrayOfNum = netMy_MsgSeqNum_ArrayOfNum.slice(0, netMy_MsgSeqNum_ArrayOfNum.length)
//     let netMy_PairCount_Int = Math.min(netMy_LogSnap_ArrayOfText.length, netMy_SeqSnap_ArrayOfNum.length)
//     netMy_Trace_Fn(3, "03 snapshot log=" + netMy_LogSnap_ArrayOfText.length + " seq=" + netMy_SeqSnap_ArrayOfNum.length + " pair=" + netMy_PairCount_Int)
//     // ORIGINAL: let netMy_SeqCount = netMy_MsgSeqNum_ArrayOfNum.length
//     // ORIGINAL: netMy_MsgBadge = textsprite.create(
//     // ORIGINAL:     netMy_SeqCount == 0
//     // ORIGINAL:         ? "0000 - 0000"
//     // ORIGINAL:         : health_PadZero_Fn(netMy_MsgSeqNum_ArrayOfNum[0], 4) + " - " + health_PadZero_Fn(netMy_MsgSeqNum_ArrayOfNum[netMy_SeqCount - 1], 4),
//     // ORIGINAL:     0, 1)
//     let netMy_SeqCount = netMy_PairCount_Int
//     netMy_MsgBadge = textsprite.create(
//         netMy_SeqCount == 0
//             ? "0000 - 0000"
//             : health_PadZero_Fn(netMy_SeqSnap_ArrayOfNum[0], 4) + " - " + health_PadZero_Fn(netMy_SeqSnap_ArrayOfNum[netMy_SeqCount - 1], 4),
//         0, 1)
//     // jwc-26-0827-2330: REPLACED /\
//     netMy_MsgBadge.setMaxFontHeight(5)
//     netMy_MsgBadge.setPosition(121, 20)
//     if (netMy_RenderLevel_Int <= 2) { netMy_LastRenderKey_Str = "" + netMy_ScrollOffset_Int + "|" + netMy_MsgTotalCount_Int_QuestGlobal + "|" + netMy_MsgLog_ArrayOfText.length; health_RenderExit_Fn(); return }
//     netMy_Trace_Fn(4, "04 badge drawn")
//     // jwc-26-0802-0300: REPLACED /\
//     netMy_YPos = 32
//     // jwc-26-0801-1200: REVERTED - back to 6 visible rows; the down-arrow now lives on the
//     // bottom nav row instead of needing its own row-slot at y=92. Archiving the 1130 attempt. \/
//     // jwc-26-0801-1130 (ARCHIVED): let netMy_VisibleMax = 5
//     let netMy_VisibleMax = 6
//     // jwc-26-0801-1200: REVERTED /\
//     // jwc-26-0801-1230 (ARCHIVED): REPLACED - newest-first (descending) display; superseded below.
//     // jwc-26-0801-1240 (ARCHIVED): REVERTED - ascending list + auto-follow via a sticky boolean
//     // flag that 4 separate button handlers had to each set/clear correctly -- replaced below.
//     // jwc-26-0801-1440: REPLACED - single-condition version: compare the CURRENT scrollOffset
//     // against netMy_LastKnownMaxScroll_Int (the max as of the PREVIOUS render). If it's already
//     // >= that old max, the view was showing the newest row last time, so keep following: re-pin
//     // to the fresh max. Otherwise (view is short of the old max -- i.e. paused in history),
//     // leave scrollOffset untouched. This is the ONLY place that decides follow-vs-freeze; the
//     // button handlers below no longer need to set any flag themselves. \/
//     // jwc-26-0827-2330: REPLACED - count from the clamped snapshot, not the live array. \/
//     // Using the live array here would reintroduce the desync this render is being hardened against:
//     // the scroll math below, the two slices, and the row loop must all agree on ONE length, and it
//     // has to be a length that is still valid when the rows are actually indexed.
//     // ORIGINAL: let netMy_Total = netMy_MsgLog_ArrayOfText.length
//     let netMy_Total = netMy_PairCount_Int
//     // jwc-26-0827-2330: REPLACED /\
//     let netMy_MaxScroll = Math.max(0, netMy_Total - netMy_VisibleMax)
//     if (netMy_ScrollOffset_Int >= netMy_LastKnownMaxScroll_Int) {
//         netMy_ScrollOffset_Int = netMy_MaxScroll
//     }
//     netMy_LastKnownMaxScroll_Int = netMy_MaxScroll
//     // jwc-26-0801-1440: REPLACED /\
//     // jwc-26-0827-2330: REPLACED - slice the immutable snapshots, not the live arrays. \/
//     // These two statements were the primary crash site. Slicing the LIVE arrays meant a radio trim
//     // landing between these two lines produced slices of different lengths, and the row loop below
//     // (bounded by the first, indexing the second) then read past the end of netMy_VisibleSeqs.
//     // Slicing the local copies makes the two lengths agree by construction.
//     // ORIGINAL: let netMy_Visible = netMy_MsgLog_ArrayOfText.slice(netMy_ScrollOffset_Int, netMy_ScrollOffset_Int + netMy_VisibleMax)
//     // ORIGINAL: let netMy_VisibleSeqs = netMy_MsgSeqNum_ArrayOfNum.slice(netMy_ScrollOffset_Int, netMy_ScrollOffset_Int + netMy_VisibleMax)
//     let netMy_Visible = netMy_LogSnap_ArrayOfText.slice(netMy_ScrollOffset_Int, netMy_ScrollOffset_Int + netMy_VisibleMax)
//     let netMy_VisibleSeqs = netMy_SeqSnap_ArrayOfNum.slice(netMy_ScrollOffset_Int, netMy_ScrollOffset_Int + netMy_VisibleMax)
//     // jwc-26-0827-2330: REPLACED /\
//     // jwc-26-0801-1130 (ARCHIVED): REPLACED - left-justified (was centered at x=81) using a
//     // fixed-width right-pad + "centerX = 3.5*(width+1)" anchor -- WRONG for this font size, see
//     // the 1400 correction below. Also added the "#### " sequence-number prefix
//     // (netMy_VisibleSeqs, this message's all-time ordinal, not its position in the capped
//     // array) ahead of the existing "## " char-length field, which is still correct and unchanged.
//     // Message text budget: fixed width 20 - prefix "#### ## " (8 chars) = 12 chars shown. \/
//     // ORIGINAL:
//     // for (let debug2Msg of netMy_Visible) {
//     //     netMy_Row = textsprite.create(health_Pad_Fn(debug2Msg.length, 2) + " " + debug2Msg.substr(0, 20), 0, 1)
//     //     netMy_Row.setMaxFontHeight(8)
//     //     netMy_Row.setPosition(81, netMy_YPos)
//     //     netMy_YPos += LINE_HEIGHT
//     // }
//     // jwc-26-0801-1320 (ARCHIVED): REPLACED - widened the message-text field from 12 -> 19 chars;
//     // width math below (27) is still correct and unchanged, only the position formula was wrong.
//     // jwc-26-0801-1400: REPLACED - "centerX = 3.5*(width+1)" was calibrated for the SMALLER
//     // title-bar font (setMaxFontHeight(5), ~3.5px/char); netMy_Row uses setMaxFontHeight(8),
//     // this file's bigger row-content font, which this file's own LAN_MY_1_ROW_WIDTH_INT comments
//     // measure at ~6px/char -- a different font, different per-char width, so that formula put
//     // the sprite far too far right (centerX=98 for width 27), pushing most of the text off the
//     // right edge instead of left-justifying it. Fixed x=81 is this file's own PROVEN anchor for
//     // this exact font size (health_RowSpr uses it; also matches this function's pre-1130 original).
//     // At 27 chars x ~6px/char, the right edge lands at ~162px -- 2px past this file's own
//     // proven-safe ~26-char boundary at this anchor (see LAN_MY_1_ROW_WIDTH_INT's 29->25 history) --
//     // accepted per explicit choice to keep the full 19-char message text. \/
//     // ORIGINAL (jwc-26-0801-1320): let netMy_RowWidth = 20 [then changed to 27]
//     // jwc-26-0827-1500: REPLACED 27 -> 25, bringing this page in line with LAN_MY_1_ROW_WIDTH_INT,
//     // the value every other row-based page uses. \/
//     // WHY NOW: 27 chars at this font is ~162px on a 160px screen -- the sprite is wider than the
//     // display. This file's own history says 26 is the proven-safe ceiling at the x=81 anchor
//     // (LAN_MY_1 was cut 29 -> 25 at jwc-26-0728-1600 after a photo showed EVERY row clipping), and
//     // the 27 here was knowingly accepted at jwc-26-0801-1400 to keep 19 chars of message text.
//     // The crash evidence has since changed the balance. Every logged freeze whose transition can
//     // still be identified was entering a render of THIS function:
//     //     8>9  (x2) = 7 -> 8   NET_MY_1 -> NET_MY_2   -> renderPage_NetMy
//     //     11>1      = 9 -> 10  Health_3 -> NET_MY     -> renderPage_NetMy   (26-0827)
//     // and this is the ONLY page in the file drawing a sprite wider than the screen.
//     // HONEST CAVEAT: this is not proof. The 26-0728 symptom was visual clipping, not a hang, and
//     // I argued from that yesterday that width was unlikely to be the freeze. That argument was
//     // weak -- "someone once noticed clipping" is not evidence that an oversized sprite is safe. It
//     // is now the best-supported change available and it is nearly free, so it is worth making
//     // regardless of whether it proves to be the cause.
//     // Message text shrinks 19 -> 17 chars: the prefix is seq(4) + " " + len(2) + " " = 8, so
//     // 25 - 8 = 17. The full text remains readable on NET_ALL and in the serial log.
//     // ORIGINAL: let netMy_RowWidth = 27 ... .substr(0, 19)
//     // jwc-26-0827-1620: REPLACED - dropped the message-LENGTH field, restoring full-length message
//     // text and putting the rows back at the left edge. \/
//     // TWO PROBLEMS FIXED AT ONCE, both created by the 1500 narrowing 27 -> 25:
//     //   (a) the message field had to shrink 19 -> 17, truncating the longest messages;
//     //   (b) the rows visibly shifted ~1 char RIGHT. That is geometry, not a typo: the sprite is
//     //       CENTRED at x=81, so a narrower string moves BOTH edges inward. 27ch (~162px) spanned
//     //       0..162; 25ch (~150px) spans 6..156.
//     // Dropping the 2-digit length field plus its space frees 3 columns:
//     //     was: seq(4) + " " + len(2) + " " + msg(17) = 25
//     //     now: seq(4) + " " +                msg(20) = 25
//     // The message field is now 20, and the radio wire limit is 19 chars (see the 11k keynotes:
//     // "exactly 19 chars, the wire limit, zero headroom"), so a full message ALWAYS fits with a
//     // column to spare -- better than the original 19, and truncation becomes impossible.
//     // That also makes the length field redundant: it was mainly useful for spotting WHEN text was
//     // being cut off, which can no longer happen.
//     // x 81 -> 75 restores the left edge: 25ch ~= 150px, centred at 75 spans 0..150, the same left
//     // edge the old 27ch row had, and now with a 10px margin on the right instead of hanging 2px
//     // off the screen.
//     // ORIGINAL: ... + health_Pad_Fn(..., 2) + " " + ....substr(0, 17)   with setPosition(81, ...)
//     let netMy_RowWidth = 25
//     // jwc-26-0827-2330: REPLACED - bound the loop by BOTH slices, not just the one being iterated. \/
//     // The snapshots above should already guarantee equal lengths, so this is defence in depth: the
//     // loop's bound came from netMy_Visible while its body also indexes netMy_VisibleSeqs, and that
//     // mismatch is what turned a desync into an undefined read and a panic. Deriving the bound from
//     // the shorter of the two makes the body's indexes in-range no matter what else changes here.
//     // ORIGINAL: for (let netMy_Idx = 0; netMy_Idx <= netMy_Visible.length - 1; netMy_Idx++) {
//     let netMy_RowCount_Int = Math.min(netMy_Visible.length, netMy_VisibleSeqs.length)
//     netMy_Trace_Fn(5, "05 loop start rows=" + netMy_RowCount_Int + " off=" + netMy_ScrollOffset_Int)
//     for (let netMy_Idx = 0; netMy_Idx <= netMy_RowCount_Int - 1; netMy_Idx++) {
//     // jwc-26-0827-2330: REPLACED /\
//         let netMy_RowText = health_Pad_Fn(netMy_VisibleSeqs[netMy_Idx], 4) + " " + netMy_Visible[netMy_Idx].substr(0, 20)
//     // jwc-26-0827-1500: REPLACED /\
//         netMy_Row = textsprite.create(health_PadRight_Fn(netMy_RowText, netMy_RowWidth), 0, 1)
//         netMy_Row.setMaxFontHeight(8)
//         // jwc-26-0801-1130 (ARCHIVED): netMy_Row.setPosition(3.5 * (netMy_RowWidth + 1), netMy_YPos)
//         // jwc-26-0827-1620: REPLACED x 81 -> 75. See the row-text note above: the sprite is CENTRED,
//         // so the 25-char row (~150px) at x=81 sat 6px right of where the old 27-char row began. 75
//         // puts the left edge back at 0 with a 10px right margin. ORIGINAL: setPosition(81, ...)
//         // jwc-26-0827-1630: REPLACED x 75 -> 81, giving the rows a left margin. \/
//         // The seq field is already 4 wide (health_Pad_Fn(...,4)), so a 3-digit number renders as
//         // " 599" and LOOKS indented, but once the counter passes 999 that leading space is gone
//         // and the digits sit flush against the frame. At x=75 the row spans 0..150, so 4-digit
//         // rows would start at pixel 0 -- touching the edge. x=81 spans 6..156: a 6px left margin
//         // that survives the 4-digit case, still 4px clear on the right.
//         // ORIGINAL: netMy_Row.setPosition(75, netMy_YPos)
//         netMy_Row.setPosition(81, netMy_YPos)
//         netMy_Trace_Fn(6, "06 row " + netMy_Idx + " placed")
//         // jwc-26-0827-1630: REPLACED /\
//         netMy_YPos += LINE_HEIGHT
//     }
//     netMy_Trace_Fn(7, "07 rows done")
//     if (netMy_RenderLevel_Int <= 3) { netMy_LastRenderKey_Str = "" + netMy_ScrollOffset_Int + "|" + netMy_MsgTotalCount_Int_QuestGlobal + "|" + netMy_MsgLog_ArrayOfText.length; health_RenderExit_Fn(); return }
//     // jwc-26-0801-1400: REPLACED /\
//     // jwc-26-0801-1320: REPLACED /\
//     // jwc-26-0801-1130: REPLACED /\
//     // jwc-26-0801-1240: REMOVED - netMy_MaxScroll is now computed once, earlier in this function
//     // (needed there first for the auto-follow pin); reused here instead of redeclaring.
//     // jwc-26-0801-1130 (ARCHIVED, now redundant): let netMy_MaxScroll = Math.max(0, netMy_MsgLog_ArrayOfText.length - netMy_VisibleMax)
//     // jwc-26-0801-1200: REVERTED - down-arrow moved to the bottom nav row (y=113), centered in
//     // the existing gap between "A:Next" (x=25) and "B:Prev" (x=141) -- their midpoint (~83) is
//     // close enough to the standard centered x=80 to reuse directly. This frees the y=92/98
//     // row-slot entirely, back to 6 full message rows. Archiving the 1130 attempt (which itself
//     // replaced an earlier x=80,y=98 squeeze-in between the last row and nav1). \/
//     // jwc-26-0801-1130 (ARCHIVED): netMy_DownArrow.setPosition(2, 92)
//     // PRE-1130 ORIGINAL: netMy_DownArrow.setPosition(80, 98)
//     if (netMy_ScrollOffset_Int < netMy_MaxScroll) {
//         // jwc-26-0827-1650: REPLACED x 80 -> 110. The scroll-down arrow was sitting in EXACTLY the
//         // slot the shared fps readout uses on every other page (80, 113), so one of them had to
//         // move. The fps keeps the centre because its whole value is being in the SAME place on
//         // every screen -- an indicator you can find without reading. \/
//         // x=110 puts the arrow in the larger of the two free gaps (90.5..130.5), spanning
//         // 107..113: 20px clear of the fps on its left, 17px clear of B:Prev on its right.
//         // COST, stated plainly: this breaks the up/down arrow symmetry. The up arrow stays at
//         // x=80 (row 2) because it cannot move right -- the "#### - ####" sequence badge occupies
//         // 102..140 on that row and would collide. So the pair is now 80 above / 110 below.
//         // Judged acceptable: the arrows are secondary affordances (the nav row already spells out
//         // "UDLR:^|v|Top|End", and the badge shows the position numerically), whereas the fps is
//         // the number this whole diagnostic pass exists to surface.
//         // ORIGINAL: netMy_DownArrow.setPosition(80, 113)
//         netMy_DownArrow = textsprite.create("v", 0, 7)
//         netMy_DownArrow.setMaxFontHeight(8)
//         netMy_DownArrow.setPosition(110, 113)
//         netMy_Trace_Fn(71, "71 downarrow placed")
//         // jwc-26-0827-1650: REPLACED /\
//     }
//     // jwc-26-0801-1200: REVERTED /\
//     // === Nav rows (same geometry as DEBUG_1) ===
//     // jwc-26-0801-1240 (ARCHIVED): REPLACED - added L|R:First|Last now that those buttons jump
//     // to the oldest/newest entry; spelled out U|D as "^|v" to match the row2/nav-row arrows.
//     // jwc-26-0801-1350 (ARCHIVED): REPLACED - condensed further: grouped all four direction
//     // buttons under one "UDLR:" prefix, and abbreviated Menu:Clear -> Mnu:Clr.
//     // ORIGINAL (jwc-26-0801-1240): netMy_Nav1 = textsprite.create("L|R:First|Last U|D:^|v Menu:Clear", 0, 13)
//     // PRE-1240 ORIGINAL: netMy_Nav1 = textsprite.create("U|D:Scroll Menu:Clear", 0, 13)
//     // jwc-26-0802-0300: REPLACED - "Mnu:Clr" -> "MENU:Clr" (spelled out in full).
//     netMy_Nav1 = textsprite.create("UDLR:^|v|Top|End MENU:Clr", 0, 13)
//     netMy_Nav1.setMaxFontHeight(5)
//     netMy_Nav1.setPosition(86, 104)
//     netMy_Trace_Fn(72, "72 nav1 placed")
//     // jwc-26-0801-1350: REPLACED /\
//     netMy_Nav2 = textsprite.create("A:Next", 0, 13)
//     netMy_Nav2.setMaxFontHeight(5)
//     netMy_Nav2.setPosition(25, 113)
//     netMy_Trace_Fn(73, "73 nav2 placed")
//     netMy_Nav2B = textsprite.create("B:Prev", 0, 13)
//     netMy_Nav2B.setMaxFontHeight(5)
//     netMy_Nav2B.setPosition(141, 113)
//     if (netMy_RenderLevel_Int <= 4) { netMy_LastRenderKey_Str = "" + netMy_ScrollOffset_Int + "|" + netMy_MsgTotalCount_Int_QuestGlobal + "|" + netMy_MsgLog_ArrayOfText.length; health_RenderExit_Fn(); return }
//     netMy_Trace_Fn(74, "74 nav2B placed")
//     netMy_Trace_Fn(8, "08 nav drawn")
//     // jwc-26-0827-1650: NEW - the same shared fps row the Standard screens and the Health screens
//     // use, so the reading sits in an identical position on every page that carries it. Drawn AFTER
//     // the arrow above, which was moved to x=110 to free this slot.
//     ctrl_RunLoopFps_Row_Fn()
//     health_RenderExit_Fn()
//     netMy_Trace_Fn(9, "09 exit")
//     // jwc-26-0827-1530: NEW - store the key AFTER the render, not before it. \/
//     // The auto-follow logic above can MOVE netMy_ScrollOffset_Int during this render (it
//     // re-pins to the newest entry when the view was already at the bottom). Capturing the key up
//     // front would store a stale offset, so the next call would see a mismatch and redraw an
//     // identical screen once more. Recomputing here records what was actually drawn.
//     netMy_LastRenderKey_Str = "" + netMy_ScrollOffset_Int + "|" + netMy_MsgTotalCount_Int_QuestGlobal + "|" + netMy_MsgLog_ArrayOfText.length
//     // jwc-26-0827-1530: NEW /\
// }
// jwc-26-0828-1130: REPLACED /\
//
// WHAT THE REPLACEMENT DOES, per the user's spec:
//   - TAIL ONLY. The newest NETMY_VISIBLE_ROWS_INT messages, oldest scrolling off the top forever.
//     No scroll offset, no arrows, no follow logic, no history.
//   - PAUSE instead. MENU freezes the view (the 1500ms timer skips the redraw) while messages keep
//     accumulating underneath; MENU again resumes. That covers the real need scrolling served --
//     "hold still so I can read this" -- without any of the machinery.
//   - Sequence numbers DERIVED, not stored: the i-th of n tail rows is total - (n-1-i). Every
//     append increments the counter and a clear zeroes both, so the invariant holds across trims
//     and clears. This retires netMy_MsgSeqNum_ArrayOfNum entirely -- the parallel array whose
//     desync produced a real bug at jwc-26-0827-2330.
//   - ONE atomic snapshot of the log per render, row count clamped to it, so a radio push landing
//     mid-render can at worst mislabel a sequence number for a single frame. It can never produce
//     an out-of-range read.
//   - NO dirty check. The Health pages have none and never freeze; maximal mimicry is the point.
let netMy_Paused_Bool = false
let netMy_ScrollUp_Int = 0   // jwc-26-0829-1320: rows scrolled up from newest (0 = live tail)
let NETMY_VISIBLE_ROWS_INT = 5   // jwc: 6->5 to free a row for the MsgRx/Fps monitor lines
function renderPage_NetMy () {
    // Kept from jwc-26-0828-0500: never start a second render while one is in flight. The measured
    // skip count has always been 0, so this costs nothing, but concurrent renders would still be
    // wrong -- each begins by destroying every text sprite the other is positioning.
    if (render_Busy_Bool) {
        render_Skipped_Int += 1
        return
    }
    health_RenderEnter_Fn()
    scene.setBackgroundColor(15)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    // Title x=25 matches the old NET_MY title exactly. The subtitle slot carries the live/paused
    // state, so pause is visible without spending a body row on it.
    // jwc-26-0828-1220: REPLACED - subtitle x was hardcoded, cropping the label. \/
    // I copied x=14 from Health_2's header, but 14 is the value for a THREE-character subtitle
    // ("Net"). This page's labels are 4 ("Live") and 6 ("PAUSED"), so both sat too far left and
    // clipped against the screen edge -- user-reported. The file's own convention, stated in the
    // Health_2 comment, is centerX = 3.5 * (len + 1):
    //     "Live"   len 4 -> 3.5 * 5 = 17.5 -> 18
    //     "PAUSED" len 6 -> 3.5 * 7 = 24.5 -> 25   (same as Timing/Memory, both 6 chars)
    // ORIGINAL: health_Header_Fn("NET_MY", 25, netMy_Paused_Bool ? "PAUSED" : "Live", 14)
    // jwc-26-0828-1220: REPLACED /\
    // jwc-26-0829-0130: REPLACED - relabel the state to On_Line / Off_Line, per user. \/
    // Pairs with the nav row below, which now reads "^:Off v:On": the subtitle names the state
    // you are IN, the nav names the state each button puts you INTO. Same centerX = 3.5*(len+1)
    // convention as the 26-0828-1220 fix above -- both labels grew, so both x values move or the
    // left edge clips again, which is the exact bug that fix was for:
    //     "On_Line"  len 7 -> 3.5 * 8 = 28
    //     "Off_Line" len 8 -> 3.5 * 9 = 31.5 -> 32
    // ORIGINAL: health_Header_Fn("NET_MY", 25, netMy_Paused_Bool ? "PAUSED" : "Live", netMy_Paused_Bool ? 25 : 18)
    // jwc-26-0829-1320: SCROLLBACK re-added, the safe way (see 11m-README...NetMy_SafeScrollback). \/
    // ONE snapshot, then CLAMP the scroll offset into it BEFORE anything else, so every index below is
    // provably in-bounds and the header subtitle reflects the clamped state. netMy_ScrollUp_Int = rows
    // scrolled up from the newest (0 = live tail). No sentinels; the clamp is the only bound enforcer.
    let netMy_Tail_ArrayOfText = netMy_MsgLog_ArrayOfText.slice(0, netMy_MsgLog_ArrayOfText.length)
    let netMy_TotalNow_Int = netMy_MsgTotalCount_Int_QuestGlobal
    let netMy_Len_Int = netMy_Tail_ArrayOfText.length
    let netMy_Show_Int = Math.min(netMy_Len_Int, NETMY_VISIBLE_ROWS_INT)
    let netMy_MaxScroll_Int = Math.max(0, netMy_Len_Int - NETMY_VISIBLE_ROWS_INT)
    netMy_ScrollUp_Int = Math.max(0, Math.min(netMy_ScrollUp_Int, netMy_MaxScroll_Int))
    // scrolled up = frozen view; keep the legacy flag in sync for any other reader
    netMy_Paused_Bool = netMy_ScrollUp_Int > 0
    // jwc-26-0901-0820: state colour, per user -- On_Line bright-green (7, matches Fps' healthy
    // colour), Off_Line light-gray (11, this palette's closest gray -- no true gray exists here).
    // ORIGINAL: health_Header_Fn("NET_MY", 25, netMy_Paused_Bool ? "Off_Line" : "On_Line", netMy_Paused_Bool ? 32 : 28)
    health_Header_Fn("NET_MY", 25, netMy_Paused_Bool ? "Off_Line" : "On_Line", netMy_Paused_Bool ? 32 : 28, netMy_Paused_Bool ? 11 : 7)
    // jwc-26-0829-1420: scroll position on the 2nd row, right-justified as a RANGE:
    // <first-row-shown>-<last-row-shown>/<total>. Empty log -> "0/0". Right-justified by fixing the
    // right edge (~154) and offsetting the centre by half the string width.
    let netMy_Bot_Int = netMy_TotalNow_Int - netMy_ScrollUp_Int
    let netMy_Pos_Str = netMy_Show_Int == 0 ? "0/0" : ("" + (netMy_Bot_Int - (netMy_Show_Int - 1)) + "-" + netMy_Bot_Int + "/" + netMy_TotalNow_Int)
    let netMy_Pos_Spr = textsprite.create(netMy_Pos_Str, 0, 13)
    netMy_Pos_Spr.setMaxFontHeight(5)
    netMy_Pos_Spr.setPosition(154 - netMy_Pos_Str.length * 2, 17)
    let netMy_FirstIdx_Int = Math.max(0, netMy_Len_Int - netMy_Show_Int - netMy_ScrollUp_Int)
    for (let netMy_Idx = 0; netMy_Idx <= netMy_Show_Int - 1; netMy_Idx++) {
        // Bottom visible row's sequence = total - scrollUp; older rows count down from there.
        let netMy_Seq_Int = netMy_TotalNow_Int - netMy_ScrollUp_Int - (netMy_Show_Int - 1 - netMy_Idx)
        health_Row_Fn(health_Pad_Fn(netMy_Seq_Int, 4) + " " + netMy_Tail_ArrayOfText[netMy_FirstIdx_Int + netMy_Idx].substr(0, 20), 1)
    }
    // jwc-26-0829-1320: SCROLLBACK /\
    // Same three-sprite nav shape and the same coordinates health_NavRow_Fn uses, written out here
    // only because the MENU label is dynamic. Reuses the existing netMy_Nav* handles rather than
    // adding new sprite globals.
    // jwc-26-0830-1940: A:Next folded into the single consolidated nav row below (per user). \/
    // netMy_Nav2 = textsprite.create("A:Next", 0, 13)
    // netMy_Nav2.setMaxFontHeight(5)
    // netMy_Nav2.setPosition(25, 113)
    // jwc-26-0830-0410: load monitor (per user). MsgRx = received msgs/sec (should match the
    // StressTester's Sent). Fps line replaces the bare "N fps": actual, the 50 ceiling, and %.
    // jwc-26-0830-1940: expanded to the shared MsgRx stat row, 3rd-from-last (per user).
    // jwc-26-0901-0710: 1 (white) -> 9 (light-blue), per user -- matches Credits' "QuestX AiBot".
    let netMy_MsgRx_Spr = textsprite.create(netStat_MsgRxRow_Fn(), 0, 9)
    netMy_MsgRx_Spr.setMaxFontHeight(5)
    netMy_MsgRx_Spr.setPosition(80, 88)   // jwc-26-0831-0820: 95 -> 88 (4th-from-last; nav is now 2 rows)
    let netMy_FpsPct_Int = Math.round(runLoop_Rate_Fps_Int * 100 / runLoop_FPS_EXPECTED_INT)
    let netMy_Fps_Spr = textsprite.create("Fps: " + runLoop_Rate_Fps_Int + " (" + runLoop_FPS_EXPECTED_INT + " max) " + netMy_FpsPct_Int + "%", 0, health_ColorLow_Fn(runLoop_Rate_Fps_Int, runLoop_FPS_EXPECTED_INT))
    netMy_Fps_Spr.setMaxFontHeight(5)
    netMy_Fps_Spr.setPosition(80, 97)   // jwc-26-0831-0820: 104 -> 97 (3rd-from-last; nav is now 2 rows)
    // jwc-26-0830-1940: B:Prev folded into the single consolidated nav row below (per user). \/
    // netMy_Nav2B = textsprite.create("B:Prev", 0, 13)
    // netMy_Nav2B.setMaxFontHeight(5)
    // netMy_Nav2B.setPosition(141, 113)
    // jwc-26-0828-1220: REPLACED - advertise all three page actions, not just the MENU one. \/
    // User-designed mapping, and better than the toggle I built: explicit Pause / Continue reads
    // unambiguously (a toggle labelled "MENU:Pause" cannot show you which state you are about to
    // enter), and MENU goes back to Clr, matching the "reset" role MENU already plays on every
    // other page. The Down-button clear was working but undiscoverable -- user found it by
    // accident, which is exactly the argument for putting it on the nav row.
    // 23 chars at font 5 (~80px) centred on x=80, the same screen-centre anchor health_NavRow_Fn
    // uses for its own MENU label, so it cannot clip at either edge.
    // ORIGINAL: netMy_Nav1 = textsprite.create(netMy_Paused_Bool ? "MENU:Run" : "MENU:Pause", 0, 13)
    // jwc-26-0828-1220: REPLACED /\
    // jwc-26-0829-0130: REPLACED - shorter On/Off wording, per user. \/
    // Matches the On_Line / Off_Line subtitle above: nav says where each button takes you, the
    // subtitle says where you are. 19 chars (was 23), still centred on x=80, so it clips even
    // less than before -- no position change needed.
    // ORIGINAL: netMy_Nav1 = textsprite.create("^:Pause v:Cont Menu:Clr", 0, 13)
    // jwc-26-0831-0820: nav back to TWO rows (per user). 2nd-from-last = scroll/jump; last = A/B + clear.
    // MsgRx and Fps shift up one line (see their setPositions above) to make room.
    netMy_Nav1 = textsprite.create("^v:Scroll <:1st >:End", 0, 13)
    netMy_Nav1.setMaxFontHeight(5)
    netMy_Nav1.setPosition(80, 105)
    netMy_Nav2 = textsprite.create("A:Nxt Menu:Clear B:Prv", 0, 13)
    netMy_Nav2.setMaxFontHeight(5)
    netMy_Nav2.setPosition(80, 113)
    health_RenderExit_Fn()
}
// jwc-26-0828-1130: NEW renderPage_NetMy /\
// jwc-26-0518-1920: REPLACED renderBotConfigPage - renamed to renderPage_Mod1, simplified nav
// jwc-26-0518-1920: ORIGINAL \/
// // Render bot configuration page (Page 3+)
// function renderBotConfigPage () {
// // Purple background
// scene.setBackgroundColor(11)
// sprites.destroyAllSpritesOfKind(SpriteKind.Text)
// // Title bar
// titleText = "CONFIG: " + configBotId
// configTitle = textsprite.create(titleText, 0, 1)
// configTitle.setMaxFontHeight(5)
// configTitle.setPosition(80, 8)
// // Page number
// pageNumText = "[" + (currentPage + 1) + "/...]"
// configPageNum2 = textsprite.create(pageNumText, 0, 5)
// configPageNum2.setMaxFontHeight(5)
// configPageNum2.setPosition(145, 8)
// // Display configuration parameters
// yPosConfig = 25
// for (let k = 0; k <= configParam_DisplayNames_ArrayOfText.length - 1; k++) {
// paramLine = "" + configParam_DisplayNames_ArrayOfText[k] + ": " + configParam_Values_Now_ArrayOfNum[k]
// // Highlight selected parameter
// // White (default)
// paramColor = 15
// if (k == selectedParamIndex) {
// paramLine = "> " + paramLine
// // Cyan (selected)
// paramColor = 8
// } else {
// paramLine = "  " + paramLine
// }
// paramText = textsprite.create(paramLine, 0, paramColor)
// paramText.setMaxFontHeight(5)
// paramText.setPosition(80, yPosConfig)
// yPosConfig += 10
// }
// // Debug status row (bottom, above navigation)
// if (debugStatusText != "") {
// // // jwc 26-0123-0630 black font \/ let debugStatus = textsprite.create(debugStatusText, 0, 15)  // White color for better visibility
// // White color for better visibility
// debugStatus = textsprite.create(debugStatusText, 0, 1)
// debugStatus.setMaxFontHeight(5)
// debugStatus.setPosition(80, 102)
// }
// // Navigation text
// configNav = textsprite.create("Up/Dn:Select L/R:Edit A:Send B:Back", 0, 7)
// configNav.setMaxFontHeight(5)
// configNav.setPosition(80, 112)
// }
// jwc-26-0518-1920: ORIGINAL /\
// jwc-26-0519: NEW renderPage_Mod1 with pixel D-pad diagram + split layout
// Colors: Bot-Id=green(7), D-pad=white(1), selected=orange(4), others=cyan(8)
// jwc-26-0530-1000: REPLACED /\
// jwc-26-1115-1000: NEW - helpers for the Mod_1/2/3 'modified / sent' outlines.
// Modified (yellow outline) = Now[i] != Sent[i]; just-sent (green) = JustSaved[i] and not modified.
// The selected body field shows the OLD (last-sent) value while the top-right box shows the new one.
function mod_BodyVal_Fn (idx: number) {
    if (idx == selectedParamIndex) {
        return configParam_Values_Sent_ArrayOfNum[idx]
    }
    return configParam_Values_Now_ArrayOfNum[idx]
}
// Body-field centre (same positions the render functions use; dx=80, dy=52)
function mod_FieldCenterX_Fn (idx: number) {
    if (idx == 0) {
        return 20
    // jwc-26-1115-2200: REPLACED - 22-param indices (Mod_2: 9-12 + turns 13-16; Mod_3: 17-21). The turn fields (5-8,
    // 13-16) are placed by mod_FieldTextCenterX_Fn, not here. ORIGINAL: 60 for 1,7,14,3,9,13; 100 for 2,8,16,4,10,15; 52 for 6,12; 108 for 5,11 \/
    } else if (idx == 1 || idx == 9 || idx == 18 || idx == 3 || idx == 11 || idx == 17) {
        return 60
    } else if (idx == 2 || idx == 10 || idx == 20 || idx == 4 || idx == 12 || idx == 19) {
        return 100
    }
    // jwc-26-1115-2200: REPLACED /\
    return 80
}
function mod_FieldCenterY_Fn (idx: number) {
    if (idx == 0) {
        return 28
    // jwc-26-1115-2200: REPLACED - 22-param indices; turn fields are two stacked lines per side (y = dy-6 = 52 for the L-wheel
    // value, dy+6 = 64 for the R-wheel value). ORIGINAL: 38 for 1,2,7,8,14,16; 78 for 3,4,9,10,13,15; 58 for 5,6,11,12 \/
    } else if (idx == 1 || idx == 2 || idx == 9 || idx == 10 || idx == 18 || idx == 20) {
        return 38
    } else if (idx == 3 || idx == 4 || idx == 11 || idx == 12 || idx == 17 || idx == 19) {
        return 78
    // jwc-26-1115-2300: REPLACED - turn values are one row (y=55, beside the arrow); captions go at y=65. ORIGINAL: 52 for 5,7,13,15; 64 for 6,8,14,16 \/
    } else if (idx >= 5 && idx <= 8 || idx >= 13 && idx <= 16) {
        return 55
    }
    // jwc-26-1115-2300: REPLACED /\
    // jwc-26-1115-2200: REPLACED /\
    return 88  // jwc-26-1115-2000: was 90 -- Inc raised 2px so the Sent message can go back to y=95
}
// Draw yellow (modified) / green (just sent) outlines for every field of the page except the
// selected one (that one keeps its red outline, drawn by the render function afterwards).
function mod_DrawStateOutlines_Fn (firstIdx: number, lastIdx: number) {
    for (let oi = 0; oi <= 21; oi++) {  // jwc-26-1115-2200: was <= 17
        if (oi != 0 && (oi < firstIdx || oi > lastIdx)) {
            continue
        }
        if (oi == selectedParamIndex) {
            continue
        }
        let oColor = 0
        if (configParam_Values_Now_ArrayOfNum[oi] != configParam_Values_Sent_ArrayOfNum[oi]) {
            oColor = 5
        } else if (configParam_JustSaved_ArrayOfBool[oi]) {
            oColor = 7
        }
        if (oColor != 0) {
            let oHalfW = oi == 21 ? 17 : 14  // jwc-26-1115-2200: Inc is idx 21 now (was 17)
            mod_Dpad.drawRect(mod_FieldCenterX_Fn(oi) - oHalfW, mod_FieldCenterY_Fn(oi) - 5, oHalfW * 2, 11, oColor)
        }
    }
}
// Menu:OK - send EVERY modified field of the page (Ch last, since changing it moves the bot to
// another channel), then mark them as sent (green). Marking is optimistic: the SET is fire-and-forget.
function mod_SendOneField_Fn (idx: number) {
    let sName = configParam_FieldNames_Full_ArrayOfText[idx]
    let sVal = configParam_Values_Now_ArrayOfNum[idx]
    sendConfigCommand("SET", sName, sVal)
    if (sName == "groupChanl") {
        selectedBotGroupChannel = sVal
        health_WriteNumber_Fn("botCh", selectedBotGroupChannel)
    }
    configParam_Values_Sent_ArrayOfNum[idx] = sVal
    configParam_JustSaved_ArrayOfBool[idx] = true
    pause(60)
}
function mod_SendDirtyFields_Fn (firstIdx: number, lastIdx: number) {
    if (configBotId == "") {
        mod_LastSentMsg = "No bot selected"
        mod_SentBlank_Ticks_Int = 0  // jwc-26-1115-1300: NEW
        mod_SentShow_Ticks_Int = 68  // jwc-26-1115-1300: NEW
        return
    }
    let sentCount = 0
    for (let si = firstIdx; si <= lastIdx; si++) {
        if (si != 0 && configParam_Values_Now_ArrayOfNum[si] != configParam_Values_Sent_ArrayOfNum[si]) {
            mod_SendOneField_Fn(si)
            sentCount += 1
        }
    }
    if (configParam_Values_Now_ArrayOfNum[0] != configParam_Values_Sent_ArrayOfNum[0]) {
        mod_SendOneField_Fn(0)
        sentCount += 1
    }
    // jwc-26-1115-1300: REPLACED - capitalised/spaced 'Sent: n fields', plus running send number, blank-blink + auto-clear.
    // ORIGINAL: mod_LastSentMsg = "Sent:" + sentCount + " fields"  (then "Sent: n fields #k", now "Sent #k: n fields") \/
    mod_SendCount_Int += 1
    mod_LastSentMsg = "#" + mod_SendCount_Int + " Modded: " + sentCount
    mod_SentBlank_Ticks_Int = 8
    mod_SentShow_Ticks_Int = 0  // jwc-26-1115-1400: REPLACED - no auto-clear; message stays until the next send (was 68 = ~3s)
    // jwc-26-1115-1300: REPLACED /\
}
// Leaving/entering a Mod page: discard unsent edits (revert to the bot's last-known values).
function mod_RevertUnsent_Fn () {
    // jwc-26-1115-1300: NEW - drop any stale 'Sent' message when a Mod page is entered
    mod_LastSentMsg = ""
    mod_SentBlank_Ticks_Int = 0
    mod_SentShow_Ticks_Int = 0
    for (let ri = 0; ri <= 21; ri++) {  // jwc-26-1115-2200: was <= 17
        configParam_Values_Now_ArrayOfNum[ri] = configParam_Values_Sent_ArrayOfNum[ri]
        configParam_JustSaved_ArrayOfBool[ri] = false
    }
}
// jwc-26-1115-1000: NEW /\
// jwc-26-1115-1300: NEW - called every 50ms from the poll loop: ends the blank-blink (re-render shows the new message)
// and auto-clears the message after ~3s.
function mod_SentMsg_Tick_Fn () {
    let tk = ctrl_CurrentKind_Fn()
    let onMod = tk == "calibWhl" || tk == "calibWhlTrbo" || tk == "calibArm"
    let redraw = false
    if (mod_SentBlank_Ticks_Int > 0) {
        mod_SentBlank_Ticks_Int += 0 - 1
        if (mod_SentBlank_Ticks_Int == 0) {
            redraw = true
        }
    }
    if (mod_SentShow_Ticks_Int > 0) {
        mod_SentShow_Ticks_Int += 0 - 1
        if (mod_SentShow_Ticks_Int == 0) {
            mod_LastSentMsg = ""
            redraw = true
        }
    }
    if (redraw && onMod) {
        if (tk == "calibWhl") {
            renderPage_Mod1()
        } else if (tk == "calibWhlTrbo") {
            renderPage_Mod2()
        } else {
            renderPage_Mod3()
        }
    }
}
// jwc-26-1115-1300: NEW /\
// jwc-26-1115-1500: NEW - outline boxes sized to the ACTUAL displayed text (the old fixed 28px boxes were narrower
// than most values, e.g. 'L:-100' or 'Turn_R:100'). ~6px per char (font height 5) + 2px padding each side;
// tweak mod_CharW_Int if boxes look too tight/loose on hardware. Red = selected, yellow = modified,
// green = just sent. Drawn onto mod_Dpad AFTER the page is built (same image the sprite shows). \/
let mod_CharW_Int = 6
// jwc-26-1115-1600: NEW - top-right edit box ('wLTTurn:100' etc.): its text uses the bigger font (height 8, ~6px/char)
// and the old fixed 50px red rectangle at x=133 was too short for long values (and a long value centred
// at 133 would also run off the 160px screen). Now the text is RIGHT-anchored at x=158 and the red
// rectangle grows/shrinks with the text. Tweak mod_CharW8_Int if it looks too tight/loose. \/
let mod_CharW8_Int = 6
// jwc-26-1115-1800: NEW - y of the top-right edit box: row 3 (y=27, the row the 'Sent' label used to occupy). Was row 2 (y=18). \/
let mod_EditBoxY_Int = 26  // jwc-26-1115-1900: was 27 (box height also 14 -> 12) so it clears the top body fields
// jwc-26-1115-1800: NEW /\
function mod_EditBoxLen_Fn () {
    return ("" + configParam_FieldNames_Mini_ArrayOfText[selectedParamIndex] + ":" + configParam_Values_Now_ArrayOfNum[selectedParamIndex]).length
}
function mod_EditBoxWidth_Fn () {
    return mod_EditBoxLen_Fn() * mod_CharW8_Int + 4
}
function mod_EditBoxCenterX_Fn () {
    return 158 - mod_EditBoxWidth_Fn() / 2
}
// jwc-26-1115-1600: NEW /\
// jwc-26-1115-2300: NEW - 'L' / 'R' wheel captions under the two value slots on each side of the D-pad (Mod_1 + Mod_2). \/
function mod_DrawTurnCaptions_Fn () {
    let capX = [17, 47, 113, 143]
    let capT = ["L", "R", "L", "R"]
    for (let ci = 0; ci <= 3; ci++) {
        let capSpr = textsprite.create(capT[ci], 0, 11)
        capSpr.setMaxFontHeight(5)
        capSpr.setPosition(capX[ci], 66)
    }
}
// jwc-26-1115-2300: NEW /\
function mod_FieldText_Fn (idx: number) {
    let fv = mod_BodyVal_Fn(idx)
    if (idx == 0) {
        return "Ch:" + fv
    // jwc-26-1115-2200: REPLACED - 22-param indices. Turn fields (5-8 wheel, 13-16 turbo) show 'L:'/'R:' (which WHEEL)
    // with their signed value; the left/right TURN command is given by the side of the D-pad they sit on.
    // ORIGINAL: 'Tn_L:' for 5,11; 'Tn_R:' for 6,12; 'Inc:' for 17; rev '-' for 3,4,9,10 \/
    } else if (idx == 21) {
        return "Inc:" + fv
    // jwc-26-1115-2300: REPLACED - turn fields now show just the value; the 'L' / 'R' wheel caption sits UNDER the pair
    // (mod_DrawTurnCaptions_Fn). ORIGINAL: "L:" + fv for 5,7,13,15; "R:" + fv for 6,8,14,16 \/
    } else if (idx >= 5 && idx <= 8 || idx >= 13 && idx <= 16) {
        return "" + fv
    // jwc-26-1115-2300: REPLACED /\
    } else if (idx == 3 || idx == 4 || idx == 11 || idx == 12) {
        return (idx == 3 || idx == 11 ? "L:" : "R:") + (fv > 0 ? "-" : "") + fv
    }
    return (idx == 1 || idx == 9 || idx == 17 || idx == 18 ? "L:" : "R:") + fv
    // jwc-26-1115-2200: REPLACED /\
}
// Centre x of a field's text. Turn fields are anchored OUTWARD from the arrows (inner edge 17px from
// the D-pad centre) so they never overlap the arrowheads, whatever the value's width.
function mod_FieldTextCenterX_Fn (idx: number) {
    let tl = mod_FieldText_Fn(idx).length
    // jwc-26-1115-2200: REPLACED - left-turn block (idx 5,6 / 13,14) right-aligned at x=62, right-turn block
    // (7,8 / 15,16) left-aligned from x=98, clear of the outward-pointing arrowheads (tips at 67 / 93).
    // ORIGINAL: if (idx == 6 || idx == 12) { return 80 - 17 - tl * mod_CharW_Int / 2 } else if (idx == 5 || idx == 11) { return 80 + 17 + tl * mod_CharW_Int / 2 } \/
    // jwc-26-1115-2300: REPLACED - side-by-side layout: each side has two fixed 30px slots (value above its L / R caption).
    // Left-turn side (arrow pointing left): L slot centre x=17, R slot x=47 (inner edge 62). Right-turn side:
    // L slot x=113, R slot x=143 (inner edge 98). Values are centred in their slot. ORIGINAL (stacked, right/left-aligned):
    // if (5,6,13,14) { return 62 - tl * mod_CharW_Int / 2 } else if (7,8,15,16) { return 98 + tl * mod_CharW_Int / 2 } \/
    if (idx == 5 || idx == 13) {
        return 17
    } else if (idx == 6 || idx == 14) {
        return 47
    } else if (idx == 7 || idx == 15) {
        return 113
    } else if (idx == 8 || idx == 16) {
        return 143
    }
    // jwc-26-1115-2300: REPLACED /\
    // jwc-26-1115-2200: REPLACED /\
    return mod_FieldCenterX_Fn(idx)
}
function mod_DrawFieldBoxes_Fn (firstIdx: number, lastIdx: number) {
    for (let bi = 0; bi <= 21; bi++) {  // jwc-26-1115-2200: was <= 17
        if (bi != 0 && (bi < firstIdx || bi > lastIdx)) {
            continue
        }
        let bColor = 0
        if (bi == selectedParamIndex) {
            bColor = 2
        } else if (configParam_Values_Now_ArrayOfNum[bi] != configParam_Values_Sent_ArrayOfNum[bi]) {
            bColor = 5
        } else if (configParam_JustSaved_ArrayOfBool[bi]) {
            bColor = 7
        }
        if (bColor != 0) {
            let bw = mod_FieldText_Fn(bi).length * mod_CharW_Int + 4
            mod_Dpad.drawRect(mod_FieldTextCenterX_Fn(bi) - bw / 2, mod_FieldCenterY_Fn(bi) - 5, bw, 11, bColor)
        }
    }
}
// jwc-26-1115-1500: NEW /\
function renderPage_Mod1 () {
    // jwc-26-0727-1840: NEW measure-only instrumentation (does not alter behavior)
    health_RenderEnter_Fn()
    scene.setBackgroundColor(15)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    // === Title bar: "CONFIG:" white, Bot-Id GREEN ===
    // jwc-26-0521-1050: REPLACED title "CONFIG:" → "PROGRAM:" \/
    // let mod_Label = textsprite.create("CONFIG:", 0, 1)
    // jwc-26-0521-1050: REPLACED /\
    // jwc-26-0521-1200: REPLACED title color 1→8(blue); mod_BotId x:81→87; [2/3]→2/3 x:145→151 \/
    // let mod_Label = textsprite.create("PROGRAM:", 0, 1)
    // let mod_BotId ... setPosition(81, 8)
    // configPageNum2 = textsprite.create("[2/3]", 0, 5) ... setPosition(145, 8)
    // jwc-26-0521-1200: REPLACED /\
    // jwc-26-0521-1300: REPLACED "PROGRAM:" → "PROGRAM" (remove colon) \/
    // let mod_Label = textsprite.create("PROGRAM:", 0, 8)
    // jwc-26-0521-1300: REPLACED /\
    // jwc-26-0524-0700: REPLACED mod_Label x:34→28 (match NETWORK; same 7-char title, align left-edge) \/
    // PRIOR: mod_Label.setPosition(34, 8)
    // jwc-26-0727-1840: RENAMED "PROGRAM" -> "CALIBRATE"; x 28 -> 35 for the 9-char title
    // jwc-26-0806-2040: REPLACED - CALIBRATE split into 3 pages, each with its own title
    // ("CAL_WHL"/"CAL_TRBO"/"CAL_ARM", 7-8 chars); x follows this file's centerX =
    // 3.5*(charCount+1) convention (7 chars -> 28). ORIGINAL:
    // mod_Label = textsprite.create("CALIBRATE", 0, 8) ... setPosition(35, 8) \/
    // jwc-26-0807-2100: REPLACED - reverted to the original 2-row header footprint (title +
    // botId/Ch + pageNum together on row 1, editBox back at its original 133,18); the only
    // structural addition versus the true original is the row-2 subtitle, left-justified, plus
    // mod_SentLabel nudged down 9px (18->27) so it doesn't sit under the subtitle when a "Sent:"
    // confirmation is showing. This UNDOES the intermediate 4-row header from the jwc-26-0807
    // pass immediately before this one (title+pageNum/subtitle/botId+Ch/sentLabel+editBox on 4
    // separate rows, with botId+Ch moved to y=26 and editBox to y=35) -- that version was never
    // flashed; archiving it here since it's being fully replaced, not just tweaked. ORIGINAL
    // (the jwc-26-0807 4-row version, itself REPLACED from "CAL_WHL" -> "Calibrate_1"):
    // mod_Label = textsprite.create("Calibrate_1", 0, 8)
    // mod_Label.setMaxFontHeight(5)
    // mod_Label.setPosition(42, 8)
    // configPageNum2 = textsprite.create("3/8", 0, 5)
    // configPageNum2.setMaxFontHeight(5)
    // configPageNum2.setPosition(151, 8)
    // mod_Subtitle = textsprite.create("Servo_Wheel", 0, 6)
    // mod_Subtitle.setMaxFontHeight(5)
    // mod_Subtitle.setPosition(42, 17)
    // mod_BotId = textsprite.create("" + configBotId + " Ch:" + selectedBotGroupChannel, 0, 1)
    // mod_BotId.setMaxFontHeight(5)
    // mod_BotId.setPosition(100, 26)
    // if (mod_LastSentMsg != "") {
    //     mod_SentLabel = textsprite.create(mod_LastSentMsg, 0, 5)
    //     mod_SentLabel.setMaxFontHeight(5)
    //     mod_SentLabel.setPosition(42, 35)
    // }
    // s = selectedParamIndex
    // selColor = 4
    // let editColor = mod_BlinkOn ? 4 : 6
    // mod_EditBox = textsprite.create("" + configParam_FieldNames_Mini_ArrayOfText[s] + ":" + configParam_Values_Now_ArrayOfNum[s], 0, editColor)
    // mod_EditBox.setMaxFontHeight(8)
    // mod_EditBox.setPosition(133, 35)
    // (that block's own predecessor, "CAL_WHL" 7-char title, x=28, botId/pageNum/editBox all on
    // their original y=8/18 rows, no subtitle -- see the still-older jwc-26-0806-2040 comment
    // chain above for the "CALIBRATE"/9-char-title history before that) \/
    // jwc-26-0807-2220: REPLACED "Calibrate_1" -> "Mod_1" (5 chars, x=3.5*6=21).
    // ORIGINAL: mod_Label = textsprite.create("Calibrate_1", 0, 8) ... setPosition(42, 8) \/
    mod_Label = textsprite.create("Mod_1", 0, 8)
    mod_Label.setMaxFontHeight(5)
    mod_Label.setPosition(21, 8)
    // jwc-26-0807-2220: REPLACED /\
    mod_BotId = textsprite.create("" + configBotId + " Ch:" + selectedBotGroupChannel, 0, 1)
    mod_BotId.setMaxFontHeight(5)
    mod_BotId.setPosition(100, 8)
    // jwc-26-0825-1930: REPLACED - counter now from ctrl_CounterText_Fn(), same fix as DRIVE.
    // ORIGINAL: configPageNum2 = textsprite.create("3/8", 0, 5)  \/
    configPageNum2 = textsprite.create(ctrl_CounterText_Fn(), 0, 5)
    // jwc-26-0825-1930: REPLACED /\
    configPageNum2.setMaxFontHeight(5)
    configPageNum2.setPosition(151, 8)
    mod_Subtitle = textsprite.create("Servo_Wheel", 0, 6)
    mod_Subtitle.setMaxFontHeight(5)
    mod_Subtitle.setPosition(42, 17)
    // jwc-26-1115-1300: REPLACED - hidden during the ~0.4s blank-blink between consecutive sends. ORIGINAL: if (mod_LastSentMsg != "") { \/
    if (mod_LastSentMsg != "" && mod_SentBlank_Ticks_Int == 0) {
        mod_SentLabel = textsprite.create(mod_LastSentMsg, 0, 5)
        mod_SentLabel.setMaxFontHeight(5)
        // jwc-26-1115-1100: REPLACED - "Sent:..." confirmation moved from row 3 (y=27) to the 3rd row
        // from the bottom (y=95, same row as the bottom-right Lag readout), still left-justified:
        // x = 3.5*(charCount+1) per this file's centerX convention. ORIGINAL: mod_SentLabel.setPosition(42, 27) /
        mod_SentLabel.setPosition(3.5 * (mod_LastSentMsg.length + 1), 95)  // jwc-26-1115-2000: back to y=95 (3rd row from bottom); y=99 collided with the A:Next/B:Prev nav row
        // jwc-26-1115-1100: REPLACED /\
    }
    // jwc-26-0811-0600: NEW - bottom-right, in the gap between the calibration content and the
    // nav rows (y=104/113) -- see mod_LastGetAllMsg's own declaration comment.
    // jwc-26-0811-0700: REPLACED color 5 (yellow) -> 6, matching this codebase's established
    // muted/de-emphasized text convention (same color already used for unselected values
    // elsewhere on these pages), so it reads as a quiet status readout rather than something
    // that competes for attention. ORIGINAL: textsprite.create(mod_LastGetAllMsg, 0, 5) \/
    // jwc-26-0811-0720: REPLACED color 6 (teal, reads as light-blue on hardware) -> 11
    // (desaturated purple-gray) -- Arcade's default palette has no true neutral gray;
    // 11 is the closest/lowest-contrast match. ORIGINAL: textsprite.create(mod_LastGetAllMsg, 0, 6) \/
    if (mod_LastGetAllMsg != "") {
        mod_GetAllLabel = textsprite.create(mod_LastGetAllMsg, 0, 11)
        mod_GetAllLabel.setMaxFontHeight(5)
        mod_GetAllLabel.setPosition(135, 95)
    }
    // jwc-26-0811-0700: REPLACED /\
    // jwc-26-0811-0600: NEW /\
    s = selectedParamIndex
    selColor = 4
    let editColor = mod_BlinkOn ? 4 : 6
    mod_EditBox = textsprite.create("" + configParam_FieldNames_Mini_ArrayOfText[s] + ":" + configParam_Values_Now_ArrayOfNum[s], 0, editColor)
    mod_EditBox.setMaxFontHeight(8)
    // jwc-26-1115-1600: REPLACED - right-anchored, see mod_EditBoxCenterX_Fn. ORIGINAL: mod_EditBox.setPosition(133, 18) \/
    // jwc-26-1115-1800: REPLACED - row 2 -> row 3 (y 18 -> 27, see mod_EditBoxY_Int). ORIGINAL: mod_EditBox.setPosition(mod_EditBoxCenterX_Fn(), 18) \/
    mod_EditBox.setPosition(mod_EditBoxCenterX_Fn(), mod_EditBoxY_Int)
    // jwc-26-0807-2100: REPLACED /\
    // === D-pad diagram (static white, centered) ===
    // jwc-26-0521-1130: REPLACED dy=60 → dy=52 (move diagram up 1 row to avoid nav collision) \/
    // let dy = 60
    // jwc-26-0521-1130: REPLACED /\
    // jwc-26-0728-0700: REPLACED - reuse the same image buffer; see the DRIVE-page dpadImg note
    // (main.ts, renderPage_Drive) for the full rationale. \/
    // ORIGINAL: mod_Dpad = image.create(160, 120)
    if (!mod_Dpad) {
        mod_Dpad = image.create(160, 120)
    } else {
        mod_Dpad.fill(0)
    }
    // jwc-26-0728-0700: REPLACED /\
    // jwc-26-0807-2100: REPLACED - reverted dy back to 52. The immediately-prior jwc-26-0807
    // pass had shifted this to 62 to make room for that pass's 4-row header; since that header
    // is reverted (see the mod_Label block above), dy goes back too -- the 2-row header + subtitle
    // fits within the original footprint without pushing the D-pad down. ORIGINAL: dy = 62 \/
    dx = 80
    dy = 58  // jwc-26-1115-1900: REPLACED - whole D-pad block moved down 6px so the row-3 edit box clears the top body fields. ORIGINAL: dy = 52
    // jwc-26-0807-2100: REPLACED /\
    // White
    dc2 = 1
    // Up arrow
    mod_Dpad.drawLine(dx, dy - 5, dx, dy - 12, dc2)
    mod_Dpad.drawLine(dx, dy - 13, dx - 3, dy - 9, dc2)
    mod_Dpad.drawLine(dx, dy - 13, dx + 3, dy - 9, dc2)
    // Down arrow
    mod_Dpad.drawLine(dx, dy + 5, dx, dy + 12, dc2)
    mod_Dpad.drawLine(dx, dy + 13, dx - 3, dy + 9, dc2)
    mod_Dpad.drawLine(dx, dy + 13, dx + 3, dy + 9, dc2)
    // jwc-26-0808-1340: REPLACED - arrowheads now point INWARD (toward center) instead of
    // outward, so each arrow visually points at the TnL/TnR turn value beside it (see the
    // annotated-screenshot request: "reflect the direction of turning from the value next to
    // it"). Only the chevron tip moved from the far end (dx-13/dx+13) to the near end (dx-5/
    // dx+5); shaft footprint and wing offsets unchanged. Mod_2 gets the identical change; Mod_3
    // (no TnL/TnR row) is untouched. ORIGINAL:
    // // Left arrow
    // mod_Dpad.drawLine(dx - 5, dy, dx - 12, dy, dc2)
    // mod_Dpad.drawLine(dx - 13, dy, dx - 9, dy - 3, dc2)
    // mod_Dpad.drawLine(dx - 13, dy, dx - 9, dy + 3, dc2)
    // // Right arrow
    // mod_Dpad.drawLine(dx + 5, dy, dx + 12, dy, dc2)
    // mod_Dpad.drawLine(dx + 13, dy, dx + 9, dy - 3, dc2)
    // mod_Dpad.drawLine(dx + 13, dy, dx + 9, dy + 3, dc2) \/
    // Left arrow (points inward, toward center)
    mod_Dpad.drawLine(dx - 5, dy, dx - 12, dy, dc2)
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_Dpad.drawLine(dx - 5, dy, dx - 9, dy - 3, dc2) \/
    mod_Dpad.drawLine(dx - 13, dy, dx - 9, dy - 3, dc2)  // outward-pointing (tip at dx-13)
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_Dpad.drawLine(dx - 5, dy, dx - 9, dy + 3, dc2) \/
    mod_Dpad.drawLine(dx - 13, dy, dx - 9, dy + 3, dc2)
    // Right arrow (points inward, toward center)
    mod_Dpad.drawLine(dx + 5, dy, dx + 12, dy, dc2)
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_Dpad.drawLine(dx + 5, dy, dx + 9, dy - 3, dc2) \/
    mod_Dpad.drawLine(dx + 13, dy, dx + 9, dy - 3, dc2)  // outward-pointing (tip at dx+13)
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_Dpad.drawLine(dx + 5, dy, dx + 9, dy + 3, dc2) \/
    mod_Dpad.drawLine(dx + 13, dy, dx + 9, dy + 3, dc2)
    // jwc-26-0808-1340: REPLACED /\
    // Center dot
    mod_Dpad.fillRect(dx - 1, dy - 1, 3, 3, dc2)
    // jwc-26-0806-2040: NEW - thin red rectangle highlighting the value currently being edited
    // (index == selectedParamIndex), easier to spot at a glance than the orange/light-blue text
    // color alone. Drawn onto mod_Dpad (the shared D-pad background image) BEFORE the sprite is
    // created from it, so it renders behind the text label sprites created further below. Fixed
    // box size per position (28x11, wide enough for up to 5-char values like "L:100") rather
    // than reading sprite bounds after the fact, to avoid depending on TextSprite exposing
    // .width/.height. \/
    // jwc-26-0807-2100: REPLACED - s==0 box y reverted 42->28, matching mod_Ch's reverted position
    // (dy reverted 62->52). ORIGINAL: mod_Dpad.drawRect(20 - 14, 42 - 5, 28, 11, 2) \/
    // jwc-26-1115-1500: REPLACED - fixed 28px selected-field boxes (too narrow for most values) are now drawn by
    // mod_DrawFieldBoxes_Fn after the page is built. Old chain kept, disabled. ORIGINAL: \/
    if (false) {
    if (s == 0) {
        mod_Dpad.drawRect(20 - 14, 28 - 5, 28, 11, 2)
    // jwc-26-0807-2100: REPLACED /\
    } else if (s == 1) {
        mod_Dpad.drawRect(dx - 20 - 14, dy - 20 - 5, 28, 11, 2)
    } else if (s == 2) {
        mod_Dpad.drawRect(dx + 20 - 14, dy - 20 - 5, 28, 11, 2)
    } else if (s == 3) {
        mod_Dpad.drawRect(dx - 20 - 14, dy + 20 - 5, 28, 11, 2)
    } else if (s == 4) {
        mod_Dpad.drawRect(dx + 20 - 14, dy + 20 - 5, 28, 11, 2)
    // jwc-26-0808-1540: NEW - Turn_L/Turn_R (indices 5,6) are now real selectable/editable
    // params (were previously computed-only, never part of any highlight case). Same swapped
    // position convention as the mod_TF/mod_TB block below: LEFT slot (dx-28) = index 6 (Turn_R),
    // RIGHT slot (dx+28) = index 5 (Turn_L).
    } else if (s == 6) {
        mod_Dpad.drawRect(dx - 28 - 14, dy - 5, 28, 11, 2)
    } else if (s == 5) {
        mod_Dpad.drawRect(dx + 28 - 14, dy - 5, 28, 11, 2)
    // jwc-26-0808-1540: NEW /\
    }
    }
    // jwc-26-1115-1500: REPLACED /\
    // jwc-26-0806-2040: NEW /\
    // jwc-26-0807-2100: NEW - second highlight rectangle, fixed at the top-right edit-box readout
    // (mod_EditBox, centered at 133,18). Unlike the D-pad-position box above, this one doesn't
    // depend on s -- mod_EditBox always shows whichever param is selected, so the box is always
    // in the same spot. This is the field that updates live as Left/Right inc/dec it, before
    // Menu commits the SET -- framing it makes that "about to submit" value doubly clear. Sized
    // 50x14 (half-width 25, half-height 7) to comfortably cover the longest realistic content
    // ("wLTMax:100", 10 chars) at mod_EditBox's larger font (maxFontHeight 8, vs 5 elsewhere)
    // while staying inside the 160px screen width (right edge at 158). \/
    // jwc-26-1115-1000: NEW - yellow (modified) / green (just sent) outlines for the non-selected fields \/
    // jwc-26-1115-1500: REPLACED - superseded by mod_DrawFieldBoxes_Fn (below, after the text sprites). ORIGINAL: mod_DrawStateOutlines_Fn(0, 6)
    // jwc-26-1115-1000: NEW /\
    // jwc-26-1115-1600: REPLACED - rectangle sized to the text. ORIGINAL: mod_Dpad.drawRect(133 - 25, 18 - 7, 50, 14, 2) \/
    // jwc-26-1115-1800: REPLACED - row 3. ORIGINAL: mod_Dpad.drawRect(158 - mod_EditBoxWidth_Fn(), 18 - 7, mod_EditBoxWidth_Fn(), 14, 2) \/
    mod_Dpad.drawRect(158 - mod_EditBoxWidth_Fn(), mod_EditBoxY_Int - 6, mod_EditBoxWidth_Fn(), 12, 2)  // jwc-26-1115-1900: was y-7 / height 14
    // jwc-26-0807-2100: NEW /\
    mod_DpadSpr = sprites.create(mod_Dpad, SpriteKind.Text)
    mod_DpadSpr.setPosition(80, 60)
    // === Channel (index 0) - row 3, left-justified ===
    // jwc-26-0521-1200: REPLACED Ch: pos (dx,dy-30)=(80,22) → row3 left-justified (20,28) \/
    // mod_Ch.setPosition(dx, dy - 30)
    // jwc-26-0521-1200: REPLACED /\
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_Ch = textsprite.create("Ch:" + configParam_Values_Now_ArrayOfNum[0], 0, s == 0 ? selColor : 6) \/
    mod_Ch = textsprite.create("Ch:" + mod_BodyVal_Fn(0), 0, s == 0 ? selColor : 6)
    mod_Ch.setMaxFontHeight(5)
    // jwc-26-0807-2100: REPLACED y 42 -> 28 (reverted, matching dy's revert 62->52).
    // ORIGINAL: mod_Ch.setPosition(20, 42)
    mod_Ch.setPosition(20, 28)
    // jwc-26-0807-2100: REPLACED /\
    // jwc-26-0806-2040: REPLACED - differential steering: independent L/R wheel calibration
    // instead of one shared F/B/Turn. Above/below the D-pad each now show an L/R pair (was one
    // shared F:/B: label); left/right arrows now show the COMPUTED (not stored) turn value --
    // TnL is the pivot-left command, driven by the RIGHT wheel's Max/2 (matches
    // bot_Servo_Motors_Softcoded_Fn's "left" branch exactly), TnR is pivot-right, driven by the
    // LEFT wheel's Max/2. Turbo-row/servo-row sprites dropped entirely -- this page only covers
    // its own 5 params (Ch, wLMax, wRMax, wLMin, wRMin) now; turbo lives on Cal2, arm on Cal3.
    // ORIGINAL:
    // // F: (index 1) - above arrow
    // mod_MF = textsprite.create("F:" + configParam_Values_Now_ArrayOfNum[1], 0, s == 1 ? selColor : 6) ... setPosition(dx, dy - 20)
    // // B: (index 2) - below arrow
    // mod_MB = textsprite.create("B:" + configParam_Values_Now_ArrayOfNum[2], 0, s == 2 ? selColor : 6) ... setPosition(dx, dy + 20)
    // // L: (index 3) - left of arrow
    // mod_ML = textsprite.create("L:" + configParam_Values_Now_ArrayOfNum[3], 0, s == 3 ? selColor : 6) ... setPosition(dx - 28, dy)
    // // R: (index 3) - right of arrow (same value as L)
    // mod_MR = textsprite.create("R:" + configParam_Values_Now_ArrayOfNum[3], 0, s == 3 ? selColor : 6) ... setPosition(dx + 28, dy)
    // // === Turbo row (indices 4,5,6) - below D-pad ===
    // mod_TF/mod_TB/mod_TT ... // === Servo row (indices 7,8,9) - below turbo === mod_S1/mod_S2/mod_S3 \/
    // === Wheel FWD values above D-pad (indices 1,2) ===
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_MF = textsprite.create("L:" + configParam_Values_Now_ArrayOfNum[1], 0, s == 1 ? selColor : 6) \/
    mod_MF = textsprite.create("L:" + mod_BodyVal_Fn(1), 0, s == 1 ? selColor : 6)
    mod_MF.setMaxFontHeight(5)
    mod_MF.setPosition(dx - 20, dy - 20)
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_MB = textsprite.create("R:" + configParam_Values_Now_ArrayOfNum[2], 0, s == 2 ? selColor : 6) \/
    mod_MB = textsprite.create("R:" + mod_BodyVal_Fn(2), 0, s == 2 ? selColor : 6)
    mod_MB.setMaxFontHeight(5)
    mod_MB.setPosition(dx + 20, dy - 20)
    // jwc-26-0808-0840: REPLACED - REV values now show a leading "-" (suppressed at exactly 0)
    // to visually flag these as the values that get negated at drive time
    // (-1 * config_Srvo_Whl_L_Min etc. in bot_Servo_Motors_Softcoded_Fn) -- display-only, the
    // stored/sent value stays the positive 0-100 magnitude unchanged. ORIGINAL:
    // mod_ML = textsprite.create("L:" + configParam_Values_Now_ArrayOfNum[3], 0, s == 3 ? selColor : 6)
    // mod_MR = textsprite.create("R:" + configParam_Values_Now_ArrayOfNum[4], 0, s == 4 ? selColor : 6) \/
    // === Wheel REV values below D-pad (indices 3,4) ===
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_ML = textsprite.create("L:" + (configParam_Values_Now_ArrayOfNum[3] > 0 ? "-" : "") + configParam_Values_Now_ArrayOfNum[3], 0, s == 3 ? selColor : 6) \/
    mod_ML = textsprite.create("L:" + (mod_BodyVal_Fn(3) > 0 ? "-" : "") + mod_BodyVal_Fn(3), 0, s == 3 ? selColor : 6)
    mod_ML.setMaxFontHeight(5)
    mod_ML.setPosition(dx - 20, dy + 20)
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_MR = textsprite.create("R:" + (configParam_Values_Now_ArrayOfNum[4] > 0 ? "-" : "") + configParam_Values_Now_ArrayOfNum[4], 0, s == 4 ? selColor : 6) \/
    mod_MR = textsprite.create("R:" + (mod_BodyVal_Fn(4) > 0 ? "-" : "") + mod_BodyVal_Fn(4), 0, s == 4 ? selColor : 6)
    mod_MR.setMaxFontHeight(5)
    mod_MR.setPosition(dx + 20, dy + 20)
    // jwc-26-0808-0840: REPLACED /\
    // jwc-26-0808-1540: REPLACED - Turn_L/Turn_R are now real stored/selectable params (indices
    // 5,6) instead of computed-only Max/2, and relabeled TnR->Turn_R, TnL->Turn_L. Kept the same
    // swapped position<->label convention as the jwc-26-0808-0840 fix this replaces (LEFT slot
    // shows the RIGHT wheel's value and vice versa, since that's the wheel that actually
    // activates for that side's D-pad press): LEFT slot (dx-28) = index 6 (wRTurn, label
    // "Turn_R"), RIGHT slot (dx+28) = index 5 (wLTurn, label "Turn_L"). Selectable color like
    // every other field on this screen (s == N ? selColor : 6). ORIGINAL (jwc-26-0808-0840
    // read-only version, itself replacing an even earlier unswapped version -- see that tag's
    // own archived comment above for the full history):
    // mod_TF = textsprite.create("TnR:" + Math.round(configParam_Values_Now_ArrayOfNum[2] / 2), 0, 6)
    // mod_TF.setMaxFontHeight(5)
    // mod_TF.setPosition(dx - 28, dy)
    // mod_TB = textsprite.create("TnL:" + Math.round(configParam_Values_Now_ArrayOfNum[1] / 2), 0, 6)
    // mod_TB.setMaxFontHeight(5)
    // mod_TB.setPosition(dx + 28, dy) \/
    // === Turn_L/Turn_R values at the D-pad's L/R arrows (indices 5,6) ===
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_TF = textsprite.create("Turn_R:" + configParam_Values_Now_ArrayOfNum[6], 0, s == 6 ? selColor : 6) \/
    // jwc-26-1115-1500: REPLACED - shorter label ("Tn_R:") so the field clears the arrow. ORIGINAL: mod_TF = textsprite.create("Turn_R:" + mod_BodyVal_Fn(6), 0, s == 6 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_TF = textsprite.create("Tn_R:" + mod_BodyVal_Fn(6), 0, s == 6 ? selColor : 6) \/
    mod_TF = textsprite.create(mod_FieldText_Fn(5), 0, s == 5 ? selColor : 6)
    mod_TF.setMaxFontHeight(5)
    // jwc-26-1115-1500: REPLACED - anchored outward from the arrow. ORIGINAL: mod_TF.setPosition(dx - 28, dy) \/
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_TF.setPosition(mod_FieldTextCenterX_Fn(6), dy) \/
    mod_TF.setPosition(mod_FieldTextCenterX_Fn(5), mod_FieldCenterY_Fn(5))
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_TB = textsprite.create("Turn_L:" + configParam_Values_Now_ArrayOfNum[5], 0, s == 5 ? selColor : 6) \/
    // jwc-26-1115-1500: REPLACED - shorter label ("Tn_L:") so the field clears the arrow. ORIGINAL: mod_TB = textsprite.create("Turn_L:" + mod_BodyVal_Fn(5), 0, s == 5 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_TB = textsprite.create("Tn_L:" + mod_BodyVal_Fn(5), 0, s == 5 ? selColor : 6) \/
    mod_TB = textsprite.create(mod_FieldText_Fn(6), 0, s == 6 ? selColor : 6)
    mod_TB.setMaxFontHeight(5)
    // jwc-26-1115-1500: REPLACED - anchored outward from the arrow. ORIGINAL: mod_TB.setPosition(dx + 28, dy) \/
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_TB.setPosition(mod_FieldTextCenterX_Fn(5), dy) \/
    mod_TB.setPosition(mod_FieldTextCenterX_Fn(6), mod_FieldCenterY_Fn(6))
    // jwc-26-1115-2200: NEW - the RIGHT-turn pair (L-wheel / R-wheel values) on the right side of the D-pad \/
    let tSprC = textsprite.create(mod_FieldText_Fn(7), 0, s == 7 ? selColor : 6)
    tSprC.setMaxFontHeight(5)
    tSprC.setPosition(mod_FieldTextCenterX_Fn(7), mod_FieldCenterY_Fn(7))
    let tSprD = textsprite.create(mod_FieldText_Fn(8), 0, s == 8 ? selColor : 6)
    tSprD.setMaxFontHeight(5)
    tSprD.setPosition(mod_FieldTextCenterX_Fn(8), mod_FieldCenterY_Fn(8))
    mod_DrawTurnCaptions_Fn()  // jwc-26-1115-2300: NEW - L / R captions under the value pairs
    // jwc-26-1115-2200: NEW /\
    // jwc-26-0808-1540: REPLACED /\
    // jwc-26-0806-2040: REPLACED /\
    // === Bottom: Navigation ===
    // jwc-26-0521-1050: REPLACED single-row green nav → 2-row grey nav \/
    // configNav = textsprite.create("U/D:Sel L/R:Edit A:Send Menu:BotList", 0, 7)
    // configNav.setMaxFontHeight(5)
    // configNav.setPosition(80, 112)
    // jwc-26-0521-1050: REPLACED /\
    // jwc-26-0521-1130: REPLACED nav1 - was "U/D:Select  L/R:Edit  A:Send" (cropped) \/
    // jwc-26-1115-1500: NEW - red/yellow/green outlines sized to the real text \/
    mod_DrawFieldBoxes_Fn(0, 8)
    // jwc-26-1115-1500: NEW /\
    // let mod_Nav1 = textsprite.create("U/D:Select  L/R:Edit  A:Send", 0, 13)
    // jwc-26-0521-1130: REPLACED /\
    // jwc-26-0523-1900: REPLACED Config nav text - A=Next now (was Send), B=OK now sends param, Menu=Prev now (was Next) \/
    // ORIGINAL (verbatim):
    // let mod_Nav1 = textsprite.create("U/D:Sel L/R:Edit A:Send", 0, 13)
    // mod_Nav1.setMaxFontHeight(5)
    // mod_Nav1.setPosition(86, 104)
    // let mod_Nav2 = textsprite.create("Menu:NextScreen", 0, 13)
    // mod_Nav2.setMaxFontHeight(5)
    // mod_Nav2.setPosition(86, 113)
    // jwc-26-0530-1000: REPLACED Config nav: B:Send→Menu:Send, Menu:Prev→B:Prev \/
    // PRIOR (jwc-26-0523-1900): mod_Nav1="U/D:Sel L/R:Edit B:Send", mod_Nav2="A:Next  Menu:Prev"
    mod_Nav1 = textsprite.create("U/D:Sel L/R:Mod Menu:OK", 0, 13)
    mod_Nav1.setMaxFontHeight(5)
    mod_Nav1.setPosition(86, 104)
    // jwc-26-0728-1400: REPLACED - split into two sprites, A flush-left / B flush-right;
    // see the identical DRIVE-page split (renderPage_Drive) for the x-value derivation. \/
    // ORIGINAL: mod_Nav2 = textsprite.create("A:Next  B:Prev", 0, 13)
    //           mod_Nav2.setPosition(86, 113)
    mod_Nav2 = textsprite.create("A:Next", 0, 13)
    mod_Nav2.setMaxFontHeight(5)
    mod_Nav2.setPosition(25, 113)
    mod_Nav2B = textsprite.create("B:Prev", 0, 13)
    mod_Nav2B.setMaxFontHeight(5)
    mod_Nav2B.setPosition(141, 113)
    // jwc-26-0728-1400: REPLACED /\
    // jwc-26-0727-1840: NEW measure-only instrumentation (must stay the last statement)
    health_RenderExit_Fn()
}
// jwc-26-0806-2040: NEW - Cal2 (WhlTrbo): turbo per-wheel-side calibration, same skeleton as
// Cal1 (Whl) sourcing the _Trbo_ variants (indices 5-8), no Ch corner slot (only Cal1 shows
// groupChanl). \/
function renderPage_Mod2 () {
    health_RenderEnter_Fn()
    scene.setBackgroundColor(15)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    // jwc-26-0807-2100: REPLACED - reverted to the original 2-row header footprint (title +
    // botId/Ch + pageNum on row 1, editBox at original 133,18); the intermediate 4-row header
    // from the jwc-26-0807 pass immediately before this one (botId+Ch moved to y=26, editBox to
    // y=35, dy shifted 52->62) is undone -- see the full archived block + rationale in
    // renderPage_Mod1, which applies identically here. Only the subtitle and the sentLabel
    // 9px nudge (18->27, to clear the subtitle) carry over as real additions. ORIGINAL (the
    // jwc-26-0807 4-row version, itself REPLACED from "CAL_TRBO" -> "Calibrate_2"):
    // mod_Label = textsprite.create("Calibrate_2", 0, 8) ... setPosition(42, 8)
    // configPageNum2 = textsprite.create("4/8", 0, 5) ... setPosition(151, 8)
    // mod_Subtitle = textsprite.create("Servo_Wheel_Turbo", 0, 6) ... setPosition(63, 17)
    // mod_BotId ... setPosition(100, 26)
    // if (mod_LastSentMsg != "") { mod_SentLabel ... setPosition(42, 35) }
    // mod_EditBox ... setPosition(133, 35)
    // (predecessor: "CAL_TRBO" 8-char title, x=32, no subtitle) \/
    // jwc-26-0807-2220: REPLACED "Calibrate_2" -> "Mod_2" (5 chars, x=3.5*6=21).
    // ORIGINAL: mod_Label = textsprite.create("Calibrate_2", 0, 8) ... setPosition(42, 8) \/
    mod_Label = textsprite.create("Mod_2", 0, 8)
    mod_Label.setMaxFontHeight(5)
    mod_Label.setPosition(21, 8)
    // jwc-26-0807-2220: REPLACED /\
    mod_BotId = textsprite.create("" + configBotId + " Ch:" + selectedBotGroupChannel, 0, 1)
    mod_BotId.setMaxFontHeight(5)
    mod_BotId.setPosition(100, 8)
    // jwc-26-0825-1930: REPLACED - counter now from ctrl_CounterText_Fn(), same fix as DRIVE.
    // ORIGINAL: configPageNum2 = textsprite.create("4/8", 0, 5)  \/
    configPageNum2 = textsprite.create(ctrl_CounterText_Fn(), 0, 5)
    // jwc-26-0825-1930: REPLACED /\
    configPageNum2.setMaxFontHeight(5)
    configPageNum2.setPosition(151, 8)
    // jwc-26-0807-2220: REPLACED "Servo_Wheel_Turbo" -> "Servo_Wheel_Trbo" (17 -> 16 chars,
    // x=3.5*17=59.5 -> 60). ORIGINAL: mod_Subtitle = textsprite.create("Servo_Wheel_Turbo", 0, 6) ... setPosition(63, 17) \/
    // jwc-26-1115-1800: REVERTED the jwc-26-1115-1700 shortening ("Servo_Wheel_T") -- keeping the full "Servo_Wheel_Trbo".
    mod_Subtitle = textsprite.create("Servo_Wheel_Trbo", 0, 6)
    mod_Subtitle.setMaxFontHeight(5)
    mod_Subtitle.setPosition(60, 17)
    // jwc-26-0807-2220: REPLACED /\
    // jwc-26-1115-1300: REPLACED - hidden during the ~0.4s blank-blink between consecutive sends. ORIGINAL: if (mod_LastSentMsg != "") { \/
    if (mod_LastSentMsg != "" && mod_SentBlank_Ticks_Int == 0) {
        mod_SentLabel = textsprite.create(mod_LastSentMsg, 0, 5)
        mod_SentLabel.setMaxFontHeight(5)
        // jwc-26-1115-1100: REPLACED - "Sent:..." confirmation moved from row 3 (y=27) to the 3rd row
        // from the bottom (y=95, same row as the bottom-right Lag readout), still left-justified:
        // x = 3.5*(charCount+1) per this file's centerX convention. ORIGINAL: mod_SentLabel.setPosition(42, 27) /
        mod_SentLabel.setPosition(3.5 * (mod_LastSentMsg.length + 1), 95)  // jwc-26-1115-2000: back to y=95 (3rd row from bottom); y=99 collided with the A:Next/B:Prev nav row
        // jwc-26-1115-1100: REPLACED /\
    }
    // jwc-26-0811-0600: NEW - bottom-right, in the gap between the calibration content and the
    // nav rows (y=104/113) -- see mod_LastGetAllMsg's own declaration comment.
    // jwc-26-0811-0700: REPLACED color 5 (yellow) -> 6, matching this codebase's established
    // muted/de-emphasized text convention (same color already used for unselected values
    // elsewhere on these pages), so it reads as a quiet status readout rather than something
    // that competes for attention. ORIGINAL: textsprite.create(mod_LastGetAllMsg, 0, 5) \/
    // jwc-26-0811-0720: REPLACED color 6 (teal, reads as light-blue on hardware) -> 11
    // (desaturated purple-gray) -- Arcade's default palette has no true neutral gray;
    // 11 is the closest/lowest-contrast match. ORIGINAL: textsprite.create(mod_LastGetAllMsg, 0, 6) \/
    if (mod_LastGetAllMsg != "") {
        mod_GetAllLabel = textsprite.create(mod_LastGetAllMsg, 0, 11)
        mod_GetAllLabel.setMaxFontHeight(5)
        mod_GetAllLabel.setPosition(135, 95)
    }
    // jwc-26-0811-0700: REPLACED /\
    // jwc-26-0811-0600: NEW /\
    s = selectedParamIndex
    selColor = 4
    let editColor = mod_BlinkOn ? 4 : 6
    mod_EditBox = textsprite.create("" + configParam_FieldNames_Mini_ArrayOfText[s] + ":" + configParam_Values_Now_ArrayOfNum[s], 0, editColor)
    mod_EditBox.setMaxFontHeight(8)
    // jwc-26-1115-1600: REPLACED - right-anchored, see mod_EditBoxCenterX_Fn. ORIGINAL: mod_EditBox.setPosition(133, 18) \/
    // jwc-26-1115-1800: REPLACED - row 2 -> row 3 (y 18 -> 27, see mod_EditBoxY_Int). ORIGINAL: mod_EditBox.setPosition(mod_EditBoxCenterX_Fn(), 18) \/
    mod_EditBox.setPosition(mod_EditBoxCenterX_Fn(), mod_EditBoxY_Int)
    // jwc-26-0807-2100: REPLACED /\
    if (!mod_Dpad) {
        mod_Dpad = image.create(160, 120)
    } else {
        mod_Dpad.fill(0)
    }
    // jwc-26-0807-2100: REPLACED dy back to 52 (was shifted to 62 by the jwc-26-0807 pass this
    // reverts; see the matching note in renderPage_Mod1). ORIGINAL: dy = 62 \/
    dx = 80
    dy = 58  // jwc-26-1115-1900: REPLACED - whole D-pad block moved down 6px so the row-3 edit box clears the top body fields. ORIGINAL: dy = 52
    // jwc-26-0807-2100: REPLACED /\
    dc2 = 1
    mod_Dpad.drawLine(dx, dy - 5, dx, dy - 12, dc2)
    mod_Dpad.drawLine(dx, dy - 13, dx - 3, dy - 9, dc2)
    mod_Dpad.drawLine(dx, dy - 13, dx + 3, dy - 9, dc2)
    mod_Dpad.drawLine(dx, dy + 5, dx, dy + 12, dc2)
    mod_Dpad.drawLine(dx, dy + 13, dx - 3, dy + 9, dc2)
    mod_Dpad.drawLine(dx, dy + 13, dx + 3, dy + 9, dc2)
    // jwc-26-0808-1340: REPLACED - arrowheads now point inward, toward center (see identical
    // change + full rationale in renderPage_Mod1). ORIGINAL:
    // mod_Dpad.drawLine(dx - 5, dy, dx - 12, dy, dc2)
    // mod_Dpad.drawLine(dx - 13, dy, dx - 9, dy - 3, dc2)
    // mod_Dpad.drawLine(dx - 13, dy, dx - 9, dy + 3, dc2)
    // mod_Dpad.drawLine(dx + 5, dy, dx + 12, dy, dc2)
    // mod_Dpad.drawLine(dx + 13, dy, dx + 9, dy - 3, dc2)
    // mod_Dpad.drawLine(dx + 13, dy, dx + 9, dy + 3, dc2) \/
    mod_Dpad.drawLine(dx - 5, dy, dx - 12, dy, dc2)
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_Dpad.drawLine(dx - 5, dy, dx - 9, dy - 3, dc2) \/
    mod_Dpad.drawLine(dx - 13, dy, dx - 9, dy - 3, dc2)  // outward-pointing (tip at dx-13)
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_Dpad.drawLine(dx - 5, dy, dx - 9, dy + 3, dc2) \/
    mod_Dpad.drawLine(dx - 13, dy, dx - 9, dy + 3, dc2)
    mod_Dpad.drawLine(dx + 5, dy, dx + 12, dy, dc2)
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_Dpad.drawLine(dx + 5, dy, dx + 9, dy - 3, dc2) \/
    mod_Dpad.drawLine(dx + 13, dy, dx + 9, dy - 3, dc2)  // outward-pointing (tip at dx+13)
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_Dpad.drawLine(dx + 5, dy, dx + 9, dy + 3, dc2) \/
    mod_Dpad.drawLine(dx + 13, dy, dx + 9, dy + 3, dc2)
    // jwc-26-0808-1340: REPLACED /\
    mod_Dpad.fillRect(dx - 1, dy - 1, 3, 3, dc2)
    // jwc-26-0806-2040: NEW - thin red rectangle highlighting the value currently being edited
    // (see the identical block in renderPage_Mod1 for the full rationale). \/
    // jwc-26-0807-2300: NEW - s==0 (Ch) case, same box as Mod_1's, since Ch is now selectable
    // here too. \/
    // jwc-26-0808-1540: REPLACED - indices renumbered 5,6,7,8 -> 7,8,9,10 (Turn_L/Turn_R
    // inserted into Mod_1's block ahead of this page's params -- see the CALIB2_IDX_MIN/MAX
    // change and the Mini-abbrev array comment for the full rationale), plus new s==11/s==12
    // cases added below for this page's own new Turn_L/Turn_R (turbo). ORIGINAL:
    // if (s == 0) {
    //     mod_Dpad.drawRect(20 - 14, 28 - 5, 28, 11, 2)
    // } else if (s == 5) {
    //     mod_Dpad.drawRect(dx - 20 - 14, dy - 20 - 5, 28, 11, 2)
    // } else if (s == 6) {
    //     mod_Dpad.drawRect(dx + 20 - 14, dy - 20 - 5, 28, 11, 2)
    // } else if (s == 7) {
    //     mod_Dpad.drawRect(dx - 20 - 14, dy + 20 - 5, 28, 11, 2)
    // } else if (s == 8) {
    //     mod_Dpad.drawRect(dx + 20 - 14, dy + 20 - 5, 28, 11, 2)
    // } \/
    // jwc-26-1115-1500: REPLACED - fixed 28px selected-field boxes (too narrow for most values) are now drawn by
    // mod_DrawFieldBoxes_Fn after the page is built. Old chain kept, disabled. ORIGINAL: \/
    if (false) {
    if (s == 0) {
        mod_Dpad.drawRect(20 - 14, 28 - 5, 28, 11, 2)
    } else if (s == 7) {
    // jwc-26-0807-2300: NEW /\
        mod_Dpad.drawRect(dx - 20 - 14, dy - 20 - 5, 28, 11, 2)
    } else if (s == 8) {
        mod_Dpad.drawRect(dx + 20 - 14, dy - 20 - 5, 28, 11, 2)
    } else if (s == 9) {
        mod_Dpad.drawRect(dx - 20 - 14, dy + 20 - 5, 28, 11, 2)
    } else if (s == 10) {
        mod_Dpad.drawRect(dx + 20 - 14, dy + 20 - 5, 28, 11, 2)
    } else if (s == 12) {
        mod_Dpad.drawRect(dx - 28 - 14, dy - 5, 28, 11, 2)
    } else if (s == 11) {
        mod_Dpad.drawRect(dx + 28 - 14, dy - 5, 28, 11, 2)
    }
    }
    // jwc-26-1115-1500: REPLACED /\
    // jwc-26-0808-1540: REPLACED /\
    // jwc-26-0806-2040: NEW /\
    // jwc-26-0807-2100: NEW - second highlight rectangle around the top-right edit-box readout
    // (see the identical block in renderPage_Mod1 for the full rationale). \/
    // jwc-26-1115-1000: NEW - yellow (modified) / green (just sent) outlines for the non-selected fields \/
    // jwc-26-1115-1500: REPLACED - superseded by mod_DrawFieldBoxes_Fn (below, after the text sprites). ORIGINAL: mod_DrawStateOutlines_Fn(7, 12)
    // jwc-26-1115-1000: NEW /\
    // jwc-26-1115-1600: REPLACED - rectangle sized to the text. ORIGINAL: mod_Dpad.drawRect(133 - 25, 18 - 7, 50, 14, 2) \/
    // jwc-26-1115-1800: REPLACED - row 3. ORIGINAL: mod_Dpad.drawRect(158 - mod_EditBoxWidth_Fn(), 18 - 7, mod_EditBoxWidth_Fn(), 14, 2) \/
    mod_Dpad.drawRect(158 - mod_EditBoxWidth_Fn(), mod_EditBoxY_Int - 6, mod_EditBoxWidth_Fn(), 12, 2)  // jwc-26-1115-1900: was y-7 / height 14
    // jwc-26-0807-2100: NEW /\
    mod_DpadSpr = sprites.create(mod_Dpad, SpriteKind.Text)
    mod_DpadSpr.setPosition(80, 60)
    // jwc-26-0807-2240: NEW - Ch display, upper-left, matching Mod_1's position (20,28).
    // jwc-26-0807-2300: REPLACED - now selectable here too (index 0, an extra stop alongside
    // CALIB2_IDX_MIN..MAX=5-8 -- see calib_NextIndexWithCh_Fn), same s==0 highlight check as
    // Mod_1. ORIGINAL: mod_Ch = textsprite.create("Ch:" + configParam_Values_Now_ArrayOfNum[0], 0, 6) \/
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_Ch = textsprite.create("Ch:" + configParam_Values_Now_ArrayOfNum[0], 0, s == 0 ? selColor : 6) \/
    mod_Ch = textsprite.create("Ch:" + mod_BodyVal_Fn(0), 0, s == 0 ? selColor : 6)
    mod_Ch.setMaxFontHeight(5)
    mod_Ch.setPosition(20, 28)
    // jwc-26-0807-2300: REPLACED /\
    // jwc-26-0807-2240: NEW /\
    // jwc-26-0808-1540: REPLACED - indices renumbered 5,6,7,8 -> 7,8,9,10 (see the highlight-box
    // switch above for the full rationale). ORIGINAL:
    // mod_MF = textsprite.create("L:" + configParam_Values_Now_ArrayOfNum[5], 0, s == 5 ? selColor : 6)
    // mod_MF.setMaxFontHeight(5)
    // mod_MF.setPosition(dx - 20, dy - 20)
    // mod_MB = textsprite.create("R:" + configParam_Values_Now_ArrayOfNum[6], 0, s == 6 ? selColor : 6)
    // mod_MB.setMaxFontHeight(5)
    // mod_MB.setPosition(dx + 20, dy - 20) \/
    // === Turbo wheel FWD values above D-pad (indices 7,8) ===
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_MF = textsprite.create("L:" + configParam_Values_Now_ArrayOfNum[7], 0, s == 7 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED - 22-param indices. ORIGINAL: mod_MF = textsprite.create("L:" + mod_BodyVal_Fn(7), 0, s == 7 ? selColor : 6) \/
    mod_MF = textsprite.create("L:" + mod_BodyVal_Fn(9), 0, s == 9 ? selColor : 6)
    mod_MF.setMaxFontHeight(5)
    mod_MF.setPosition(dx - 20, dy - 20)
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_MB = textsprite.create("R:" + configParam_Values_Now_ArrayOfNum[8], 0, s == 8 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED - 22-param indices. ORIGINAL: mod_MB = textsprite.create("R:" + mod_BodyVal_Fn(8), 0, s == 8 ? selColor : 6) \/
    mod_MB = textsprite.create("R:" + mod_BodyVal_Fn(10), 0, s == 10 ? selColor : 6)
    mod_MB.setMaxFontHeight(5)
    mod_MB.setPosition(dx + 20, dy - 20)
    // jwc-26-0808-1540: REPLACED /\
    // jwc-26-0808-0840: REPLACED - REV values now show a leading "-" (see the matching note in
    // renderPage_Mod1 for the full rationale). ORIGINAL:
    // mod_ML = textsprite.create("L:" + configParam_Values_Now_ArrayOfNum[7], 0, s == 7 ? selColor : 6)
    // mod_MR = textsprite.create("R:" + configParam_Values_Now_ArrayOfNum[8], 0, s == 8 ? selColor : 6) \/
    // jwc-26-0808-1540: REPLACED - indices renumbered 7,8 -> 9,10 (see the highlight-box switch
    // above for the full rationale). ORIGINAL:
    // mod_ML = textsprite.create("L:" + (configParam_Values_Now_ArrayOfNum[7] > 0 ? "-" : "") + configParam_Values_Now_ArrayOfNum[7], 0, s == 7 ? selColor : 6)
    // mod_MR = textsprite.create("R:" + (configParam_Values_Now_ArrayOfNum[8] > 0 ? "-" : "") + configParam_Values_Now_ArrayOfNum[8], 0, s == 8 ? selColor : 6) \/
    // === Turbo wheel REV values below D-pad (indices 9,10) ===
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_ML = textsprite.create("L:" + (configParam_Values_Now_ArrayOfNum[9] > 0 ? "-" : "") + configParam_Values_Now_ArrayOfNum[9], 0, s == 9 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED - 22-param indices. ORIGINAL: mod_ML = textsprite.create("L:" + (mod_BodyVal_Fn(9) > 0 ? "-" : "") + mod_BodyVal_Fn(9), 0, s == 9 ? selColor : 6) \/
    mod_ML = textsprite.create("L:" + (mod_BodyVal_Fn(11) > 0 ? "-" : "") + mod_BodyVal_Fn(11), 0, s == 11 ? selColor : 6)
    mod_ML.setMaxFontHeight(5)
    mod_ML.setPosition(dx - 20, dy + 20)
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_MR = textsprite.create("R:" + (configParam_Values_Now_ArrayOfNum[10] > 0 ? "-" : "") + configParam_Values_Now_ArrayOfNum[10], 0, s == 10 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED - 22-param indices. ORIGINAL: mod_MR = textsprite.create("R:" + (mod_BodyVal_Fn(10) > 0 ? "-" : "") + mod_BodyVal_Fn(10), 0, s == 10 ? selColor : 6) \/
    mod_MR = textsprite.create("R:" + (mod_BodyVal_Fn(12) > 0 ? "-" : "") + mod_BodyVal_Fn(12), 0, s == 12 ? selColor : 6)
    mod_MR.setMaxFontHeight(5)
    mod_MR.setPosition(dx + 20, dy + 20)
    // jwc-26-0808-1540: REPLACED /\
    // jwc-26-0808-0840: REPLACED /\
    // jwc-26-0808-1540: REPLACED - Turn_L/Turn_R (turbo) are now real stored/selectable params
    // (indices 11,12) instead of computed-only TrboMax/2, relabeled TnR->Turn_R, TnL->Turn_L.
    // Same swapped position<->label convention as Mod_1 (see renderPage_Mod1's identical
    // block for the full rationale): LEFT slot (dx-28) = index 12 (wRTTurn, "Turn_R"), RIGHT
    // slot (dx+28) = index 11 (wLTTurn, "Turn_L"). ORIGINAL (jwc-26-0808-0840 read-only version):
    // mod_TF = textsprite.create("TnR:" + Math.round(configParam_Values_Now_ArrayOfNum[6] / 2), 0, 6)
    // mod_TF.setMaxFontHeight(5)
    // mod_TF.setPosition(dx - 28, dy)
    // mod_TB = textsprite.create("TnL:" + Math.round(configParam_Values_Now_ArrayOfNum[5] / 2), 0, 6)
    // mod_TB.setMaxFontHeight(5)
    // mod_TB.setPosition(dx + 28, dy) \/
    // === Turbo Turn_L/Turn_R values at the D-pad's L/R arrows (indices 11,12) ===
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_TF = textsprite.create("Turn_R:" + configParam_Values_Now_ArrayOfNum[12], 0, s == 12 ? selColor : 6) \/
    // jwc-26-1115-1500: REPLACED - shorter label ("Tn_R:") so the field clears the arrow. ORIGINAL: mod_TF = textsprite.create("Turn_R:" + mod_BodyVal_Fn(12), 0, s == 12 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_TF = textsprite.create("Tn_R:" + mod_BodyVal_Fn(12), 0, s == 12 ? selColor : 6) \/
    mod_TF = textsprite.create(mod_FieldText_Fn(13), 0, s == 13 ? selColor : 6)
    mod_TF.setMaxFontHeight(5)
    // jwc-26-1115-1500: REPLACED - anchored outward from the arrow. ORIGINAL: mod_TF.setPosition(dx - 28, dy) \/
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_TF.setPosition(mod_FieldTextCenterX_Fn(12), dy) \/
    mod_TF.setPosition(mod_FieldTextCenterX_Fn(13), mod_FieldCenterY_Fn(13))
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_TB = textsprite.create("Turn_L:" + configParam_Values_Now_ArrayOfNum[11], 0, s == 11 ? selColor : 6) \/
    // jwc-26-1115-1500: REPLACED - shorter label ("Tn_L:") so the field clears the arrow. ORIGINAL: mod_TB = textsprite.create("Turn_L:" + mod_BodyVal_Fn(11), 0, s == 11 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_TB = textsprite.create("Tn_L:" + mod_BodyVal_Fn(11), 0, s == 11 ? selColor : 6) \/
    mod_TB = textsprite.create(mod_FieldText_Fn(14), 0, s == 14 ? selColor : 6)
    mod_TB.setMaxFontHeight(5)
    // jwc-26-1115-1500: REPLACED - anchored outward from the arrow. ORIGINAL: mod_TB.setPosition(dx + 28, dy) \/
    // jwc-26-1115-2200: REPLACED. ORIGINAL: mod_TB.setPosition(mod_FieldTextCenterX_Fn(11), dy) \/
    mod_TB.setPosition(mod_FieldTextCenterX_Fn(14), mod_FieldCenterY_Fn(14))
    // jwc-26-1115-2200: NEW - the RIGHT-turn pair (L-wheel / R-wheel values) on the right side of the D-pad \/
    let tSprC = textsprite.create(mod_FieldText_Fn(15), 0, s == 15 ? selColor : 6)
    tSprC.setMaxFontHeight(5)
    tSprC.setPosition(mod_FieldTextCenterX_Fn(15), mod_FieldCenterY_Fn(15))
    let tSprD = textsprite.create(mod_FieldText_Fn(16), 0, s == 16 ? selColor : 6)
    tSprD.setMaxFontHeight(5)
    tSprD.setPosition(mod_FieldTextCenterX_Fn(16), mod_FieldCenterY_Fn(16))
    mod_DrawTurnCaptions_Fn()  // jwc-26-1115-2300: NEW - L / R captions under the value pairs
    // jwc-26-1115-2200: NEW /\
    // jwc-26-0808-1540: REPLACED /\
    // jwc-26-1115-1500: NEW - red/yellow/green outlines sized to the real text \/
    mod_DrawFieldBoxes_Fn(9, 16)
    // jwc-26-1115-1500: NEW /\
    mod_Nav1 = textsprite.create("U/D:Sel L/R:Mod Menu:OK", 0, 13)
    mod_Nav1.setMaxFontHeight(5)
    mod_Nav1.setPosition(86, 104)
    mod_Nav2 = textsprite.create("A:Next", 0, 13)
    mod_Nav2.setMaxFontHeight(5)
    mod_Nav2.setPosition(25, 113)
    mod_Nav2B = textsprite.create("B:Prev", 0, 13)
    mod_Nav2B.setMaxFontHeight(5)
    mod_Nav2B.setPosition(141, 113)
    health_RenderExit_Fn()
}
// jwc-26-0806-2040: NEW /\
// jwc-26-0806-2040: NEW - Cal3 (Arm): per-arm-side Min/Max calibration + shared Inc. Reuses the
// same D-pad graphic for visual consistency: up-arrow pair = Arm Max (L/R), down-arrow pair =
// Arm Min (L/R), center-dot position = "Inc:" + value (the pad's existing center coordinate
// places Inc exactly where the sketch put it, for free). No Ch corner slot. \/
function renderPage_Mod3 () {
    health_RenderEnter_Fn()
    scene.setBackgroundColor(15)
    sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    // jwc-26-0807-2100: REPLACED - reverted to the original 2-row header footprint (title +
    // botId/Ch + pageNum on row 1, editBox at original 133,18); the intermediate 4-row header
    // from the jwc-26-0807 pass immediately before this one (botId+Ch moved to y=26, editBox to
    // y=35, dy shifted 52->62) is undone -- see the full archived block + rationale in
    // renderPage_Mod1, which applies identically here. Only the subtitle and the sentLabel
    // 9px nudge (18->27, to clear the subtitle) carry over as real additions. ORIGINAL (the
    // jwc-26-0807 4-row version, itself REPLACED from "CAL_ARM" -> "Calibrate_3"):
    // mod_Label = textsprite.create("Calibrate_3", 0, 8) ... setPosition(42, 8)
    // configPageNum2 = textsprite.create("5/8", 0, 5) ... setPosition(151, 8)
    // mod_Subtitle = textsprite.create("Servo_Arm", 0, 6) ... setPosition(35, 17)
    // mod_BotId ... setPosition(100, 26)
    // if (mod_LastSentMsg != "") { mod_SentLabel ... setPosition(42, 35) }
    // mod_EditBox ... setPosition(133, 35)
    // (predecessor: "CAL_ARM" 7-char title, x=28, no subtitle) \/
    // jwc-26-0807-2220: REPLACED "Calibrate_3" -> "Mod_3" (5 chars, x=3.5*6=21).
    // ORIGINAL: mod_Label = textsprite.create("Calibrate_3", 0, 8) ... setPosition(42, 8) \/
    mod_Label = textsprite.create("Mod_3", 0, 8)
    mod_Label.setMaxFontHeight(5)
    mod_Label.setPosition(21, 8)
    // jwc-26-0807-2220: REPLACED /\
    mod_BotId = textsprite.create("" + configBotId + " Ch:" + selectedBotGroupChannel, 0, 1)
    mod_BotId.setMaxFontHeight(5)
    mod_BotId.setPosition(100, 8)
    // jwc-26-0825-1930: REPLACED - counter now from ctrl_CounterText_Fn(), same fix as DRIVE.
    // ORIGINAL: configPageNum2 = textsprite.create("5/8", 0, 5)  \/
    configPageNum2 = textsprite.create(ctrl_CounterText_Fn(), 0, 5)
    // jwc-26-0825-1930: REPLACED /\
    configPageNum2.setMaxFontHeight(5)
    configPageNum2.setPosition(151, 8)
    mod_Subtitle = textsprite.create("Servo_Arm", 0, 6)
    mod_Subtitle.setMaxFontHeight(5)
    mod_Subtitle.setPosition(35, 17)
    // jwc-26-1115-1300: REPLACED - hidden during the ~0.4s blank-blink between consecutive sends. ORIGINAL: if (mod_LastSentMsg != "") { \/
    if (mod_LastSentMsg != "" && mod_SentBlank_Ticks_Int == 0) {
        mod_SentLabel = textsprite.create(mod_LastSentMsg, 0, 5)
        mod_SentLabel.setMaxFontHeight(5)
        // jwc-26-1115-1100: REPLACED - "Sent:..." confirmation moved from row 3 (y=27) to the 3rd row
        // from the bottom (y=95, same row as the bottom-right Lag readout), still left-justified:
        // x = 3.5*(charCount+1) per this file's centerX convention. ORIGINAL: mod_SentLabel.setPosition(42, 27) /
        mod_SentLabel.setPosition(3.5 * (mod_LastSentMsg.length + 1), 95)  // jwc-26-1115-2000: back to y=95 (3rd row from bottom); y=99 collided with the A:Next/B:Prev nav row
        // jwc-26-1115-1100: REPLACED /\
    }
    // jwc-26-0811-0600: NEW - bottom-right, in the gap between the calibration content and the
    // nav rows (y=104/113) -- see mod_LastGetAllMsg's own declaration comment.
    // jwc-26-0811-0700: REPLACED color 5 (yellow) -> 6, matching this codebase's established
    // muted/de-emphasized text convention (same color already used for unselected values
    // elsewhere on these pages), so it reads as a quiet status readout rather than something
    // that competes for attention. ORIGINAL: textsprite.create(mod_LastGetAllMsg, 0, 5) \/
    // jwc-26-0811-0720: REPLACED color 6 (teal, reads as light-blue on hardware) -> 11
    // (desaturated purple-gray) -- Arcade's default palette has no true neutral gray;
    // 11 is the closest/lowest-contrast match. ORIGINAL: textsprite.create(mod_LastGetAllMsg, 0, 6) \/
    if (mod_LastGetAllMsg != "") {
        mod_GetAllLabel = textsprite.create(mod_LastGetAllMsg, 0, 11)
        mod_GetAllLabel.setMaxFontHeight(5)
        mod_GetAllLabel.setPosition(135, 95)
    }
    // jwc-26-0811-0700: REPLACED /\
    // jwc-26-0811-0600: NEW /\
    s = selectedParamIndex
    selColor = 4
    let editColor = mod_BlinkOn ? 4 : 6
    mod_EditBox = textsprite.create("" + configParam_FieldNames_Mini_ArrayOfText[s] + ":" + configParam_Values_Now_ArrayOfNum[s], 0, editColor)
    mod_EditBox.setMaxFontHeight(8)
    // jwc-26-1115-1600: REPLACED - right-anchored, see mod_EditBoxCenterX_Fn. ORIGINAL: mod_EditBox.setPosition(133, 18) \/
    // jwc-26-1115-1800: REPLACED - row 2 -> row 3 (y 18 -> 27, see mod_EditBoxY_Int). ORIGINAL: mod_EditBox.setPosition(mod_EditBoxCenterX_Fn(), 18) \/
    mod_EditBox.setPosition(mod_EditBoxCenterX_Fn(), mod_EditBoxY_Int)
    // jwc-26-0807-2100: REPLACED /\
    if (!mod_Dpad) {
        mod_Dpad = image.create(160, 120)
    } else {
        mod_Dpad.fill(0)
    }
    // jwc-26-0807-2100: REPLACED dy back to 52 (was shifted to 62 by the jwc-26-0807 pass this
    // reverts; see the matching note in renderPage_Mod1). ORIGINAL: dy = 62 \/
    dx = 80
    dy = 58  // jwc-26-1115-1900: REPLACED - whole D-pad block moved down 6px so the row-3 edit box clears the top body fields. ORIGINAL: dy = 52
    // jwc-26-0807-2100: REPLACED /\
    dc2 = 1
    mod_Dpad.drawLine(dx, dy - 5, dx, dy - 12, dc2)
    mod_Dpad.drawLine(dx, dy - 13, dx - 3, dy - 9, dc2)
    mod_Dpad.drawLine(dx, dy - 13, dx + 3, dy - 9, dc2)
    mod_Dpad.drawLine(dx, dy + 5, dx, dy + 12, dc2)
    mod_Dpad.drawLine(dx, dy + 13, dx - 3, dy + 9, dc2)
    mod_Dpad.drawLine(dx, dy + 13, dx + 3, dy + 9, dc2)
    mod_Dpad.drawLine(dx - 5, dy, dx - 12, dy, dc2)
    mod_Dpad.drawLine(dx - 13, dy, dx - 9, dy - 3, dc2)
    mod_Dpad.drawLine(dx - 13, dy, dx - 9, dy + 3, dc2)
    mod_Dpad.drawLine(dx + 5, dy, dx + 12, dy, dc2)
    mod_Dpad.drawLine(dx + 13, dy, dx + 9, dy - 3, dc2)
    mod_Dpad.drawLine(dx + 13, dy, dx + 9, dy + 3, dc2)
    mod_Dpad.fillRect(dx - 1, dy - 1, 3, 3, dc2)
    // jwc-26-0806-2040: NEW - thin red rectangle highlighting the value currently being edited
    // (see the identical block in renderPage_Mod1 for the full rationale). The Inc box (s==13)
    // is wider (34 vs 28) since "Inc:" + up to 3 digits runs longer than the "L:"/"R:" labels. \/
    // jwc-26-0807-2300: NEW - s==0 (Ch) case, same box as Mod_1's, since Ch is now selectable
    // here too. \/
    // jwc-26-0808-1540: REPLACED - indices renumbered 9,10,11,12,13 -> 13,14,15,16,17 (Turn_L/
    // Turn_R inserted into Mod_1's and Mod_2's blocks ahead of this page's params -- see the
    // CALIB3_IDX_MIN/MAX change and the Mini-abbrev array comment for the full rationale). No new
    // fields on this page (out of scope, same as the D-pad arrow change). ORIGINAL:
    // if (s == 0) {
    //     mod_Dpad.drawRect(20 - 14, 28 - 5, 28, 11, 2)
    // } else if (s == 10) {
    //     mod_Dpad.drawRect(dx - 20 - 14, dy - 20 - 5, 28, 11, 2)
    // } else if (s == 12) {
    //     mod_Dpad.drawRect(dx + 20 - 14, dy - 20 - 5, 28, 11, 2)
    // } else if (s == 9) {
    //     mod_Dpad.drawRect(dx - 20 - 14, dy + 20 - 5, 28, 11, 2)
    // } else if (s == 11) {
    //     mod_Dpad.drawRect(dx + 20 - 14, dy + 20 - 5, 28, 11, 2)
    // } else if (s == 13) {
    //     mod_Dpad.drawRect(dx - 17, dy + 32 - 5, 34, 11, 2)
    // } \/
    // jwc-26-1115-1500: REPLACED - fixed 28px selected-field boxes (too narrow for most values) are now drawn by
    // mod_DrawFieldBoxes_Fn after the page is built. Old chain kept, disabled. ORIGINAL: \/
    if (false) {
    if (s == 0) {
        mod_Dpad.drawRect(20 - 14, 28 - 5, 28, 11, 2)
    } else if (s == 14) {
    // jwc-26-0807-2300: NEW /\
        mod_Dpad.drawRect(dx - 20 - 14, dy - 20 - 5, 28, 11, 2)
    } else if (s == 16) {
        mod_Dpad.drawRect(dx + 20 - 14, dy - 20 - 5, 28, 11, 2)
    } else if (s == 13) {
        mod_Dpad.drawRect(dx - 20 - 14, dy + 20 - 5, 28, 11, 2)
    } else if (s == 15) {
        mod_Dpad.drawRect(dx + 20 - 14, dy + 20 - 5, 28, 11, 2)
    } else if (s == 17) {
        // jwc-26-0807-2220: REPLACED y to match Inc's move off dead-center, down to dy+32.
        // ORIGINAL: mod_Dpad.drawRect(dx - 17, dy - 5, 34, 11, 2)
        mod_Dpad.drawRect(dx - 17, dy + 32 - 5, 34, 11, 2)
    }
    }
    // jwc-26-1115-1500: REPLACED /\
    // jwc-26-0808-1540: REPLACED /\
    // jwc-26-0806-2040: NEW /\
    // jwc-26-0807-2100: NEW - second highlight rectangle around the top-right edit-box readout
    // (see the identical block in renderPage_Mod1 for the full rationale). \/
    // jwc-26-1115-1000: NEW - yellow (modified) / green (just sent) outlines for the non-selected fields \/
    // jwc-26-1115-1500: REPLACED - superseded by mod_DrawFieldBoxes_Fn (below, after the text sprites). ORIGINAL: mod_DrawStateOutlines_Fn(13, 17)
    // jwc-26-1115-1000: NEW /\
    // jwc-26-1115-1600: REPLACED - rectangle sized to the text. ORIGINAL: mod_Dpad.drawRect(133 - 25, 18 - 7, 50, 14, 2) \/
    // jwc-26-1115-1800: REPLACED - row 3. ORIGINAL: mod_Dpad.drawRect(158 - mod_EditBoxWidth_Fn(), 18 - 7, mod_EditBoxWidth_Fn(), 14, 2) \/
    mod_Dpad.drawRect(158 - mod_EditBoxWidth_Fn(), mod_EditBoxY_Int - 6, mod_EditBoxWidth_Fn(), 12, 2)  // jwc-26-1115-1900: was y-7 / height 14
    // jwc-26-0807-2100: NEW /\
    mod_DpadSpr = sprites.create(mod_Dpad, SpriteKind.Text)
    mod_DpadSpr.setPosition(80, 60)
    // jwc-26-0807-2240: NEW - Ch display, upper-left, matching Mod_1's position (20,28).
    // jwc-26-0807-2300: REPLACED - now selectable here too (index 0, an extra stop alongside
    // CALIB3_IDX_MIN..MAX=9-13 -- see calib_NextIndexWithCh_Fn), same s==0 highlight check as
    // Mod_1. ORIGINAL: mod_Ch = textsprite.create("Ch:" + configParam_Values_Now_ArrayOfNum[0], 0, 6) \/
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_Ch = textsprite.create("Ch:" + configParam_Values_Now_ArrayOfNum[0], 0, s == 0 ? selColor : 6) \/
    mod_Ch = textsprite.create("Ch:" + mod_BodyVal_Fn(0), 0, s == 0 ? selColor : 6)
    mod_Ch.setMaxFontHeight(5)
    mod_Ch.setPosition(20, 28)
    // jwc-26-0807-2300: REPLACED /\
    // jwc-26-0807-2240: NEW /\
    // jwc-26-0808-1540: REPLACED - indices renumbered 9,10,11,12,13 -> 13,14,15,16,17 (see the
    // highlight-box switch above for the full rationale). ORIGINAL:
    // mod_MF = textsprite.create("L:" + configParam_Values_Now_ArrayOfNum[10], 0, s == 10 ? selColor : 6)
    // mod_MB = textsprite.create("R:" + configParam_Values_Now_ArrayOfNum[12], 0, s == 12 ? selColor : 6)
    // mod_ML = textsprite.create("L:" + configParam_Values_Now_ArrayOfNum[9], 0, s == 9 ? selColor : 6)
    // mod_MR = textsprite.create("R:" + configParam_Values_Now_ArrayOfNum[11], 0, s == 11 ? selColor : 6)
    // mod_TF = textsprite.create("Inc:" + configParam_Values_Now_ArrayOfNum[13], 0, s == 13 ? selColor : 6) \/
    // === Arm Max values above D-pad (indices 14,16) ===
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_MF = textsprite.create("L:" + configParam_Values_Now_ArrayOfNum[14], 0, s == 14 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED - 22-param indices. ORIGINAL: mod_MF = textsprite.create("L:" + mod_BodyVal_Fn(14), 0, s == 14 ? selColor : 6) \/
    mod_MF = textsprite.create("L:" + mod_BodyVal_Fn(18), 0, s == 18 ? selColor : 6)
    mod_MF.setMaxFontHeight(5)
    mod_MF.setPosition(dx - 20, dy - 20)
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_MB = textsprite.create("R:" + configParam_Values_Now_ArrayOfNum[16], 0, s == 16 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED - 22-param indices. ORIGINAL: mod_MB = textsprite.create("R:" + mod_BodyVal_Fn(16), 0, s == 16 ? selColor : 6) \/
    mod_MB = textsprite.create("R:" + mod_BodyVal_Fn(20), 0, s == 20 ? selColor : 6)
    mod_MB.setMaxFontHeight(5)
    mod_MB.setPosition(dx + 20, dy - 20)
    // === Arm Min values below D-pad (indices 13,15) ===
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_ML = textsprite.create("L:" + configParam_Values_Now_ArrayOfNum[13], 0, s == 13 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED - 22-param indices. ORIGINAL: mod_ML = textsprite.create("L:" + mod_BodyVal_Fn(13), 0, s == 13 ? selColor : 6) \/
    mod_ML = textsprite.create("L:" + mod_BodyVal_Fn(17), 0, s == 17 ? selColor : 6)
    mod_ML.setMaxFontHeight(5)
    mod_ML.setPosition(dx - 20, dy + 20)
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_MR = textsprite.create("R:" + configParam_Values_Now_ArrayOfNum[15], 0, s == 15 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED - 22-param indices. ORIGINAL: mod_MR = textsprite.create("R:" + mod_BodyVal_Fn(15), 0, s == 15 ? selColor : 6) \/
    mod_MR = textsprite.create("R:" + mod_BodyVal_Fn(19), 0, s == 19 ? selColor : 6)
    mod_MR.setMaxFontHeight(5)
    mod_MR.setPosition(dx + 20, dy + 20)
    // === Shared increment (both arms) at the D-pad's center dot (index 17) ===
    // jwc-26-0807-2220: REPLACED - moved off the D-pad's dead-center dot, down to its own row
    // below the Min ("L:0 R:0") row (dy+32, matching this file's established next-row spacing --
    // the old Turbo/Servo rows on the pre-split Config page used the same dy+32/dy+42 offsets).
    // ORIGINAL: mod_TF.setPosition(dx, dy) \/
    // jwc-26-1115-1000: REPLACED - selected body field shows the last-sent (old) value. ORIGINAL:
    // mod_TF = textsprite.create("Inc:" + configParam_Values_Now_ArrayOfNum[17], 0, s == 17 ? selColor : 6) \/
    // jwc-26-1115-2200: REPLACED - 22-param indices. ORIGINAL: mod_TF = textsprite.create("Inc:" + mod_BodyVal_Fn(17), 0, s == 17 ? selColor : 6) \/
    mod_TF = textsprite.create("Inc:" + mod_BodyVal_Fn(21), 0, s == 21 ? selColor : 6)
    mod_TF.setMaxFontHeight(5)
    mod_TF.setPosition(dx, dy + 30)  // jwc-26-1115-2000: was dy + 32 (raised 2px, see Sent-message note above)
    // jwc-26-0807-2220: REPLACED /\
    // jwc-26-0808-1540: REPLACED /\
    // jwc-26-1115-1500: NEW - red/yellow/green outlines sized to the real text \/
    mod_DrawFieldBoxes_Fn(17, 21)
    // jwc-26-1115-1500: NEW /\
    mod_Nav1 = textsprite.create("U/D:Sel L/R:Mod Menu:OK", 0, 13)
    mod_Nav1.setMaxFontHeight(5)
    mod_Nav1.setPosition(86, 104)
    mod_Nav2 = textsprite.create("A:Next", 0, 13)
    mod_Nav2.setMaxFontHeight(5)
    mod_Nav2.setPosition(25, 113)
    mod_Nav2B = textsprite.create("B:Prev", 0, 13)
    mod_Nav2B.setMaxFontHeight(5)
    mod_Nav2B.setPosition(141, 113)
    health_RenderExit_Fn()
}
// jwc-26-0806-2040: NEW /\
// jwc-26-0523-1900: REPLACED /\
// Fill bot data from parsed key-value pairs
function doScoreboard_BotSingle_ArrayListOfText_Fill_Fn () {
    for (let network_datapacket_rcvd_a_keyvaluepair of network_DataPacket_Rcvd_ParsedIntoKeyValuePairs_ArrayList) {
        keyvaluepair_key = network_datapacket_rcvd_a_keyvaluepair.substr(0, network_datapacket_rcvd_a_keyvaluepair.indexOf(":"))
        // Blank last argument (<< NOT SEEM TO WORK) -or- Use current string_length (which is more than enough) to insure read to 'end_of_string'
        keyvaluepair_value = network_datapacket_rcvd_a_keyvaluepair.substr(network_datapacket_rcvd_a_keyvaluepair.indexOf(":") + 1, network_datapacket_rcvd_a_keyvaluepair.length)
        // Write in the Body Components
        if (keyvaluepair_key == network_DataPacket_Rcvd_FieldNames_ArrayListOfText[2]) {
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            // 2:S1L
            scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D[2] = keyvaluepair_value
        } else if (keyvaluepair_key == network_DataPacket_Rcvd_FieldNames_ArrayListOfText[3]) {
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            // 3:S0R
            scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D[3] = keyvaluepair_value
        } else if (keyvaluepair_key == network_DataPacket_Rcvd_FieldNames_ArrayListOfText[4]) {
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            // 4:S3L
            scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D[4] = keyvaluepair_value
        } else if (keyvaluepair_key == network_DataPacket_Rcvd_FieldNames_ArrayListOfText[5]) {
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            // 5:S2R
            scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D[5] = keyvaluepair_value
        } else if (keyvaluepair_key == network_DataPacket_Rcvd_FieldNames_ArrayListOfText[6]) {
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            // 6:S7L
            scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D[6] = keyvaluepair_value
        } else if (keyvaluepair_key == network_DataPacket_Rcvd_FieldNames_ArrayListOfText[7]) {
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            // 7:S6R
            scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D[7] = keyvaluepair_value
        }
    }
}
// Pad field with spaces to fixed width, use "-" for empty values
// jwc-26-0828-1420: REPLACED - padField used a SHARED GLOBAL as its working buffer. \/
// Same defect class as health_Pad_Fn / health_PadRight_Fn, fixed at jwc-26-0828-0010: the function
// wrote the module-level `result` (declared far below) AND looped on that same global's length:
//     result = value
//     while (result.length < width) { result = "" + result + " " }
// If two fibers are inside it at once, each loop's EXIT CONDITION is a variable the other is
// rewriting, so one can spin indefinitely while the scheduler keeps every other fiber running.
//
// WHY THIS MATTERS NOW, AND WHY IT IS LATENT RATHER THAN OBSERVED (user-raised):
//   - padField is called ONLY from renderPage_NetAll, 6 times per bot row.
//   - NET_ALL has FIVE callers (Up, Down, Menu, switchToPage, the 1500ms timer) and -- unlike
//     renderPage_NetMy -- had no concurrent-render guard until this same commit.
//   - Exposure scales with bot count exactly as the user suspected: at 2-3 bots that is ~12-18
//     calls per render and MAX_CONSOLE_LINES (6) means the page never scrolls, so there are no
//     button-driven renders at all. Above 6 bots it is up to 36 calls per render PLUS scrolling
//     adds Up/Down renders on top of the timer. The collision window widens on both axes.
// NET_ALL is NOT freezing today. This is preventive: a known-bad pattern, already proven fixable,
// on the page about to see more bots than the test bench ever had.
// ORIGINAL:
// function padField (value: string, width: number) {
//     if (!(true) || value == "" || value == "0") {
//         // Use "-" for empty/zero values
//         result = "-"
//     } else {
//         result = value
//     }
//     // Manual padding with spaces to reach desired width
//     while (result.length < width) {
//         result = "" + result + " "
//     }
//     return result
// }
function padField (value: string, width: number) {
    let padField_Local_Str = ""
    if (!(true) || value == "" || value == "0") {
        padField_Local_Str = "-"
    } else {
        padField_Local_Str = value
    }
    while (padField_Local_Str.length < width) {
        padField_Local_Str = "" + padField_Local_Str + " "
    }
    return padField_Local_Str
}
// jwc-26-0828-1420: REPLACED /\
// jwc-26-0727-1840: NEW render instrumentation helpers. \/
// Called as the FIRST and LAST statement of every render function. MEASURE-ONLY: neither
// one blocks, skips or reorders a render -- behavior is byte-for-byte what it was, we just
// now know how often renders happen, how long they take, and whether two fibers are ever
// inside a render at the same time.
function health_RenderEnter_Fn () {
    // Already inside a render? Then a second fiber (radio RX / controller event / game
    // update) has entered concurrently. That is the collision we are hunting.
    if (render_Busy_Bool) {
        render_Overlap_Int += 1
    }
    render_Busy_Bool = true
    render_StartMs_Int = control.millis()
    // jwc-26-0827-2250: NEW - in-render trap, armed only for the page under investigation. \/
    // Writes a flash marker BEFORE the render body runs, cleared in health_RenderExit_Fn. If the
    // device is found at boot with this still set, the previous run died INSIDE a render of that
    // page -- which is the fork the recorder could not distinguish before: a hang in the render
    // itself (e.g. the NET_MY row loop) versus a death between renders in a timer or handler.
    // Gated on the kind string so the write cost lands only where we are hunting.
    crash_InRenderArmed_Bool = false
    if (crash_InRenderTrap_Kind_Str != "" && ctrl_CurrentKind_Fn() == crash_InRenderTrap_Kind_Str) {
        crash_InRenderArmed_Bool = true
        health_WriteNumber_Fn("crashRndr", currentPage)
    }
    // jwc-26-0827-2250: NEW /\
}
function health_RenderExit_Fn () {
    render_Ms_Last_Int = control.millis() - render_StartMs_Int
    if (render_Ms_Last_Int > render_Ms_Max_Int) {
        render_Ms_Max_Int = render_Ms_Last_Int
    }
    render_Count_Window_Int += 1
    // jwc-26-0827-0650: NEW - sum real elapsed render ms into the 1-second window, so
    // render_Load_Pct_Int can be exact at any refresh interval. See render_Ms_Window_Int's
    // declaration for why this is summed rather than derived from the per-second render count.
    render_Ms_Window_Int += render_Ms_Last_Int
    // jwc-26-0827-0650: NEW /\
    render_Busy_Bool = false
    // jwc-26-0827-2250: NEW - disarm the in-render trap set in health_RenderEnter_Fn. \/
    // Keyed off the flag rather than re-testing the kind, so a page switch that lands mid-render
    // cannot leave the marker armed forever and manufacture a false "died in render" at next boot.
    if (crash_InRenderArmed_Bool) {
        crash_InRenderArmed_Bool = false
        health_WriteNumber_Fn("crashRndr", -1)
    }
    // jwc-26-0827-2250: NEW /\
}
// jwc-26-0827-0650: NEW - every settings write in this file goes through one of these two, so
// the flash counters on Health_3 cover ALL writes rather than a sampled subset. \/
// Flash appends are normally ~8ms; the store's periodic COMPACTION (erase + rewrite) measured
// ~470ms on hardware 26-0826. Bracketing with control.millis() is the same technique
// health_RenderEnter_Fn/health_RenderExit_Fn already use for redraws, so this introduces no new
// mechanism -- just applies the existing one to the other known stall source.
function health_WriteNumber_Fn (keyArg: string, valueArg: number) {
    let flashStart_Ms_Int = control.millis()
    settings.writeNumber(keyArg, valueArg)
    flash_Last_Ms_Int = control.millis() - flashStart_Ms_Int
    if (flash_Last_Ms_Int > flash_Max_Ms_Int) {
        flash_Max_Ms_Int = flash_Last_Ms_Int
    }
    flash_Count_Total_Int += 1
}
function health_WriteString_Fn (keyArg: string, valueArg: string) {
    let flashStart_Ms_Int = control.millis()
    settings.writeString(keyArg, valueArg)
    flash_Last_Ms_Int = control.millis() - flashStart_Ms_Int
    if (flash_Last_Ms_Int > flash_Max_Ms_Int) {
        flash_Max_Ms_Int = flash_Last_Ms_Int
    }
    flash_Count_Total_Int += 1
}
// jwc-26-0827-0650: NEW /\
// Called next to every live radio.sendString(). Counts controller-originated air time --
// note the drive loop alone fires 20x/sec while a D-pad direction is held, and each
// sendDriveCommand() also performs two radio.setGroup() switches.
function health_CountTx_Fn () {
    tx_Count_Window_Int += 1
    tx_Total_Int += 1
}
// Right-align a number into a fixed-width field.
// NOTE: deliberately NOT padField() -- that one renders "0" as "-", but on the health page
// a zero is a real and important reading ("Ovl 0" = no collisions observed).
// jwc-26-0828-0010: REPLACED - use a LOCAL buffer instead of the shared global netMy_PadStr. \/
// THE ENTRY-TIME SCREEN G FREEZE. Crash report 26-0828: "Health_3 > NET_MY / DIED switching",
// "In render YES NET_MY", "Sys alive +75s after transition began", "Up4s / RX0".
//
// This function and health_PadRight_Fn below both used the module-global netMy_PadStr as their
// working buffer, AND both loop on that same global's length. health_PadZero_Fn, immediately
// below, already used a local -- so this was an inconsistency, not a house style.
//
// Two fibers can be inside these helpers at once: the 1500ms timer rendering Health_* (which
// calls health_Row_Fn -> health_Pad_Fn six times) and a button handler that switches pages and
// renders NET_MY. When that happens, each loop's EXIT CONDITION is a variable the other fiber
// keeps resetting, so one of them can spin forever. The scheduler stays healthy and every other
// fiber keeps running -- which is precisely what "Sys alive +75s" recorded: not a dead device,
// one stuck fiber. A panic would have taken the heartbeat down with it.
//
// WHY THIS IS NOT THE BUG FIXED AT jwc-26-0827-2330: that one needed the message log at its
// 40-entry cap so the radio trim would run. This crash was at Up4s with RX0 -- a near-empty log,
// where that code path cannot execute at all. Two distinct bugs on the same screen.
//
// WHY I PREVIOUSLY DISMISSED THIS: the "overlaps 0" reading. That was a bad inference. The crash
// snapshot is written BEFORE switchToPage, so it describes the state ENTERING the transition; an
// overlap occurring during the transition is written after, and could never have appeared in it.
// render_Overlap_Int never had a chance to report this.
//
// ORIGINAL: netMy_PadStr = "" + valueArg
// ORIGINAL: while (netMy_PadStr.length < width) {
// ORIGINAL:     netMy_PadStr = " " + netMy_PadStr
// ORIGINAL: }
// ORIGINAL: return netMy_PadStr
function health_Pad_Fn (valueArg: number, width: number) {
    let healthPad_Local_Str = "" + valueArg
    while (healthPad_Local_Str.length < width) {
        healthPad_Local_Str = " " + healthPad_Local_Str
    }
    return healthPad_Local_Str
}
// jwc-26-0828-0010: REPLACED /\
// jwc-26-0801-1900: NEW - zero-pad (health_Pad_Fn above space-pads, deliberately, for a
// different screen where a leading zero vs. blank matters). Needed for the LAN_MY_2 msg-range
// badge, e.g. health_PadZero_Fn(37, 4) -> "0037".
function health_PadZero_Fn (valueArg: number, width: number) {
    let s = "" + valueArg
    while (s.length < width) {
        s = "0" + s
    }
    return s
}
// Traffic-light colour for a metric: green(7) below warnAt, yellow(5) at/above warnAt,
// red(2) at/above badAt.
// jwc-26-0825-1130: NEW - "LOWER is worse" companion to health_Color_Fn below, which is
// "higher is worse". Needed because the two health stats are ratios where a HIGH value is good:
// CPU/render 30/30 is healthy and 12/30 is bad, and RX observed/expected likewise. Contorting the
// existing helper's call sites to invert would have been less readable than a second function.
//
// Bands: >=95% green(7), >=80% yellow(5), >=50% ORANGE(4), below that red(2). Orange is the
// high-alert band asked for -- it reads distinctly against the existing green/yellow/red rows.
// An expected of 0 returns dim(13) rather than dividing by zero: with no live bots there is no
// meaningful ratio to report, and dim correctly says "no signal" instead of falsely alarming.
// jwc-26-0830-1940: 1-decimal string for the MsgRx whole-run average (5 -> "5.0", 4.97 -> "5.0").
function netStat_Fmt1_Fn (xArg: number) {
    let netStat_Tenths_Int = Math.round(xArg * 10)
    return "" + Math.floor(netStat_Tenths_Int / 10) + "." + (netStat_Tenths_Int % 10)
}
// jwc-26-0830-1940: build the shared "MsgRx AA BBBB CCCC DDDs" stat row string (used by NET_ALL + NET_MY).
// AA = last-second RX, BBBB = total since Menu reset, CCCC = total/elapsed avg, DDD = elapsed seconds.
function netStat_MsgRxRow_Fn () {
    let netStat_ElapsedSec_Int = Math.floor((control.millis() - rx_RunStartMs) / 1000)
    let netStat_Avg_Num = netStat_ElapsedSec_Int > 0 ? rx_Total_Int / netStat_ElapsedSec_Int : 0
    return "MsgRx " + health_PadZero_Fn(rx_Rate_PerSec_Int, 2) + " " + health_PadZero_Fn(rx_Total_Int, 4) + " " + netStat_Fmt1_Fn(netStat_Avg_Num) + " " + netStat_ElapsedSec_Int + "s"
}
// jwc-26-0830-2040: shared reset for the MsgRx no-loss stat -- zero the total, restart the whole-run
// average clock. Called from NET_MY's Menu:Clr and NET_ALL's <>:Clr (Left+Right) combo.
function netStat_ResetRx_Fn () {
    rx_Total_Int = 0
    rx_RunStartMs = control.millis()
}
function health_ColorLow_Fn (actualArg: number, expectedArg: number) {
    if (expectedArg <= 0) {
        return 13
    }
    let ratio_Num = actualArg / expectedArg
    if (ratio_Num >= 0.95) {
        return 7
    }
    if (ratio_Num >= 0.80) {
        return 5
    }
    if (ratio_Num >= 0.50) {
        return 4
    }
    return 2
}
// jwc-26-0825-1130: NEW /\
function health_Color_Fn (valueArg: number, warnAt: number, badAt: number) {
    if (valueArg >= badAt) {
        return 2
    }
    if (valueArg >= warnAt) {
        return 5
    }
    return 7
}
// For a row carrying two metrics: keep the more severe of the two colours.
function health_WorstColor_Fn (colorA: number, colorB: number) {
    if (colorA == 2 || colorB == 2) {
        return 2
    }
    if (colorA == 5 || colorB == 5) {
        return 5
    }
    return 7
}
// jwc-26-0728-1300: NEW - true left-justification for DEBUG's data rows. \/
// PROBLEM: textsprite.setPosition(x,y) centers on x, not left-anchors. health_Row_Fn was
// centering every row at the SAME x using EACH row's own natural length -- so a short row
// and a long row land with different left edges (ragged, not left-justified), and the
// widest row can clip off the right edge of the 160px screen.
// FIX: right-pad every row's string out to a single SHARED fixed width before centering.
// Equal-length strings centered at the same x always share the same left edge, regardless
// of exact font pixel metrics -- this is the same trick renderPage_NetAll already uses
// (its padField-based botLine is always a fixed 27 chars), just generalized here since
// DEBUG's rows aren't naturally fixed-width.
// jwc-26-0728-1600: REPLACED 29 -> 25. \/
// An on-device photo showed EVERY row clipping on both screen edges: this constant had
// grown to 29 (the widest row's length after the "Render"/"Heart" renames) but was never
// re-validated against the actual 160px screen -- the very first DEBUG screenshot, before
// any relabeling, proved 26 chars renders fully visible at this same x=81 anchor (~6px per
// char at this font size), so 29 was already 3 chars past the known-safe boundary. Trimmed
// the Render and Heart rows (their content, not just this target) down to 25 each, 1 char
// under the proven-safe 26, for a small margin. ORIGINAL: let LAN_MY_1_ROW_WIDTH_INT = 29
let LAN_MY_1_ROW_WIDTH_INT = 25
// jwc-26-0728-1600: REPLACED /\
// Right-pad a string to a fixed width with trailing spaces (left-align within that width).
// jwc-26-0828-0010: REPLACED - local buffer, same reason as health_Pad_Fn above. \/
// This is the more dangerous of the two in NET_MY's row loop, because it is called with a string
// that is already close to `width`: the loop may only need one or two iterations normally, but if
// another fiber resets the shared global to something short mid-loop it starts over, and can be
// reset again indefinitely. See health_Pad_Fn's note for the full diagnosis.
// ORIGINAL: netMy_PadStr = strArg
// ORIGINAL: while (netMy_PadStr.length < width) {
// ORIGINAL:     netMy_PadStr = netMy_PadStr + " "
// ORIGINAL: }
// ORIGINAL: return netMy_PadStr
function health_PadRight_Fn (strArg: string, width: number) {
    let healthPadRight_Local_Str = strArg
    while (healthPadRight_Local_Str.length < width) {
        healthPadRight_Local_Str = healthPadRight_Local_Str + " "
    }
    return healthPadRight_Local_Str
}
// jwc-26-0828-0010: REPLACED /\
// jwc-26-0728-1300: NEW /\
// Emit one 8px data row on NETWORK_2 and advance the cursor. Reuses the health_RowSpr handle the
// same way renderPage_NetAll reuses botText -- the sprite lives on, only the handle moves.
function health_Row_Fn (lineArg: string, colorArg: number) {
    // jwc-26-0728-1300: REPLACED - right-pad to LAN_MY_1_ROW_WIDTH_INT before centering, so
    // every row shares the same left edge regardless of its own natural length. \/
    // ORIGINAL: health_RowSpr = textsprite.create(lineArg, 0, colorArg)
    health_RowSpr = textsprite.create(health_PadRight_Fn(lineArg, LAN_MY_1_ROW_WIDTH_INT), 0, colorArg)
    // jwc-26-0728-1300: REPLACED /\
    health_RowSpr.setMaxFontHeight(8)
    health_RowSpr.setPosition(81, health_YPos)
    health_YPos += 12
}
// jwc-26-0727-1840: NEW /\
// jwc-26-0727-1840: NEW health/telemetry counters for NETWORK_2 (page 4). \/
// MEASURE-ONLY -- nothing in this batch changes existing behavior. These exist so the
// Screen-4 white-screen lockup can be READ OFF THE DEVICE instead of inferred: radio load,
// render load, fiber stalls and sprite growth are all now visible on screen 5/5.
// Sampled and reset once per second by the health interval near the bottom of this file.
// --- Radio RX (incoming packets) ---
let rx_Count_Window_Int = 0
let rx_Rate_PerSec_Int = 0
let rx_Rate_Peak_Int = 0
let rx_Total_Int = 0
// jwc-26-0830-1940: run-start stamp for the MsgRx whole-run average (avg = rx_Total / elapsed).
// Reset alongside rx_Total_Int on the Menu clear. Boot value is fine (0 -> uptime-so-far).
let rx_RunStartMs = 0
// Packets whose header token carries no ":" separator. NOTE: these are still processed
// exactly as before -- this is a counter, not a filter -- but each one lands a junk row in
// scoreboard_BotsAll_ArrayListOfText_2D, which is never capped or pruned.
let rx_Bad_Int = 0
// Last raw packet received, of any type. Captured before the GET_BACK:/telemetry split (jwc-
// 26-0801-1300 renamed from "DAT:") so it reflects ALL inbound traffic, unlike
// network_DataPacket_Rcvd_Str which only ever holds the last telemetry packet (GET_BACK:
// replies return early and never reach that assignment).
let rx_LastMsg_Str = ""
// --- Radio TX (outgoing packets) ---
let tx_Count_Window_Int = 0
let tx_Rate_PerSec_Int = 0
let tx_Rate_Peak_Int = 0
let tx_Total_Int = 0
// --- Render load ---
let render_Count_Window_Int = 0
let render_Rate_PerSec_Int = 0
let render_Rate_Peak_Int = 0
// jwc-26-0827-0650: NEW - redraw LOAD, i.e. the share of the processor spent redrawing. \/
// This is the number that explains a stall, and it was the one thing the old NET_MY_1 never
// showed: cost-per-redraw and redraws-per-second were both on screen, but never multiplied
// together. On 26-0826 the page cost ~390ms per redraw at 2/sec = ~78% of the CPU spent on
// nothing but redrawing, which is what produced the freezes -- and finding that took ~12 rounds
// of inference because no row stated it.
// Accumulated as MILLISECONDS OF RENDER PER 1-SECOND WINDOW (summed in health_RenderExit_Fn,
// drained by the 1Hz sampler), NOT derived from render_Rate_PerSec_Int. That matters: the rate is
// an integer count per 1s window, so at the current 1500ms refresh it reads 0 or 1 and a
// cost x rate product would be wrong by up to 100%. Summing real elapsed ms is exact regardless
// of interval. ms-per-second / 10 == percent, so no division by 1000 and no floats are needed.
let render_Ms_Window_Int = 0
let render_Load_Pct_Int = 0
// jwc-26-0827-0650: NEW /\
// jwc-26-0827-0650: NEW - flash-write instrumentation, feeding Health_3 (Memory). \/
// A settings.writeNumber is normally ~8ms, but the store periodically COMPACTS (erase + rewrite)
// and that was measured at ~470ms on this hardware 26-0826. That cost is invisible in every other
// reading -- it only ever surfaced later as an unexplained tick gap, and cost three wrong theories
// to pin down by subtraction. Measuring it directly turns that into a number you can read.
// Written by health_WriteNumber_Fn / health_WriteString_Fn (every settings write goes through
// them), so the counters cover ALL writes, not a sampled subset.
let flash_Last_Ms_Int = 0
let flash_Max_Ms_Int = 0
let flash_Count_Total_Int = 0
// jwc-26-0827-0650: NEW /\
let render_Ms_Last_Int = 0
let render_Ms_Max_Int = 0
let render_StartMs_Int = 0
// render_Busy_Bool is raised on entry and cleared on exit of every render function. It does
// NOT block anything -- if a second fiber enters while it is already true, that IS a live
// concurrent render and render_Overlap_Int counts it.
// jwc-26-0728-1000: this counter is now known STRUCTURALLY dead -- MakeCode fibers are
// cooperative and no render path contains a yield point, so render-vs-render overlap is
// mechanically impossible; it was always going to read 0. No longer shown on DEBUG (that
// row was reused for a live heartbeat-gap indicator); left computed here in case that
// changes, but it isn't the signal to watch for the Screen-4 lockup anymore.
// (Caveat: on an overlap the inner render clobbers render_StartMs_Int, so the outer one's
// reported ms is short. The overlap counter is the signal that matters there.)
// jwc-26-0827-1140: NEW - run-loop rate (fps), the controller counterpart to the bot row. \/
// Counted in game.onUpdate(), which the Arcade engine runs ONCE PER FRAME with no interval
// check (verified in pxt-common-packages libs/game/gameutil.ts). The engine targets a 20ms frame
// (eventcontext.ts: delay = Math.max(1, 20 - runtime)), so ~50 fps is healthy -- a real property
// of the runtime, not a threshold anyone picked.
// Chosen over the 100ms tick rate deliberately: that timer exists to age bot rows for the NET_ALL
// Age column (cycle_Current_Int vs NET_STALE_AGE_CYCLES_INT = 5 seconds), so its 100ms interval is
// load-bearing for a feature and cannot be retuned for measurement purposes. Frames also sample
// 5x more often, catching stalls a 10/sec tick can sit straight through.
let runLoop_Count_Int = 0
let runLoop_Rate_Fps_Int = 0
let runLoop_FPS_EXPECTED_INT = 50
// ============================================================================
// SCREEN-REFRESH (redraw) INTERVAL, in ms.  *** DO NOT SET BELOW 1500. ***
// ============================================================================
// This paces how often the screen repaints. Each repaint of NET_ALL runs the
// bubble-sort over the whole bot list (sortBotsByName, O(N^2)) plus a full
// redraw -- so a SMALLER number here means that heavy work runs MORE often,
// which is exactly what starves the redraw loop under a message flood.
//
// HISTORY -- read before you change this:
//   * The original value was 500ms. It was slowed to 1500ms *as a freeze guard*.
//   * jwc-26-0830-1350: I put it BACK to 500 (to sample MsgRx faster). REGRESSION.
//     Crash report 26-0830 proved it: DIED switching Health_3 -> NET_MY, Lag
//     828ms peak gap, Bots31, uptime 10s -- an acute redraw stall on a page
//     switch, at only 30 bots, because 500ms tripled the redraw load.
//   * jwc-26-0830-2120: 500 -> 2000 (per user, "play it safe"). Fixed it.
//
// WHY SLOWER IS SAFE FOR THE NO-LOSS TEST: MsgRx BBBB (total) is CUMULATIVE --
// read it at any moment, the repaint rate does not affect its accuracy. A
// slower refresh only makes the bouncing per-second number update less often,
// and that number was never the reliable signal anyway.
//
// So: 2000 (or higher) is the safe zone. 1500 is the floor. NEVER go below 1500
// to "see the numbers better" -- that is the exact mistake that caused the
// regression above. The real cure is the bubble sort / bot-list cap / page-
// switch flash writes, NOT a faster refresh.
let DATA_REFRESH_MS_INT = 2000
// jwc-26-0827-1320: NEW - RunLoop LOW-WATER MARK. \/
// runLoop_Rate_Fps_Int is the CURRENT reading only, so a stall that has passed leaves no trace --
// the same blind spot the live tick gap had (it read 105ms while the true peak was 1068ms).
// Paired with Health_1's "Redraw load" and the bot's drive timing, a low min says the loop fell
// over; what it fell over FROM is what the other rows are for.
// First sample is discarded (see the 1Hz sampler): it covers the boot second, which includes
// scene setup and the splash and would pin the mark at a meaningless number forever.
let runLoop_Fps_Min_Int = 0
let runLoop_Samples_Seen_Int = 0
// jwc-26-0827-1320: NEW /\
// jwc-26-0827-1140: NEW /\
let render_Busy_Bool = false
let render_Overlap_Int = 0
// jwc-26-0828-0500: NEW - count renders SKIPPED because another was already in flight. \/
// render_Overlap_Int cannot answer "do renders actually collide?" any more, because the guards
// added at jwc-26-0828-0110/0500 return BEFORE health_RenderEnter_Fn -- so a prevented collision is
// never counted as an overlap. This counter is the replacement, and it is the measurement the whole
// re-entrancy theory has been missing: every crash report so far showed "overlaps 0", but the crash
// snapshot is written at the last page TRANSITION, so overlaps occurring while resident on a page
// were never captured. Nothing has ever displayed either counter live.
// Shown on Health_1's Redraw row. If this climbs while sitting on NET_MY, collisions are real and
// are now being prevented. If it stays 0, re-entrancy is NOT the mechanism and the search moves on.
let render_Skipped_Int = 0
// jwc-26-0828-0500: NEW /\
// jwc-26-0827-2250: NEW - crash-recorder constants for the residency marker and in-render trap. \/
// WHY: the recorder only ever covered the switchToPage() window. The moment a page finished
// loading, "crashAt" went back to -1, so a freeze while SITTING on a page -- which is what a
// timer-driven freeze is -- left nothing for the boot check to find. Two freezes on Screen G
// (NET_MY) produced no report at all for exactly this reason. See the boot block and the
// deferred page-switch consumer for the two halves of the fix.
//
// crashAt encoding after this change:
//     -1              consumed / clean (boot re-arm, and the Health reset helper)
//     0 .. 1099       died MID-TRANSITION, value is from*100 + to
//     20000 + page    died while RESIDENT on that page (new)
// 20000 is far clear of the 1010 maximum a real transition can produce (10*100 + 10 with 11
// pages), so the three ranges can never be confused for one another.
let crash_RESIDENT_BASE_INT = 20000
// The in-render trap is the ONE part of this that costs flash writes: 2 per render, and only
// while sitting on the page named here. It cannot be folded into the 20s heartbeat, because a
// hang inside a render also prevents the very heartbeat that would have recorded it -- the
// marker has to be on flash BEFORE the render starts or it is worthless.
// Set to "" to disable. This is a HUNTING TOOL, not permanent instrumentation: turn it off once
// the NET_MY freeze is identified, so the flash store stops taking ~80 writes/min on that page.
// jwc-26-0828-0620: DISARMED - trap set to "" (was "netMy2"). \/
// It did its job: five crash reports in a row read "In render YES NET_MY", so the hang being inside
// a render is established and does not need re-proving.
// WHY IT HAS TO COME OFF NOW: it costs 2 flash writes per render, ~80/min while sitting on NET_MY,
// and the peak-gap figure has been climbing across reports -- 782, 824, 880, 903, and now 1178ms at
// only 79s uptime, the worst reading at nearly the lowest uptime. Roughly 100 writes went into the
// settings store during those 79 seconds. Flash appends are ~8ms but compaction is ~470ms, and more
// writes means compaction fires more often. The diagnostic is now a plausible contributor to the
// stalls it is supposed to be measuring, and it has to be removed before its readings mean anything.
// Re-arm by setting this back to "netMy2" if the hang location ever needs re-confirming.
// ORIGINAL: let crash_InRenderTrap_Kind_Str = "netMy2"
let crash_InRenderTrap_Kind_Str = ""
let crash_InRenderArmed_Bool = false
// jwc-26-0827-2250: NEW /\
// jwc-26-0827-0650: NEW - sprite handles for the three Health_* screens. \/
// Deliberately NOT reusing the lan_My_1_* handles the retired NET_MY_1 used: three screens now
// share this set, and giving them their own names keeps it obvious which page owns what. The row
// sprites themselves still go through health_Row_Fn (and so still use health_RowSpr/_YPos), since
// that helper's 25-char pad and x=81 anchor are exactly what these screens want.
let health_TitleSpr: TextSprite = null
let health_SubtitleSpr: TextSprite = null
let health_BotIdSpr: TextSprite = null
let health_PageNumSpr: TextSprite = null
let health_RunLoopSpr: TextSprite = null
let health_NavA: TextSprite = null
let health_NavMenu: TextSprite = null
let health_NavB: TextSprite = null
// jwc-26-0827-0650: NEW /\
// jwc-26-0728-0130: page switch requested by a button handler, to be performed by the game
// fiber's 50ms loop. -1 = nothing pending. See the A/B handlers.
// NOTE on render_Overlap_Int above: even before it was known structurally dead, "Ovl 0"
// never proved overlaps couldn't happen -- the counter can only be DISPLAYED if the
// device survives to render again, so a fatal overlap increments it and then dies before
// it can ever be shown (and reset zeroes it). It only
// ever proved that no HARMLESS overlap occurred.
let pendingPage_Int = -1
// jwc-26-0728-0700: NEW - flight recorder. \/
// LESSON from four failed theories (26-0727/26-0728-0130): MakeCode fibers are
// COOPERATIVE and no render path contains a yield point, so a render-vs-render race is
// mechanically impossible -- render_Overlap_Int is structurally always 0, and the
// pendingPage_Int deferral above could never have fixed a race that doesn't exist. The
// death is therefore BELOW the TS layer (a runtime panic or a driver hang), and it can
// only be caught by something that SURVIVES the hardware reset: flash.
// crash_LastScreenSwitch_Int encodes the in-flight transition as (from*10 + to), written
// to flash immediately before switchToPage() and cleared immediately after. If the
// device dies mid-switchToPage, the marker is still on flash at the next boot; if it
// dies anywhere else, the marker was already cleared and boot sees a clean -1.
// pendingPage_Target_Int holds the page captured OUT of pendingPage_Int before the
// (long, ~200ms) switchToPage() call runs, so pendingPage_Int itself is cleared to -1
// BEFORE switchToPage rather than after -- a button pressed while switchToPage is
// executing queues its event fiber-side and is not clobbered by a late "-1" write once
// that fiber finally runs.
let crash_LastScreenSwitch_Int = -1
let pendingPage_Target_Int = -1
// jwc-26-0810-2350: NEW - Mod_1/2/3 (Calibrate pages 2/3/4) entry lag fix. Renders once
// immediately (stale-but-visible), sets this instead of blocking switchToPage() on the up-to-
// 500ms GET_ALL wait. -1 = nothing pending; 2/3/4 = that Mod page still needs its GET_ALL fetch
// + re-render, done on a LATER tick of game.onUpdateInterval(50,...) so the immediate render
// gets a real frame boundary (and therefore an actual flush to the physical screen) before the
// wait begins -- two render calls inside the SAME tick were tried first and made no visible
// difference on hardware, since nothing flushes mid-tick. See that block's own comment for the
// full mechanism and why this needed a second tick, not just a second render call.
let pendingModRefresh_PageNum_Int = -1
// jwc-26-0810-2350: NEW /\
// Persistent death count, read back from flash at boot; survives across resets.
let crash_Count_Int = 0
// Which transition the LAST detected death was on, held for the rest of this session so
// DEBUG can display it. Distinct from crash_LastScreenSwitch_Int, which doubles as the
// live in-flight marker and gets cleared back to -1 immediately after each boot-time
// read/switchToPage cycle. -1 = no death this session (session-only; not flash-backed --
// the boot splash is the durable record of when it happened).
let crash_LastDeathTransition_Int = -1
// jwc-26-0728-0700: NEW /\
// jwc-26-0728-1000: NEW - independent heartbeat, on top of the transition marker above. \/
// CONFIRMED (user report): the micro:bit's LED matrix has been blank on every freeze --
// no sad-face/panic code has ever fired. That rules out a MakeCode/CODAL panic and
// confirms this is a genuine hang. It also exposes a gap in the marker above: the actual
// pixel flush to the physical ST7735 over SPI happens in the ENGINE's own per-frame step,
// which runs AFTER switchToPage() already returns and crashAt is already cleared -- if
// the hang is there, the marker shows nothing even though a real freeze just happened.
// This heartbeat is a SEPARATE, transition-INdependent "still alive" signal: as long as
// the game/update fiber keeps getting scheduled at all, "hbUp" on flash keeps advancing.
// At boot, comparing it against a detected crash's own crashUp snapshot answers a
// question the transition marker alone cannot: did the WHOLE scheduler freeze right at
// the transition (heartbeat never ticks again), or did the system stay alive for a while
// afterward before dying somewhere else (heartbeat keeps ticking past crashUp)?
// heartbeat_LastMs_Int is LIVE only (control.millis(), no flash) -- feeds the "Hb Xs ago"
// row on DEBUG so a stall becomes visible WHILE the device is still responsive, not just
// after a reset.
let heartbeat_LastMs_Int = 0
// jwc-26-0728-1000: NEW /\
// --- Fiber-stall / memory proxies ---
// Worst gap seen between consecutive 100ms cycle ticks. Nominal is 100. A gap well above
// that means the game update fiber was blocked -- the freeze precursor.
let tick_Last_Ms_Int = 0
// jwc-26-0901-1940: REMOVED, per user -- the since-boot peak had no readers left and its value
// in the crash report was misleading (see the 100ms tick and the crashSnap writer).
// ORIGINAL: let tick_Gap_Max_Ms_Int = 0
// jwc-26-0728-1800: NEW - live (most-recent-tick) gap, alongside the running max above.
// Feeds DEBUG's "Lag" row (live value + peak value + excess-over-100ms percentage).
let tick_Gap_Last_Ms_Int = 0
// jwc-26-0728-1800: NEW /\
// Live text-sprite count; expected <= ~19. A climbing value means sprites are leaking.
// (Arcade exposes no free-heap number, so this and tick_Gap_Max_Ms_Int are the proxies.)
let health_SpriteCount_Int = 0
// jwc-26-0728-1800: REMOVED - health_Stale_Count_Int / NET_STALE_AGE_CYCLES_INT ("Idle" on
// DEBUG). Was a secondary network-quality signal (bot rows gone quiet), not tied to the
// scheduler-stall/freeze investigation this build exists for; removed by request rather
// than kept dark. \/
// ORIGINAL:
// // Bot rows older than NET_STALE_AGE_CYCLES_INT (cycle_Current_Int ticks every 100ms).
// let health_Stale_Count_Int = 0
// let NET_STALE_AGE_CYCLES_INT = 50
// jwc-26-0728-1800: REMOVED /\
let health_Uptime_Sec_Int = 0
// --- renderPage4_Network2 sprite handles + scratch ---
// jwc-26-0801-1900 (ARCHIVED): RENAMED - net2* -> lan__Ch_Admin_* (screen renamed DEBUG_1 ->
// LAN-ADMIN_CH), EXCEPT netMy_PadStr, netMy_Nav1, netMy_Nav2, netMy_Nav2B (shared with
// renderPage_NetMy -- see below, exclusion list unchanged since). Old n-e-t-2-prefixed names,
// for reference (spelled with separators so this note survives any future bulk find/replace):
// n-e-t-2 Title/Sub/PageNum/Row/Ver/MenuReset/LineStr/YPos/Mins/Secs, and the all-caps
// N-E-T-2_ROW_WIDTH_INT.
// jwc-26-0801-2040: RENAMED - lan__Ch_Admin_* -> lan_My_1_* (screen renamed again, LAN-ADMIN_CH
// -> LAN_MY_1).
let health_TitleOld: TextSprite = null
let health_SubOld: TextSprite = null
let health_PageNumOld: TextSprite = null
let health_RowSpr: TextSprite = null
let netMy_Nav1: TextSprite = null
let netMy_Nav2: TextSprite = null
// jwc-26-0728-1400: NEW - split nav-row-2 handles (left "A:Next" + right "B:Prev") plus
// DEBUG's re-added version-number sprite, centered between them on the same row. \/
let netMy_Nav2B: TextSprite = null
// jwc-26-0728-1900: REPLACED - netMy_VerMid moved off row 10 (now row 10's middle slot is
// "MENU:Reset" instead) onto row 9, right-justified alongside Crash. \/
// ORIGINAL: let netMy_VerMid: TextSprite = null
let health_VerOld: TextSprite = null
let health_MenuResetOld: TextSprite = null
// jwc-26-0728-1900: REPLACED /\
// jwc-26-0728-1400: NEW /\
let health_LineStr = ""
let health_YPos = 0
// jwc-26-0828-0010: RETIRED - netMy_PadStr, the shared pad buffer. \/
// Was the working buffer for health_Pad_Fn and health_PadRight_Fn, which also LOOPED on its
// length. Two fibers inside those helpers at once could reset each other's loop condition
// indefinitely -- the entry-time Screen G freeze. Both now use locals, so nothing reads or writes
// this any more (verified: zero live references outside this line). Kept as a comment rather than
// deleted so the name is still greppable against the crash reports that led here.
// ORIGINAL: let netMy_PadStr = ""
// jwc-26-0828-0010: RETIRED /\
let health_Mins = 0
let health_Secs = 0
// jwc-26-0727-1840: NEW /\
// jwc-26-0801-0830: NEW - renderPage_NetMy (DEBUG_2, page idx 5) sprite handles + scratch, plus
// the message log itself. The log is appended to from radio.onReceivedString (cheap, no
// render call there -- see the 26-0727-1840 note above network_Rx_Processing_Func's caller
// about why per-packet rendering caused 940ms stalls); rendering only happens on page entry
// and via the 500ms timer, same pattern as DEBUG_1/Network.
// jwc-26-0801-1900 (ARCHIVED): RENAMED - the old d-e-b-u-g-2 prefix on every identifier below
// (spelled with separators so this note survives any future bulk find/replace) -> lan__Ch_Your_,
// since the screen was renamed DEBUG_2 -> LAN-YOUR_CH. Every one of these is exclusive to
// renderPage_NetMy + its own currentPage==5 button-handler branches + its own log-append code
// in radio.onReceivedString -- none are shared with the other screen, so no exclusions needed
// here (contrast the net2* rename above, which had to carve out 4 shared identifiers).
// jwc-26-0801-2040: RENAMED - lan__Ch_Your_* -> lan_My_2_* (screen renamed again, LAN-YOUR_CH ->
// LAN_MY_2).
// jwc-26-0828-1130: RETIRED the NET_MY sprite handles the rebuild no longer creates. \/
// The page now draws its header through health_Header_Fn and its rows through health_Row_Fn (the
// proven Health idiom), which own their own sprite handles, so these eight became unreferenced:
//   Title/Sub/PageNum -> health_Header_Fn's own handles
//   Row/YPos          -> health_Row_Fn's own handles (health_RowSpr / health_YPos)
//   UpArrow/DownArrow -> scrolling is gone entirely
//   MsgBadge          -> the seq-range badge is gone; sequence numbers live on each row instead
// netMy_Nav1/Nav2/Nav2B are deliberately KEPT and still used, since the rebuilt nav row writes its
// own sprites (the MENU label is dynamic, so health_NavRow_Fn could not be reused verbatim).
// Verified zero live readers before removing.
// ORIGINAL:
// let netMy_Title: TextSprite = null
// let netMy_Sub: TextSprite = null
// let netMy_PageNum: TextSprite = null
// let netMy_Row: TextSprite = null
// let netMy_UpArrow: TextSprite = null
// let netMy_DownArrow: TextSprite = null
// // jwc-26-0801-1200: NEW - "msgs ####" total-count badge, now its own sprite (row2, right-
// // justified) instead of borrowing netMy_Sub's slot.
// let netMy_MsgBadge: TextSprite = null
// let netMy_YPos = 0
// jwc-26-0828-1130: RETIRED /\n// Capped so memory doesn't grow unbounded over a long session (unlike scoreboard_BotsAll_ArrayListOfText_2D, which is documented elsewhere in this file as uncapped/unpruned -- deliberately not repeating that here).
let netMy_MsgLog_MAX_INT = 40
let netMy_MsgLog_ArrayOfText: string[] = []
// jwc-26-0801-1130: NEW - parallel array holding each logged message's own sequence number
// (its position in the all-time received-message count, not its position in this capped
// array), so the "#### " row prefix stays meaningful even after older entries get evicted.
// Always pushed/removeAt(0)'d in lockstep with netMy_MsgLog_ArrayOfText.
// jwc-26-0828-1130: RETIRED - unreferenced after the NET_MY rebuild (fixed tail view,
// derived sequence numbers, no scrolling, no dirty check). Verified zero live readers.
// ORIGINAL: let netMy_MsgSeqNum_ArrayOfNum: number[] = []
// Total messages ever logged (never reset except by Menu:Clear) -- the running counter that
// feeds both the "#### " row prefix (via the array above) and the "msgs ####" title-bar badge.
let netMy_MsgTotalCount_Int_QuestGlobal = 0
// jwc-26-0828-1130: RETIRED - unreferenced after the NET_MY rebuild (fixed tail view,
// derived sequence numbers, no scrolling, no dirty check). Verified zero live readers.
// ORIGINAL: let netMy_ScrollOffset_Int = 0
// jwc-26-0801-1240 (ARCHIVED): NEW - true/false auto-follow flag, one write site per button
// handler (4 of them) plus Menu:Clear -- replaced below by a design with a single source of
// truth instead of scattered flag bookkeeping.
// jwc-26-0801-1440: REPLACED - stores maxScroll AS OF the last render. renderPage_NetMy alone
// derives "was the view already showing the newest row" by comparing the CURRENT scrollOffset
// against this stored value (>=  means yes), and only then re-pins to the fresh max -- so
// "auto-scroll only when the max row# is showing" is one condition in one place, not something
// 4 separate button handlers each have to remember to set/clear correctly. Up/Down/Left/Right
// now just move netMy_ScrollOffset_Int directly; Right uses a large sentinel so the same
// >= comparison always resolves to "yes, follow." \/
// jwc-26-0828-1130: RETIRED - unreferenced after the NET_MY rebuild (fixed tail view,
// derived sequence numbers, no scrolling, no dirty check). Verified zero live readers.
// ORIGINAL: let netMy_LastKnownMaxScroll_Int = 0
// jwc-26-0827-1530: NEW - last-drawn signature for renderPage_NetMy's dirty check. \/
// MUST be cleared whenever the page is (re)entered: every render on ANY page begins with
// sprites.destroyAllSpritesOfKind, so after visiting another page this page's sprites are gone
// even though its DATA may be unchanged. Without the reset, the key would still match, the render
// would be skipped, and the user would be left looking at the previous page's pixels.
// See the invalidation in switchToPage's netMy2 branch.
// jwc-26-0828-1130: RETIRED - unreferenced after the NET_MY rebuild (fixed tail view,
// derived sequence numbers, no scrolling, no dirty check). Verified zero live readers.
// ORIGINAL: let netMy_LastRenderKey_Str = ""
// jwc-26-0827-1530: NEW /\
// jwc-26-0801-1440: REPLACED /\
let _comment_String = ""
let _system_Github_VER_STRING = ""
let ctrlBtnAB_BlinkTicks_Int = 0
let ctrlBtnB_BlinkTicks_Int = 0
let blinkExpired_Bool = false
let ctrlBtnA_BlinkTicks_Int = 0
let prev_Ctrl1_MenuPressed_Bool = false
let menuPressedNow_Bool = false
let lastDriveRenderKey_Str = ""
let driveRenderKey_Str = ""
let driveIdleCount = 0
// jwc-26-0825-0230: NEW - Stage 2 send-on-change + keepalive state for the drive poll.
// driveLastSent_Str is the last direction actually TRANSMITTED (not merely held), so a change is
// detected against what the bot was really told. Cleared on release so the next press always
// sends immediately.
// The poll runs on a 50ms tick, so 10 ticks = 500ms = ~2Hz keepalive. Keep this comfortably
// SHORTER than the bot's watchdog window (~1.5s) or the bot will time out and stop mid-drive:
// at 2Hz the bot must miss 3 consecutive keepalives to false-trigger, which at ~95% delivery is
// roughly a 1-in-10000 event.
let driveLastSent_Str = ""
let driveKeepalive__50_MsecPerTick_TicksTotal_Int = 0
let DRIVE_KEEPALIVE__50_MSEC_PER_TICK__TICKS_TOTAL_INT = 10
// jwc-26-0825-0230: NEW /\
let isMoving = false
// jwc-26-0828-1420: RETIRED - the shared pad buffer, unreferenced now that padField uses a
// local. It was the last surviving instance of the shared-global-buffer pattern that caused
// the health_Pad_Fn hazard fixed at jwc-26-0828-0010. Verified zero live readers.
// ORIGINAL: let result = ""
let keyvaluepair_value = ""
let keyvaluepair_key = ""
let mod_Nav2: TextSprite = null
// jwc-26-0728-1400: NEW - split nav-row-2 right half
let mod_Nav2B: TextSprite = null
let mod_Nav1: TextSprite = null
let mod_S3: TextSprite = null
let mod_S2: TextSprite = null
let mod_S1: TextSprite = null
let mod_TT: TextSprite = null
let mod_TB: TextSprite = null
let mod_TF: TextSprite = null
let mod_MR: TextSprite = null
let mod_ML: TextSprite = null
let mod_MB: TextSprite = null
let mod_MF: TextSprite = null
let mod_Ch: TextSprite = null
let mod_DpadSpr: Sprite = null
let dc2 = 0
let dy = 0
let dx = 0
let mod_Dpad: Image = null
let mod_EditBox: TextSprite = null
// jwc-26-0806-2040: REPLACED - de-duplicated away (see renderPage_Mod1); now reads
// configParam_FieldNames_Mini_ArrayOfText directly instead of a separately-maintained copy.
// ORIGINAL: let mod_AbbrNames: string[] = []
let mod_SentLabel: TextSprite = null
let configPageNum2: TextSprite = null
let mod_BotId: TextSprite = null
let mod_Label: TextSprite = null
// jwc-26-0807-2100: NEW - Calibrate pages' row-2 subtitle ("Servo_Wheel"/"Servo_Wheel_Turbo"/"Servo_Arm")
let mod_Subtitle: TextSprite = null
// jwc-26-0807-2200: NEW - set true when the last ("sInc") message of a GET_IN:ALL reply burst
// arrives; see the radio.onReceivedString GET_OUT: handler and
// settingsOverride_SendGetAll_AndWaitForReply_Fn.
let getAllBurstComplete_Bool = false
// jwc-26-0826-1730: NEW - "a GET_ALL reply burst is currently IN FLIGHT" flag. \/
// Deliberately separate from getAllBurstComplete_Bool above, which only records whether a burst
// FINISHED: it is left true after a successful burst and false after a timeout, so neither of its
// states reliably means "we are mid-burst right now". This one is set the instant the A:ALL
// request goes out and cleared the instant the wait ends (completed OR timed out), so the radio
// handler can tell a 14-message burst reply apart from a lone SET confirmation. See its single
// use in radio.onReceivedString for why that distinction is what makes the fix safe.
let getAllBurstInFlight_Bool = false
// jwc-26-0826-1730: NEW /\
// jwc-26-0801-2040: RENAMED - these 19 globals (through botIndex below) are exclusive to
// renderPage_NetAll (screen renamed NETWORK -> LANS_ALL); each gets a lans_All_ prefix.
// Verified via full cross-reference audit that none of these are shared with any other render
// function (unlike scrollOffset/page1_selectedBotIndex/selectedBotId/MAX_CONSOLE_LINES/
// LINE_HEIGHT/mod_BlinkOn/scoreboard_BotsAll_ArrayListOfText_2D/configBotId/
// selectedBotGroupChannel/cycle_Current_Int, which ARE shared and stay unrenamed).
let netAll_Nav2: TextSprite = null
// jwc-26-0728-1400: NEW - split nav-row-2 right half
let netAll_Nav2B: TextSprite = null
let netAll_Nav1: TextSprite = null
let netAll_DownArrow: TextSprite = null
let netAll_MaxScrollOffset = 0
let netAll_BotText: TextSprite = null
let netAll_ActualBotIndex = 0
let netAll_BotLine = ""
let netAll_Age = 0
let netAll_FoundIdx = 0
let netAll_BotCountNow = 0
let netAll_Header: TextSprite = null
let netAll_HeaderText = ""
let netAll_UpArrow: TextSprite = null
let netAll_YPos = 0
let netAll_Sub: TextSprite = null
let netAll_PageNum: TextSprite = null
let netAll_Title: TextSprite = null
let netAll_BotIndex = 0
let chStrM = ""
let mod_LastSentMsg = ""
// jwc-26-1115-1300: NEW - 'Sent: n fields #k' feedback: running send number, ~0.4s blank blink before each new
// message so a repeat send is visibly different, and auto-clear after ~3s (50ms poll ticks). \/
let mod_SendCount_Int = 0
let mod_SentBlank_Ticks_Int = 0
let mod_SentShow_Ticks_Int = 0
// jwc-26-1115-1300: NEW /\
// jwc-26-0811-0600: NEW - on-screen GET_ALL wait status (bottom-right, Mod pages only). Started
// as a diagnostic when serial monitor troubleshooting on this board stalled out (no serial
// output reaching the Windows-side terminal at all, even for long-established calls that
// predate this session -- likely a board-specific WebUSB-only console, not a plain COM-port
// serial stream), but is now a permanent status readout ("Lag:####ms") of how long the last
// full GET_IN:ALL data-set took to load -- see jwc-26-0811-0630 at
// settingsOverride_SendGetAll_AndWaitForReply_Fn's mod_LastGetAllMsg assignment.
let mod_GetAllLabel: TextSprite = null
let mod_LastGetAllMsg = ""
// jwc-26-0811-0600: NEW /\
// jwc-26-0806-2040: REPLACED - de-duplicated away (see the Menu handler); now reads
// configParam_FieldNames_Mini_ArrayOfText directly instead of a separately-maintained copy.
// ORIGINAL: let mod_AbbrMenu: string[] = []
let paramValue = 0
let autoChStr = ""
let datParamVal = 0
let datParamName = ""
let eqIdx = 0
let datPayload = ""
let botCount3 = 0
let paramCount2 = 0
let cycle_Current_Int = 0
let scoreboard_BotSingle_KeyValuePairs_ArrayListOfText_1D: string[] = []
let scoreboard_Bot_Found_Bool = false
let network_DataPacket_Rcvd_MessageHeader_Value_AsBotId_Str = ""
let network_DataPacket_Rcvd_MessageHeader_Key_AsBotId_Str = ""
let network_DataPacket_Rcvd_ParsedIntoKeyValuePairs_ArrayList: string[] = []
let newValue2 = 0
let maxValue = 0
let currentValue2 = 0
let scoreboard_ColumnBackend_FieldNames_ArrayListOfText: string[] = []
let scoreboard_ColumnFrontend_TitleNames_ArrayListOfText: string[] = []
let network_DataPacket_Rcvd_FieldNames_ArrayListOfText: string[] = []
let _codeComment_AsText = ""
let armJog_Nav2: TextSprite = null
// jwc-26-0728-1400: NEW - split nav-row-2 right half
let armJog_Nav2B: TextSprite = null
let armJog_Nav1: TextSprite = null
let armJog_CmdStatus: TextSprite = null
let arm2AngleText: TextSprite = null
let arm2Label: TextSprite = null
let arm1AngleText: TextSprite = null
let arm1Label: TextSprite = null
let valX = 0
let lblR2: TextSprite = null
let lblL2: TextSprite = null
let lblD: TextSprite = null
let lblU: TextSprite = null
let dpadSprite2: Sprite = null
let dc = 0
let cy2 = 0
let cx2 = 0
let dpadImg2: Image = null
let armJog_PageNum: TextSprite = null
let armJog_Sub: TextSprite = null
let armJog_Title: TextSprite = null
let newValue = 0
let minValue = 0
let currentValue = 0
let arm1_AngleEst_Int = 0
let debugStatusText = ""
let nextPage_Int = 0
let ctrlNav2: TextSprite = null
// jwc-26-0728-1400: NEW - split nav-row-2 right half
let ctrlNav2B: TextSprite = null
let ctrlNav1: TextSprite = null
let ctrlCmdStatus: TextSprite = null
let turboInd: TextSprite = null
let lblR: TextSprite = null
let lblL: TextSprite = null
let lblB2: TextSprite = null
let lblF: TextSprite = null
let dpadSprite: Sprite = null
let cy = 0
let cx = 0
let dpadImg: Image = null
let abActive = false
let bActive = false
let aActive = false
let ctrlPageNum: TextSprite = null
let ctrlSub: TextSprite = null
let ctrlTitle: TextSprite = null
let prevPage_B_Int = 0
let selectedBotId = ""
let botCount2 = 0
let selectedParamIndex = 0
let paramCount = 0
let arm2_AngleEst_Int = 0
// jwc-26-0825-0230: NEW - the BOT's heartbeat interval in seconds, used to compute the expected
// RX rate on LAN_MY_1 (expected = LIVE bots / this). Mirrors the bot's own
// loops.everyInterval(bot_TX_BURST_INTERVAL_MS_INT, ...) LOGIN send; this side has no way to read
// that value over the air, so the two must be kept in step BY HAND if the bot's interval is ever
// retuned. jwc-26-0901-0830: bot's interval went 3s -> 5s (per user), so this follows to match --
// this is exactly the "update this at the same time" case the note above used to describe.
// ORIGINAL: let bot_Heartbeat_INTERVAL_SEC_INT = 3
let bot_Heartbeat_INTERVAL_SEC_INT = 5
// jwc-26-0825-0230: NEW /\
// jwc-26-0825-1130: RESTORED + EXTENDED - bot liveness thresholds, in cycle_Current_Int ticks
// (that counter increments every 100ms, so 50 = 5s and 300 = 30s).
//
// NET_STALE_AGE_CYCLES_INT is restored from the archived block near the 1Hz sampler, where it was
// removed on 26-0728-1800 as "a network-quality signal, not tied to the scheduler-stall/freeze
// investigation this sampler otherwise exists for". Network quality IS the current investigation,
// so it comes back.
//
// The two thresholds answer DIFFERENT questions and must not be merged:
//   STALE (8s)  -- "is this bot heartbeating right now?"  -> governs the expected-RX STATISTIC
//   GONE  (50s) -- "is it realistically coming back?"     -> governs only DISPLAY colour
// jwc-26-0901-0830: rescaled for the bot's 3s -> 5s heartbeat move (per user), keeping the SAME
// ratios the comment above describes: STALE = ~1 missed heartbeat + margin (was 5s = 1 missed 3s
// beat; now 8s tolerates 1 missed 5s beat), GONE = ~10 missed heartbeats (was 300/3s=10x; now
// 500/5s=10x). Left at 5s/30s (unchanged) this would tolerate ZERO missed heartbeats at the new 5s
// interval -- a single dropped packet would flicker a live bot to stale.
// ORIGINAL: let NET_STALE_AGE_CYCLES_INT = 50
//           let NET_GONE_AGE_CYCLES_INT = 300
let NET_STALE_AGE_CYCLES_INT = 80
let NET_GONE_AGE_CYCLES_INT = 500
// Count of bots heard from within STALE -- the honest denominator for expected RX. Recomputed
// once per second by the 1Hz sampler, NOT in the render path: a 30-row scan per redraw would be
// wasted work on a value that only changes on a ~1s timescale, and this codebase has a documented
// history of render-path work causing the very lag it has been chasing.
let health_LiveBots_Count_Int = 0
// jwc-26-0825-1130: NEW /\
let currentPage = 0
let temp: string[] = []
let cycle2 = 0
let cycle1 = 0
let _debug_Show_Priority_Lo_Bool = false
let _debug_Show_Priority_Hi_Bool = false
let scoreboard_Server_SerialPrint_RawScores_Bool = false
let scoreboard_BotsAll_ArrayList_2D_StopFreeze_Bool = false
let network_GroupChannel_NetworkDeviceManager_Base0_Int = 0
let network_GroupChannel_MyBotAndController_Base0_Int = 0
let LINE_HEIGHT = 0
let TOTAL_PAGES = 0
let configParam_Values_Max_ArrayOfNum: number[] = []
let configParam_Values_Min_ArrayOfNum: number[] = []
let configParam_Values_Now_ArrayOfNum: number[] = []
// jwc-26-1115-1000: NEW - last value known to be ON THE BOT (baseline for the yellow/green modified-field
// outlines on Mod_1/2/3) and per-field 'just sent' flags (green outline). Modified = Now != Sent. \/
let configParam_Values_Sent_ArrayOfNum: number[] = []
let configParam_JustSaved_ArrayOfBool: boolean[] = []
// jwc-26-1115-1000: NEW /\
// jwc-26-0806-2040: REPLACED - renamed for clarity now that both variants are genuinely used
// (universal abbreviation-only wire protocol): configParam_FieldNames_ArrayOfText ->
// configParam_FieldNames_Full_ArrayOfText (full names, code-only, never on the wire),
// configParam_AbbrevNames_ArrayOfText -> configParam_FieldNames_Mini_ArrayOfText (wire
// abbreviations). ORIGINAL:
// let configParam_FieldNames_ArrayOfText: string[] = []
let configParam_FieldNames_Full_ArrayOfText: string[] = []
let page1_selectedBotIndex = 0
let CTRLBTN_BLINK_TICKS_INT = 0
// ORIGINAL: let configParam_AbbrevNames_ArrayOfText: string[] = []
let configParam_FieldNames_Mini_ArrayOfText: string[] = []
// jwc-26-0806-2040: REPLACED /\
let isTurbo_Bool = false
let direction = ""
let selColor = 0
let s = 0
let paramName = ""
let menuActive = false
let rtActive = false
let ltActive = false
let dnActive = false
let upActive = false
let driveLastCommand = ""
let selectedBotGroupChannel = 0
// Blink-tick counter for Control_2 arm-move feedback (green flash on the just-moved arm panel).
// Polling-loop (50ms) decrements; when it hits 0, armLastMoved_Int is cleared and Control_2 re-rendered.
let armLastMoved_BlinkTicks_Int = 0
// jwc-26-0523-2000: REPLACED /\
let armLastMoved_Int = 0
// jwc-26-1115-1200: NEW - which D-pad direction last moved an arm (1=Up 2=Down 3=Left 4=Right); the CONTROL
// screen turns that arrow + label green while armLastMoved_BlinkTicks_Int > 0 (Drive-style feedback). /
let armLastDir_Int = 0
// jwc-26-1115-1200: NEW /\
let command = ""
let botChannel = 0
let MAX_CONSOLE_LINES = 0
// Display Scrolling (for Page 1)
let scrollOffset = 0
let network_DataPacket_Rcvd_Str = ""
// Scoreboard/NDM Data Structures
let scoreboard_BotsAll_ArrayListOfText_2D: string[][] = []
// Which parameter is selected on config page
// Bot ID being configured
let configBotId = ""
// For Page 2 telemetry selection
let page2_selectedBotIndex = 0
let isScrollPaused = 0
// jwc-26-0801-2040: RENAMED - color -> netAll_Color (exclusive to renderPage_NetAll, part
// of the same NETWORK -> LANS_ALL rename as the 19 identifiers declared together above).
let netAll_Color = 0
let navText = ""
let nav = null
let prevPage = 0
let configPageNum = 0
let nextPage = 0
let botChannelStr = ""
let title3 = null
let pageNum3 = null
let yPos2 = 0
let ch = null
let botCount = null
let freezeText = null
let nav3 = null
let title2 = null
let pageNum2 = null
let botData: number[] = []
let wl = ""
let wr = ""
let w2l = ""
let w2r = ""
let al = ""
let ar = ""
let carCenterX = 0
let carCenterY = 0
let carWidth = 0
let carHeight = 0
let carLeft = 0
let carRight = 0
let carTop = 0
let carBottom = 0
let carBody = null
let carSprite = null
let wheelWidth = 0
let wheelHeight = 0
let wheelsImg = null
let wheelsSprite = null
let servoImg = null
let leftArmLength = 0
let rightArmLength = 0
let servoSprite = null
let wlText = null
let wrText = null
let w2lText = null
let w2rText = null
let alText = null
let arText = null
let botIdText = null
let info2 = null
let nav2 = null
let titleText = ""
let configTitle = null
let pageNumText = ""
let yPosConfig = 0
let paramLine = ""
let paramColor = 0
let paramText = null
let debugStatus = null
let configNav = null
let maxIndex = 0
let maxOffset = 0
let maxParamIndex = 0
// jwc-26-0530-1000: NEW /\
// jwc 26-0713: GEN-2 radio protocol helpers — see 11h-README "Gen-2 Radio Protocol" section.
// Gen-2 addresses a command to ONE bot: "<botId>:<cmd>". A bot applies it only if <botId>
// matches its own control.deviceName(); un-prefixed gen-1 messages still work (the bot is
// backward-compatible). If no bot is selected (configBotId==""), we fall back to gen-1
// (broadcast on the channel, no id protection).
// jwc-26-0806-2040: REPLACED - 14-param differential-steering table (was 10 shared/uniform
// params): each wheel side and each arm side calibrated independently. Array renamed
// configParam_AbbrevNames_ArrayOfText -> configParam_FieldNames_Mini_ArrayOfText. Fixed index
// order: [0]=groupChanl, [1-4]=wheel regular Max/Min, [5-8]=wheel turbo Max/Min, [9-13]=arm
// Min/Max + shared Inc (see CALIB1/2/3_IDX_MIN/MAX below, which bound the 3 split Calibrate
// pages to these same ranges). ORIGINAL:
// configParam_AbbrevNames_ArrayOfText = [
// "Ch",
// "mFwd",
// "mBwd",
// "mTrn",
// "tFwd",
// "tBwd",
// "tTrn",
// "sMin",
// "sMax",
// "sInc"
// ]
// jwc-26-0806-2040: REPLACED /\
// jwc-26-0808-1540: REPLACED - Turn_L/Turn_R (wLTurn/wRTurn, wLTTurn/wRTTurn) inserted as real
// selectable/settable params (were previously computed-only Max/2, never stored or sent - see
// the mod_TF/mod_TB blocks in renderPage_Mod1/renderPage_Mod2). Inserted right after each
// Mod's own Min pair so each Mod's params stay contiguous; 14 params -> 18. ORIGINAL:
// // Compact param abbreviations, index-aligned with configParam_FieldNames_Full_ArrayOfText:
// configParam_FieldNames_Mini_ArrayOfText = [
// "Ch",
// "wLMax",
// "wRMax",
// "wLMin",
// "wRMin",
// "wLTMax",
// "wRTMax",
// "wLTMin",
// "wRTMin",
// "aLMin",
// "aLMax",
// "aRMin",
// "aRMax",
// "sInc"
// ] \/
// Compact param abbreviations, index-aligned with configParam_FieldNames_Full_ArrayOfText:
// jwc-26-1115-2200: REPLACED - 22 params: turning is now 4 signed values per mode (left-turn L/R wheel, right-turn L/R wheel).
// ORIGINAL: [Ch,wLMax,wRMax,wLMin,wRMin,wLTurn,wRTurn,wLTMax,wRTMax,wLTMin,wRTMin,wLTTurn,wRTTurn,aLMin,aLMax,aRMin,aRMax,sInc] \/
configParam_FieldNames_Mini_ArrayOfText = [
"Ch",
"wLMax",
"wRMax",
"wLMin",
"wRMin",
"wTLL",
"wTLR",
"wTRL",
"wTRR",
"wLTMax",
"wRTMax",
"wLTMin",
"wRTMin",
"wTTLL",
"wTTLR",
"wTTRL",
"wTTRR",
"aLMin",
"aLMax",
"aRMin",
"aRMax",
"sInc"
]
// jwc-26-1115-2200: REPLACED /\
// jwc-26-0808-1540: REPLACED /\
// jwc-26-0806-2040: REPLACED - index ranges widened for the 4 new Turn params (see above).
// ORIGINAL:
// let CALIB1_IDX_MIN = 0
// let CALIB1_IDX_MAX = 4
// let CALIB2_IDX_MIN = 5
// let CALIB2_IDX_MAX = 8
// let CALIB3_IDX_MIN = 9
// let CALIB3_IDX_MAX = 13 \/
// jwc-26-0806-2040: NEW - Calibrate page index ranges (each of the 3 split Calibrate pages
// only selects/edits within its own slice of the 18-param arrays). \/
// jwc-26-1115-2200: REPLACED - 22-param layout. ORIGINAL: CALIB1 0-6, CALIB2 7-12, CALIB3 13-17 \/
let CALIB1_IDX_MIN = 0
let CALIB1_IDX_MAX = 8
let CALIB2_IDX_MIN = 9
let CALIB2_IDX_MAX = 16
let CALIB3_IDX_MIN = 17
let CALIB3_IDX_MAX = 21
// jwc-26-1115-2200: REPLACED /\
// jwc-26-0806-2040: NEW /\
// jwc-26-0518-1920: NEW variables for Drive screen
selectedBotGroupChannel = 1
driveLastCommand = "STOP"
// 4 ticks x 50ms polling cadence = 200ms green flash per press
CTRLBTN_BLINK_TICKS_INT = 4
let mod_BlinkOn = true
// ============================================================================
// PHASE 2B: REMOTE CONFIGURATION VARIABLES
// ============================================================================
// jwc-26-0518-1920: REPLACED - was: -1 = no selection, 0+ = bot index
// jwc-26-0518-1920: NEW: always start at 0 (always-on highlight, no -1 mode)
page1_selectedBotIndex = 0
// jwc-26-0806-2040: REPLACED - 14-param table (see the abbrev array above for the full
// rationale). Array renamed configParam_FieldNames_ArrayOfText ->
// configParam_FieldNames_Full_ArrayOfText. ORIGINAL:
// // Configuration parameter names (10 total) - matches bot/controller code
// configParam_FieldNames_ArrayOfText = [
// "groupChanl",
// "motorFwd",
// "motorBwd",
// "motorTurn",
// "turboFwd",
// "turboBwd",
// "turboTurn",
// "servoMin",
// "servoMax",
// "servoInc"
// ]
// // Configuration display names for UI
// let configParam_DisplayNames_ArrayOfText = [
// "Group Channel",
// "Motor Forward %",
// "Motor Backward %",
// "Motor Turn %",
// "Turbo Forward %",
// "Turbo Backward %",
// "Turbo Turn %",
// "Servo Min Deg",
// "Servo Max Deg",
// "Servo Inc Deg"
// ]
// // Current configuration values (defaults matching bot/controller)
// configParam_Values_Now_ArrayOfNum = [
// 1,
// 60,
// 60,
// 50,
// 90,
// 90,
// 80,
// 0,
// 220,
// 15
// ]
// // Min/Max ranges for each parameter
// configParam_Values_Min_ArrayOfNum = [
// 0,
// 0,
// 0,
// 0,
// 0,
// 0,
// 0,
// 0,
// 0,
// 1
// ]
// configParam_Values_Max_ArrayOfNum = [
// 99,
// 100,
// 100,
// 100,
// 100,
// 100,
// 100,
// 220,
// 220,
// 45
// ]
// jwc-26-0806-2040: REPLACED /\
// jwc-26-0808-1540: REPLACED - 5 parallel arrays widened 14 -> 18 for Turn_L/Turn_R (see the
// Mini-abbrev array comment above for the full rationale). ORIGINAL (all 5 arrays' prior
// contents, same order as below):
// configParam_FieldNames_Full_ArrayOfText = ["groupChanl","srvoWhlLMax","srvoWhlRMax","srvoWhlLMin","srvoWhlRMin","srvoWhlLTrboMax","srvoWhlRTrboMax","srvoWhlLTrboMin","srvoWhlRTrboMin","srvoArmLMin","srvoArmLMax","srvoArmRMin","srvoArmRMax","servoInc"]
// configParam_DisplayNames_ArrayOfText = ["Group Channel","Wheel_L Fwd %","Wheel_R Fwd %","Wheel_L Rev %","Wheel_R Rev %","Wheel_L Trbo Fwd %","Wheel_R Trbo Fwd %","Wheel_L Trbo Rev %","Wheel_R Trbo Rev %","Arm_L Min Deg","Arm_L Max Deg","Arm_R Min Deg","Arm_R Max Deg","Servo Inc Deg"]
// configParam_Values_Now_ArrayOfNum = [1,60,60,60,60,90,90,90,90,0,220,0,220,15]
// configParam_Values_Min_ArrayOfNum = [0,0,0,0,0,0,0,0,0,0,0,0,0,1]
// configParam_Values_Max_ArrayOfNum = [99,100,100,100,100,100,100,100,100,220,220,220,220,45] \/
// Configuration parameter names (18 total) - matches bot/controller code
// jwc-26-1115-2200: REPLACED - 22 params (see the Mini array above). ORIGINAL: 18 entries with srvoWhlL/RTurn, srvoWhlL/RTrboTurn \/
configParam_FieldNames_Full_ArrayOfText = [
"groupChanl",
"srvoWhlLMax",
"srvoWhlRMax",
"srvoWhlLMin",
"srvoWhlRMin",
"srvoWhlTrnLL",
"srvoWhlTrnLR",
"srvoWhlTrnRL",
"srvoWhlTrnRR",
"srvoWhlLTrboMax",
"srvoWhlRTrboMax",
"srvoWhlLTrboMin",
"srvoWhlRTrboMin",
"srvoWhlTrboTrnLL",
"srvoWhlTrboTrnLR",
"srvoWhlTrboTrnRL",
"srvoWhlTrboTrnRR",
"srvoArmLMin",
"srvoArmLMax",
"srvoArmRMin",
"srvoArmRMax",
"servoInc"
]
// jwc-26-1115-2200: REPLACED /\
// Configuration display names for UI
// jwc-26-1115-2200: REPLACED - 22 entries (original 18-entry list had Wheel_L/R Turn %, Trbo Turn %) \/
let configParam_DisplayNames_ArrayOfText = [
"Group Channel",
"Wheel_L Fwd %",
"Wheel_R Fwd %",
"Wheel_L Rev %",
"Wheel_R Rev %",
"TurnLeft Wheel_L %",
"TurnLeft Wheel_R %",
"TurnRight Wheel_L %",
"TurnRight Wheel_R %",
"Wheel_L Trbo Fwd %",
"Wheel_R Trbo Fwd %",
"Wheel_L Trbo Rev %",
"Wheel_R Trbo Rev %",
"Trbo TurnLeft Wheel_L %",
"Trbo TurnLeft Wheel_R %",
"Trbo TurnRight Wheel_L %",
"Trbo TurnRight Wheel_R %",
"Arm_L Min Deg",
"Arm_L Max Deg",
"Arm_R Min Deg",
"Arm_R Max Deg",
"Servo Inc Deg"
]
// jwc-26-1115-2200: REPLACED /\
// Current configuration values (defaults matching bot/controller). Turn_L/Turn_R default to
// Max/2 (matching the behavior this replaces) so nothing changes until the user edits them.
// jwc-26-0808-1720: REPLACED - sInc default 15 -> 3 deg, matching the bot's default (see that
// file's own comment for the full rationale: 3 was the value actually driving arm movement all
// along, before this round's fix connected the two). This local default is just the pre-sync
// starting value shown before the first GET_IN:ALL refresh completes; the bot is the source of
// truth. ORIGINAL: configParam_Values_Now_ArrayOfNum = [1,60,60,60,60,30,30,90,90,90,90,45,45,0,220,0,220,15] \/
// jwc-26-1115-2200: REPLACED - 22 defaults (turns: left turn L=0 R=40, right turn L=40 R=0; turbo 0/45/45/0 -- the old pivot behaviour).
// ORIGINAL: [1,60,60,60,60,30,30,90,90,90,90,45,45,0,220,0,220,3] \/
configParam_Values_Now_ArrayOfNum = [
1,
60,
60,
60,
60,
0,
40,
40,
0,
90,
90,
90,
90,
0,
45,
45,
0,
0,
220,
0,
220,
3
]
// jwc-26-1115-2200: REPLACED /\
// jwc-26-0808-1720: REPLACED /\
// jwc-26-1115-1000: NEW - baseline copy of the defaults above (same pre-sync starting values); replaced by
// the bot's real values as GET replies arrive. \/
// jwc-26-1115-2200: REPLACED - 22 values. ORIGINAL: configParam_Values_Sent_ArrayOfNum = [1,60,60,60,60,30,30,90,90,90,90,45,45,0,220,0,220,3]
configParam_Values_Sent_ArrayOfNum = [1,60,60,60,60,0,40,40,0,90,90,90,90,0,45,45,0,0,220,0,220,3]
// jwc-26-1115-2200: REPLACED - 22 flags. ORIGINAL: 18 x false
configParam_JustSaved_ArrayOfBool = [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false]
// jwc-26-1115-1000: NEW /\
// Min/Max ranges for each parameter
// jwc-26-1115-2200: REPLACED - 22 entries; the turn values are signed so their minimum is -100. ORIGINAL: 17 x 0 then 1 \/
configParam_Values_Min_ArrayOfNum = [
0,
0,
0,
0,
0,
-100,
-100,
-100,
-100,
0,
0,
0,
0,
-100,
-100,
-100,
-100,
0,
0,
0,
0,
1
]
// jwc-26-1115-2200: REPLACED /\
// jwc-26-1115-2200: REPLACED - 22 entries. ORIGINAL: 99, 12 x 100, 4 x 220, 45 \/
configParam_Values_Max_ArrayOfNum = [
99,
100,
100,
100,
100,
100,
100,
100,
100,
100,
100,
100,
100,
100,
100,
100,
100,
220,
220,
220,
220,
45
]
// jwc-26-1115-2200: REPLACED /\
// jwc-26-0808-1540: REPLACED /\
// jwc-26-0523-1900: REPLACED TOTAL_PAGES 3 -> 4 (new Control_2 page inserted at index 1) \/
// ORIGINAL: TOTAL_PAGES = 3
// New page order: 0=Control_1(Drive), 1=Control_2(Arms), 2=Config, 3=Network
// jwc-26-0727-1840: REPLACED TOTAL_PAGES 4 -> 5 (NETWORK_2 health page added at index 4) \/
// ORIGINAL: TOTAL_PAGES = 4
// jwc-26-0801-0830: REPLACED TOTAL_PAGES 5 -> 6 (DEBUG_2 message-log page added at index 5) \/
// ORIGINAL: TOTAL_PAGES = 5
// jwc-26-0806-2040: REPLACED TOTAL_PAGES 6 -> 8 (CALIBRATE split from 1 page into 3: Cal1-Whl,
// Cal2-Trbo, Cal3-Arm; pages 0/1 unchanged, everything after CALIBRATE shifts +2: LANS_ALL 3->5,
// LAN_MY_1 4->6, LAN_MY_2 5->7) \/
// ORIGINAL: TOTAL_PAGES = 6
// jwc-26-0825-1930: REPLACED - the flat page list is replaced by a Standard/Advanced TIER model,
// same design as the bot's main_backend.ts (see that file's parallel block for the full
// rationale). DRIVE/CONTROL/NET_ALL (renamed from LANS_ALL) + a new CREDIT page stay in the
// everyday Standard cycle; Mod_1/2/3 + NET_MY_1/NET_MY_2 (renamed from LAN_MY_1/LAN_MY_2) move to
// an Advanced list reachable only via Credit's Menu action. currentPage is KEPT as a single flat
// 0-based integer -- every existing currentPage==N comparison below becomes a KIND comparison
// instead (ctrl_CurrentKind_Fn() == "..."), so adding/removing/reordering a page never means
// touching more than that page's own tier array. ORIGINAL: TOTAL_PAGES = 8  \/
// jwc-26-0827-1750: NAMING CONVENTION for sprite/state variables, completing the 1730 pass. \/
// Each screen's variables now carry that screen's own prefix, matching the render function and
// the kind string. What they were, and why each was wrong:
//   cfg*        -> mod_*      the three Mod pages; "cfg"/"Config" is the pre-Mod_1/2/3 name
//   lan_My_2_*  -> netMy_*    the "_2" referred to a NET_MY_1/_2 PAIR that no longer exists
//   lans_All_*  -> netAll_*   tracked the old LANS_ALL title
//   net2*       -> netMy_*    "net2" = the retired NETWORK_2; these are NET_MY's nav sprites
//   ctrl2*      -> armJog_*   CONTROL page; "ctrl2" also collided visually with the ctrl_* tier helpers
//   lan_My_1_*  -> health_*   NOT dead: health_Row_Fn and all three Health screens still use these
//                             row/YPos/LineStr handles. They were the retired NET_MY_1's, inherited.
// Renamed by FULL IDENTIFIER with word boundaries, never by prefix substitution -- \bnetMy_Nav2\b
// cannot match netMy_Nav2B, so the Nav2/Nav2B family is safe regardless of order. Counts
// reconciled exactly: 938 old occurrences -> 800 new + 131 folded into health_ + 7 left in
// historical rename comments (deliberate: those record the naming history).
// jwc-26-0827-1750: NAMING CONVENTION /\
// jwc-26-0827-1730: NAMING CONVENTION for render functions, recorded here beside the tier arrays
// because this is where screen identity actually lives. \/
// Render functions are named renderPage_<Screen>, matching the KIND strings below rather than a
// position. Page NUMBERS are deliberately NOT in the names any more: under the tier model a
// screen's position is data, so any number baked into an identifier goes stale the moment a
// screen is added or reordered -- and every one of them HAD:
//   renderPage1_Control    drew DRIVE    (said "Control", was not CONTROL, and was page 0)
//   renderPage1_Control_2  drew CONTROL  (same "Page1" as the above)
//   renderPage0_BotList    drew NET_ALL  (page 2)
//   renderPage2_Config     drew Mod_1    (page 4)
//   renderPage5_Debug2     drew NET_MY   (page 10; "Debug2" meant nothing)
// Now: renderPage_Drive, renderPage_ArmJog, renderPage_NetAll, renderPage_Credit,
// renderPage_Mod1..3, renderPage_Health1_Timing..3_Memory, renderPage_NetMy.
// Add a screen -> add its array entry and a renderPage_<Screen> function; nothing renumbers.
// jwc-26-0827-1730: NAMING CONVENTION /\
let ctrl_Standard_Titles_ArrayStr = ["DRIVE", "CONTROL", "NET_ALL", "CREDIT"]
let ctrl_Standard_Kinds_ArrayStr = ["drive", "armJog", "netAll", "credit"]
// jwc-26-0827-0650: REPLACED - NET_MY_1 (one crowded 9-row page) split into Health_1/2/3, so the
// Advanced tier goes 5 -> 7 entries and its letter counter runs A/G .. G/G. This is exactly the
// edit the tier model was built to make cheap: two array entries per new screen, and nothing else
// outside each screen's own render function needs to know. ORIGINAL:
// let ctrl_Advanced_Titles_ArrayStr = ["Mod_1", "Mod_2", "Mod_3", "NET_MY_1", "NET_MY_2"]
// let ctrl_Advanced_Kinds_ArrayStr = ["calibWhl", "calibWhlTrbo", "calibArm", "netMy1", "netMy2"] \/
// jwc-26-0827-0740: RENAMED last entry "NET_MY_2" -> "NET_MY", tracking the on-screen title (see
// renderPage_NetMy). This array is currently documentation only -- nothing reads it, the render
// functions each hold their own title string -- but it is the human-readable map of the tier, so
// letting it drift from what the screens actually say is how the next reader gets misled.
// ORIGINAL: ... "Health_3", "NET_MY_2"]  \/
// jwc-26-0828-1040: EXPERIMENT (user-designed) - swap NET_MY and Health_3 in the tier order. \/
// With all instrumentation off, G still freezes -- so the question splits cleanly: does the
// freeze follow the PAGE (NET_MY, now at position F, entered from Health_2) or the POSITION
// (last slot, ~10 transitions from boot, now occupied by Health_3)?
//   freeze on NET_MY at F      -> the page/content is implicated, position exonerated
//   freeze on Health_3 at G    -> POSITION is implicated (e.g. cumulative flash writes pushing
//                                 the settings store into compaction right around the 10th
//                                 transition) -- a major reframing
//   no freeze at all           -> ambiguous (the swap also changed both predecessor pairs);
//                                 run longer before concluding anything
// Everything downstream (counters, dispatch, crash-report titles, dirty-key reset) derives from
// these arrays or from kind strings, so the swap is complete with these two lines. Verified: the
// only "== 10" in live code is a Mod-page parameter index, not a page number.
// TEMPORARY -- revert by restoring the archived order below once the experiment has an answer.
// jwc-26-0828-1130: EXPERIMENT CONCLUDED, canonical order restored. \/
// RESULT: with the swap flashed, NET_MY at position F froze 3 of 4 times entering from Health_2 --
// before Health_3 at position G was ever reached. So:
//   - the freeze FOLLOWS THE PAGE. Position is exonerated, and the "cumulative flash writes push
//     the settings store into compaction around the ~10th transition" theory is retired.
//   - the PREDECESSOR is exonerated too: entry from Health_2 fails exactly as entry from Health_3
//     did. ANY entry into NET_MY can freeze.
// That is what justifies rebuilding this page's render on the proven Health idiom rather than
// continuing to instrument it -- see renderPage_NetMy.
// ORIGINAL (swapped, jwc-26-0828-1040): ["Mod_1", "Mod_2", "Mod_3", "Health_1", "Health_2", "NET_MY", "Health_3"]
let ctrl_Advanced_Titles_ArrayStr = ["Mod_1", "Mod_2", "Mod_3", "Health_1", "Health_2", "Health_3", "NET_MY"]
// jwc-26-0828-1130: EXPERIMENT CONCLUDED /\
// jwc-26-0827-0740: RENAMED /\
// jwc-26-0828-1040: EXPERIMENT - kinds swapped in lockstep with the Titles array above. \/
// jwc-26-0828-1130: reverted in lockstep with Titles -- see the result note above.
// ORIGINAL (swapped, jwc-26-0828-1040): [..., "health1", "health2", "netMy2", "health3"]
let ctrl_Advanced_Kinds_ArrayStr = ["calibWhl", "calibWhlTrbo", "calibArm", "health1", "health2", "health3", "netMy2"]
// jwc-26-0827-0650: REPLACED /\
// Tier sizes read from the arrays' own .length everywhere below, never hardcoded.
let ctrl_StandardCount_Int = ctrl_Standard_Kinds_ArrayStr.length
let ctrl_AdvancedCount_Int = ctrl_Advanced_Kinds_ArrayStr.length
// Kept assigned (not removed) in case anything outside this file's own Next/Prev logic still
// expects a "how many pages total" value; computed from the tier counts rather than hardcoded so
// it can never drift out of sync with them.
TOTAL_PAGES = ctrl_StandardCount_Int + ctrl_AdvancedCount_Int

function ctrl_IsStandard_Fn () {
    return currentPage < ctrl_StandardCount_Int
}
// 0-based position within whichever tier currentPage currently falls in.
function ctrl_TierIndex_Fn () {
    if (ctrl_IsStandard_Fn()) {
        return currentPage
    } else {
        return currentPage - ctrl_StandardCount_Int
    }
}
// Generalized over an ARBITRARY flat page number (not just the current one) -- needed by the
// deferred Mod-page refresh, which must recall which page a stale request was FOR even if the
// user has since navigated elsewhere (currentPage may have moved on by the time the refresh
// actually fires, up to ~500ms later).
function ctrl_KindOfPage_Fn (pageIn: number) {
    if (pageIn < ctrl_StandardCount_Int) {
        return ctrl_Standard_Kinds_ArrayStr[pageIn]
    } else {
        return ctrl_Advanced_Kinds_ArrayStr[pageIn - ctrl_StandardCount_Int]
    }
}
// jwc-26-0827-2150: NEW - flat page number -> that page's on-screen TITLE. \/
// Mirrors ctrl_KindOfPage_Fn directly above (same shape, Titles arrays instead of Kinds), so the
// two stay readable side by side and neither can drift from the tier arrays the screens render
// from. Added for the crash report, which until now printed a flat index that appears NOWHERE in
// the UI (see the jwc note at the "DIED switching" splash).
// Unlike ctrl_KindOfPage_Fn this one is range-guarded: it is called at BOOT on a number read back
// from flash, which may have been written by an OLDER firmware with a different page count. An
// out-of-range index would otherwise concatenate as "undefined" into the one report the user is
// relying on. Returns "?<n>" so a stale marker is obvious rather than silently wrong.
function ctrl_TitleOfPage_Fn (pageIn: number) {
    if (pageIn < 0) {
        return "?"
    }
    if (pageIn < ctrl_StandardCount_Int) {
        return ctrl_Standard_Titles_ArrayStr[pageIn]
    }
    let ctrlTitleAdvIdx_Int = pageIn - ctrl_StandardCount_Int
    if (ctrlTitleAdvIdx_Int >= ctrl_AdvancedCount_Int) {
        return "?" + pageIn
    }
    return ctrl_Advanced_Titles_ArrayStr[ctrlTitleAdvIdx_Int]
}
// jwc-26-0827-2150: NEW /\
function ctrl_CurrentKind_Fn () {
    return ctrl_KindOfPage_Fn(currentPage)
}
// A-Z lookup by 1-based position, used for the Advanced tier's letter counter (A/E, B/E, ...).
// A plain array rather than String.fromCharCode -- see the bot's identical helper (main_backend.ts)
// for why: that's an unverified static String method with no precedent in either codebase.
let ctrl_Letters_ArrayStr = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
function ctrl_LetterFor_Fn (nIn: number) {
    let n_Int = nIn
    if (n_Int > ctrl_Letters_ArrayStr.length) {
        n_Int = ctrl_Letters_ArrayStr.length
    }
    return ctrl_Letters_ArrayStr[n_Int - 1]
}
// The page-position indicator: digits while in Standard (up to "4/4" including Credit), letters
// while in Advanced (A/E .. E/E) -- same "the alphabet itself is the signal" design as the bot.
function ctrl_CounterText_Fn () {
    let position1_Int = ctrl_TierIndex_Fn() + 1
    if (ctrl_IsStandard_Fn()) {
        return "" + position1_Int + "/" + ctrl_StandardCount_Int
    } else {
        return ctrl_LetterFor_Fn(position1_Int) + "/" + ctrl_LetterFor_Fn(ctrl_AdvancedCount_Int)
    }
}
// jwc-26-0825-1930: REPLACED /\
// jwc-26-0806-2040: REPLACED /\
// jwc-26-0801-0830: REPLACED /\
// jwc-26-0523-1900: REPLACED /\
// Number of bot rows visible on screen
// jwc-26-0801-0830: REPLACED 7 -> 6 -- row 7 (y=104) collided with the nav1 hint row (also y=104);
// with 20-30 bots you're scrolled most of the time so this was a constant overdraw, not a
// rare one. Also fixed the down-arrow's y (see renderPage_NetAll) since it would have just
// inherited the same collision after this change otherwise. \/
// ORIGINAL: MAX_CONSOLE_LINES = 7
MAX_CONSOLE_LINES = 5   // jwc: 6->5 to free a row for the MsgRx/Fps monitor lines
// jwc-26-0801-0830: REPLACED /\
LINE_HEIGHT = 12
// Show welcome splash
// jwc-26-0518-1920: REPLACED splash - was: "MicroBit NDM" / "Use A/B to navigate"
// jwc-26-0518-1920: ORIGINAL: game.splash("MicroBit NDM", "Network Device Manager")
// jwc-26-0518-1920: ORIGINAL: game.splash("Use A/B to navigate", "Logo to freeze")
// jwc-26-0519: Boot splash with button instructions (1st splash archived for speed)
// game.splash("NDM + Controller", "v0.3.0: 26-0519")
// jwc-26-0521-1050: REPLACED splash - B is now ArmDn not Prev_Screen \/
// game.splash("Menu:Next_Screen, A:OK", "B:Prev_Screen")
// jwc-26-0521-1050: REPLACED /\
// jwc-26-0523-1900: REPLACED splash text - new button standard (A=Next, B=OK, Menu=Prev) \/
// ORIGINAL: game.splash("Menu:Next_Screen", "A:OK")
// PRIOR (jwc-26-0523-1900): game.splash("A:Next  Menu:Prev", "B:OK/Action")
// jwc 26-0713: "OK/Activate" -> "OK/Yes" (standardize confirm-button label) \/
// ORIGINAL: game.splash("Screen: Nxt[A] Prv[B]", "OK/Activate: [Menu]")
// jwc-26-0828-1520: MOVED - this nav-help splash now runs AFTER the crash report (user request). \/
// It used to be the FIRST thing on screen at boot, so a crash report was buried behind it: you had
// to dismiss "how to navigate" before learning the device had died. Crash information is the more
// urgent of the two and now comes first. The splash itself is unchanged and simply relocated to
// just before switchToPage(0) -- see the matching jwc note there.
// It is pure string literals with no variables or calls, so its position carries no dependencies.
// ORIGINAL (was here): game.splash("Screen: Nxt[A] Prv[B]", "OK/Yes: [Menu]")
// jwc-26-0828-1520: MOVED /\
// jwc 26-0713: REPLACED /\
// jwc-26-0523-1900: REPLACED /\
// Initialize
// 'S' = 'S'erver
// ScoreBoard_Server
// Constant Channel # for Master Server, which Receives Everyone's Score. Use 255 vs 0, since 0 could be easily not used by normal users
let network_GroupChannel_ScoreboardServer_BASE0_INT = 255
// * Good Stress Test: 199 (to test all dots for 10's, 1's; 255 (to test all dots for 100's: 1,2)
network_GroupChannel_MyBotAndController_Base0_Int = network_GroupChannel_ScoreboardServer_BASE0_INT
// jwc-26-0518-1920: NEW: Set NDM base channel
network_GroupChannel_NetworkDeviceManager_Base0_Int = 255
setup_BotAndController_Fn()
setup_Network_Fn()
// Set initial modes
scoreboard_BotsAll_ArrayList_2D_StopFreeze_Bool = false
scoreboard_Server_SerialPrint_RawScores_Bool = true
// 'Debug On' for Testing
_debug_Show_Priority_Hi_Bool = true
_debug_Show_Priority_Lo_Bool = false
let savedBotId = settings.readString("botId")
let savedBotCh = settings.readNumber("botCh")
if (savedBotId != null && savedBotId != "") {
    configBotId = savedBotId
}
// jwc-26-0825-1130: REPLACED - the old guard tested `savedBotCh > 0`, which silently DISCARDED a
// legitimately-saved channel 0. Channel 0 is a valid setting (configParam_Values_Min_ArrayOfNum[0]
// is 0), so a student whose bot was on 0 lost it across a controller reboot and landed back on the
// default, unable to reach their bot until re-selecting from LANS_ALL.
//
// The `> 0` test existed because settings.readNumber returns 0 for a key that was never written,
// so 0 was doing double duty as both "valid channel" and "nothing saved". settings.exists()
// separates those cleanly and is already used in this file (see the crashLag read), so this is an
// existing API rather than a new dependency.
//
// Standardising the default channel on 1 (jwc-26-0825-1130, bot side) makes this far less likely
// to bite, but does NOT fix it -- 0 remains settable -- so the guard is corrected properly.
// ORIGINAL:
// if (savedBotCh != null && savedBotCh > 0) {
//     selectedBotGroupChannel = savedBotCh
// } \/
if (settings.exists("botCh")) {
    selectedBotGroupChannel = savedBotCh
}
// jwc-26-0825-1130: REPLACED /\
// jwc-26-0728-0700: NEW - flight recorder boot check. \/
// If the previous run died mid-switchToPage (image.create() panic, driver hang, or
// anything else that never returns), the "crashAt" marker written just before that call
// (see the 50ms loop below) is still sitting in flash -- flash survives the hardware
// reset that a live-only variable cannot. Read it back here, before it gets re-armed to
// -1 for this run. settings.exists() guards the very first boot ever, before any marker
// has been written.
// jwc-26-0828-0900: NEW - boot banner on the CONSOLE channel. \/
// WHY console.log AND NOT serial.writeLine: verified in pxt-common-packages libs/serial. Its
// device() binds to the TX/RX EDGE-CONNECTOR pins via pins.pinByCfg(DAL.CFG_PIN_TX/RX), returns
// undefined when those are unconfigured, and writeLine is then a silent no-op:
//     export function writeLine(text: string) { const d = device(); if (d) d.writeLine(text) }
// So serial.* never reached USB on this board at all -- which is why the 26-0828 serial trace
// produced nothing on the monitor, and why the ~21 pre-existing serial.writeLine calls in this
// file (DRIVE / NDM SEND / GETALL / CRASH-REC) have never been visible either. They are left in
// place for now: dead, but harmless, and removing them is a separate decision.
// console.log routes through control.__log(), the runtime's own debug channel, which is what
// MakeCode surfaces over USB.
// This banner exists so the channel can be confirmed in one reset instead of having to reproduce
// a freeze first.
// NOTE the version is NOT printed here: _system_Github_VER_STRING is assigned further down this
// file as top-level code, so at THIS point it is still the empty string it was declared with.
// It is printed on its own line right after that assignment instead.
console.log("=== CONTROLLER BOOT ===")
// jwc-26-0828-0900: NEW /\
// jwc-26-0831-0640: clear the screen at boot BEFORE any splash. After a fresh download the framebuffer
// still holds the PREVIOUS program's last frame, and the boot splashes (crash report + welcome nav-help)
// draw their dialog OVER it -- leaving residue around the box that collides with the text (user-reported).
// jwc-26-0831-0700: setBackgroundColor(15) did NOT clear it, and neither did backgroundImage().fill()
// + pause (user confirmed both). game.splash does not repaint the SCENE here -- it draws its dialog over
// the raw DISPLAY BUFFER, which still holds the previous program's pixels. So clear the display buffer
// itself: `screen` is the arcade display Image, and screen.fill(15) blanks every pixel immediately, with
// jwc-26-0831-0730: THREE clear attempts (setBackgroundColor / backgroundImage().fill / screen.fill) all
// FAILED (user confirmed) -- game.splash draws over none of those buffers. What DOES work is a real page
// render, because it goes through the scene/render loop that game.splash respects. So render the first
// page NOW: switchToPage(0) paints the whole screen (renderPage_Drive), and the crash-report + welcome
// splashes then draw over a clean page. It is idempotent for page 0 (just currentPage + render, no radio),
// and the normal switchToPage(0) further down re-renders with full boot state -- this early call is purely
// to clear. ROOT CAUSE of the regression: the crash report now fires at boot (freeze-test crashes recorded
// in flash) and the welcome was moved to run AFTER it (jwc-26-0828-1520), so the welcome is no longer the
// first (clean) draw. A few weeks back there were no crashes -> welcome ran first -> came up clean.
scene.setBackgroundColor(15)
switchToPage(0)
if (settings.exists("crashAt")) {
    crash_LastScreenSwitch_Int = settings.readNumber("crashAt")
    // jwc-26-0828-1330: REPLACED the boot gate. \/
    // BUG I INTRODUCED at jwc-26-0828-0110: the residency marker made EVERY reset look like a death.
    // "crashAt" is set to crash_RESIDENT_BASE_INT + page after every page switch and after the boot
    // switchToPage(0), so it is armed for the WHOLE time the device runs normally. The old gate only
    // asked "crashAt >= 0", which is therefore true on any healthy reset. The user reported exactly
    // that: a crash report on every reset. Worse, crash_Count_Int was incremented each time, so the
    // reported counts (#2, #3, #4) are inflated and cannot be trusted as a freeze tally.
    // The ORIGINAL pre-residency design did not have this problem because the marker was only armed
    // during the brief switchToPage window, so a reset outside it read as clean.
    //
    // EVIDENCE TEST. A residency value on its own proves nothing -- it is the normal running state.
    // What DOES prove a death is a render that started and never finished:
    //   crashRndr  set on render enter, cleared on render exit -> still set only if it never returned
    // So:
    //   transition range (0..1099)  -> real: that window is ~1s, a reset landing inside it is remote
    //   residency range (>=20000)   -> real ONLY if crashRndr also shows an unfinished render
    //   anything else               -> clean reset: no report, no count
    //
    // KNOWN LIMIT, stated rather than hidden: a resident freeze that is NOT inside a render will now
    // be missed, and the in-render trap only covers the page named by crash_InRenderTrap_Kind_Str.
    // Accepted deliberately -- every confirmed freeze so far read "In render YES NET_MY", and a
    // detector that fires on every reset is worse than useless because it trains you to ignore it.
    let crash_RndrAtBoot_Int = settings.exists("crashRndr") ? settings.readNumber("crashRndr") : -1
    let crash_IsRealDeath_Bool = crash_LastScreenSwitch_Int >= 0 && (crash_LastScreenSwitch_Int < crash_RESIDENT_BASE_INT || crash_RndrAtBoot_Int >= 0)
    // ORIGINAL: if (crash_LastScreenSwitch_Int >= 0) {
    if (crash_IsRealDeath_Bool) {
    // jwc-26-0828-1330: REPLACED /\
        // A real death was recorded. Bump the counter that survives resets and splash it
        // so the crash is visible without a debugger or USB cable.
        crash_Count_Int = (settings.exists("crashCount") ? settings.readNumber("crashCount") : 0) + 1
        health_WriteNumber_Fn("crashCount", crash_Count_Int)
        // Keep a session-only copy for DEBUG's nav row, before the live marker below gets
        // cleared back to -1.
        crash_LastDeathTransition_Int = crash_LastScreenSwitch_Int
        // jwc-26-0826-1350: NEW - clear "CRASH REPORT" title screen, ahead of the 4 detail
        // splashes below. Without it, the first thing on screen is "DIED switching 8>9" --
        // cryptic shorthand that reads like garbled/corrupted text rather than a deliberate
        // report, especially to someone who wasn't expecting it. This also answers "did I miss
        // something" by telling you up front how many screens to expect.
        // jwc-26-0827-2250: REPLACED the hardcoded screen count. \/
        // "4" was already wrong before this change (the conditional heartbeat splash made it 5),
        // and this change adds the in-render screen on top. A literal count has to be hand-updated
        // every time a splash is added or made conditional, and it was not. Dropping the number
        // keeps the reassurance ("there is more than one, keep pressing") without the maintenance.
        // ORIGINAL: game.splash("CRASH REPORT", "read all 4 screens")
        game.splash("CRASH REPORT", "press A through all")
        // jwc-26-0827-2250: REPLACED /\
        // jwc-26-0826-1350: NEW /\
        // jwc-26-0827-2150: REPLACED the numeric transition readout with page TITLES. \/
        // The old line printed a flat 1-based index, e.g. "DIED switching 7>8". Its own comment
        // (preserved below) justified the +1 as making the numbers "match the on-screen x/5 page
        // indicators" -- but that indicator scheme NO LONGER EXISTS. Since the Standard/Advanced
        // tier split the device shows "1/4".."4/4" and "A/G".."G/G", and no flat 1-11 numbering
        // appears anywhere on screen. So "7>8" actually meant Mod_3 > Health_1 (shown as C/G and
        // D/G), decodable only by subtracting 1, subtracting the 4 Standard pages, then converting
        // to letters -- four mental steps against labels the user never sees.
        // That old comment was stale a second way too: it said "(from*10 + to)" long after the
        // encode moved to *100 (see the encode site's own jwc note).
        // Titles now come from the same arrays the screens themselves render from, so this readout
        // cannot drift when the page list changes again -- which is precisely what bit this twice.
        // ORIGINAL: // crash_LastScreenSwitch_Int is (from*10 + to), 0-based; +1 each for the splash
        // ORIGINAL: // so the numbers match the on-screen "x/5" page indicators.
        // ORIGINAL: game.splash("DIED switching " + (Math.floor(crash_LastScreenSwitch_Int / 100) + 1) + ">" + (crash_LastScreenSwitch_Int % 100 + 1), "crashes: " + crash_Count_Int)
        // jwc-26-0827-2250: REPLACED - branch on the new residency encoding. \/
        // The decoder HAS to learn the new encoding in the same change that introduces it: feeding
        // a residency value (e.g. 20010) to the old transition-only decoder would have printed
        // "DIED switching 201>11" -- confident nonsense in the one report being relied on.
        // ORIGINAL: game.splash(ctrl_TitleOfPage_Fn(Math.floor(crash_LastScreenSwitch_Int / 100)) + " > " + ctrl_TitleOfPage_Fn(crash_LastScreenSwitch_Int % 100), "DIED switching  #" + crash_Count_Int)
        if (crash_LastScreenSwitch_Int >= crash_RESIDENT_BASE_INT) {
            game.splash("DIED on " + ctrl_TitleOfPage_Fn(crash_LastScreenSwitch_Int - crash_RESIDENT_BASE_INT), "resident  #" + crash_Count_Int)
        } else {
            game.splash(ctrl_TitleOfPage_Fn(Math.floor(crash_LastScreenSwitch_Int / 100)) + " > " + ctrl_TitleOfPage_Fn(crash_LastScreenSwitch_Int % 100), "DIED switching  #" + crash_Count_Int)
        }
        // jwc-26-0827-2250: REPLACED /\
        // jwc-26-0827-2150: REPLACED /\
        // jwc-26-0728-0930: NEW - second splash showing the pre-crash snapshot written
        // alongside "crashAt" (see the 50ms loop below). -1 for any field means it predates
        // this build (no crashSprt/etc key ever written) rather than a real reading of -1.
        // Uses the same abbreviations as the DEBUG page (Sprt/RX/TX/Bots/Up) for
        // consistency. Two lines to stay within game.splash's per-line width.
        // jwc-26-0827-2250: REPLACED six separate readNumber calls with one packed string. \/
        // Mirrors the single "crashSnap" write at the transition site -- see there for why the
        // six writes were collapsed. Order is fixed and must stay in step with the writer:
        //     sprites, uptime, rx/s, tx/s, bots, peak-gap-ms, render-overlaps
        // All fields stay -1 when the key is absent, which is what an older firmware's flash
        // store looks like -- the same "predates this build" convention the six keys used.
        // ORIGINAL: let crash_Snap_Sprt_Int = settings.exists("crashSprt") ? settings.readNumber("crashSprt") : -1
        // ORIGINAL: let crash_Snap_Up_Int = settings.exists("crashUp") ? settings.readNumber("crashUp") : -1
        // ORIGINAL: let crash_Snap_Rx_Int = settings.exists("crashRx") ? settings.readNumber("crashRx") : -1
        // ORIGINAL: let crash_Snap_Tx_Int = settings.exists("crashTx") ? settings.readNumber("crashTx") : -1
        // ORIGINAL: let crash_Snap_Bots_Int = settings.exists("crashBots") ? settings.readNumber("crashBots") : -1
        // ORIGINAL: let crash_Snap_GapLast_Int = settings.exists("crashLag") ? settings.readNumber("crashLag") : -1
        let crash_Snap_Sprt_Int = -1
        let crash_Snap_Up_Int = -1
        let crash_Snap_Rx_Int = -1
        let crash_Snap_Tx_Int = -1
        let crash_Snap_Bots_Int = -1
        let crash_Snap_GapLast_Int = -1
        let crash_Snap_Skipped_Int = -1
        if (settings.exists("crashSnap")) {
            let crash_Snap_Fields_ArrayStr = settings.readString("crashSnap").split(",")
            if (crash_Snap_Fields_ArrayStr.length >= 7) {
                crash_Snap_Sprt_Int = parseFloat(crash_Snap_Fields_ArrayStr[0])
                crash_Snap_Up_Int = parseFloat(crash_Snap_Fields_ArrayStr[1])
                crash_Snap_Rx_Int = parseFloat(crash_Snap_Fields_ArrayStr[2])
                crash_Snap_Tx_Int = parseFloat(crash_Snap_Fields_ArrayStr[3])
                crash_Snap_Bots_Int = parseFloat(crash_Snap_Fields_ArrayStr[4])
                crash_Snap_GapLast_Int = parseFloat(crash_Snap_Fields_ArrayStr[5])
                crash_Snap_Skipped_Int = parseFloat(crash_Snap_Fields_ArrayStr[6])
            }
        }
        // jwc-26-0827-2250: REPLACED /\
        game.splash("Sprt" + crash_Snap_Sprt_Int + "  Up" + crash_Snap_Up_Int + "s", "RX" + crash_Snap_Rx_Int + " TX" + crash_Snap_Tx_Int + " Bots" + crash_Snap_Bots_Int)
        // jwc-26-0728-1800: NEW - fourth splash, Lag on its own line (kept off the line above
        // to avoid overrunning game.splash's per-line width now that 3 fields already share
        // it). \/
        // jwc-26-0901-1940: REWORDED. Was "Lag ###ms" / "peak gap before crash", which read as
        // "the freeze lasted this long" -- it did not; it was the worst gap since boot. Now shows
        // the LAST tick gap with wording that says so. ~100ms here = scheduler was healthy going
        // into the switch (look elsewhere); a big number = it was already stalling.
        // ORIGINAL: game.splash("Lag " + crash_Snap_Lag_Int + "ms", "peak gap before crash")
        game.splash("LastGap " + crash_Snap_GapLast_Int + "ms", "tick gap entering switch")
        // jwc-26-0728-1800: NEW /\
        // jwc-26-0728-0930: NEW /\
        // jwc-26-0827-2250: NEW - the fork this whole report was missing. \/
        // "In render YES" means the previous run died INSIDE a render of the trapped page (see
        // crash_InRenderTrap_Kind_Str and the marker written in health_RenderEnter_Fn) -- pointing
        // at the render body itself, e.g. the NET_MY row loop and the shared-global padding
        // helpers it calls. "NO" points instead at a timer or event handler between renders.
        // Overlap is render_Overlap_Int, carried in the packed snapshot: a non-zero value means
        // two fibers were inside a render simultaneously, which is the precondition for the
        // shared-buffer race in health_Pad_Fn / health_PadRight_Fn. Until now this counter was
        // incremented and then thrown away -- it has never been shown anywhere.
        let crash_Snap_InRender_Int = crash_RndrAtBoot_Int
        // jwc-26-0828-0700: NEW - mirror the whole crash report to serial. \/
        // The report was display-only: 8 game.splash calls and zero serial output, which is why every
        // crash so far has had to be photographed screen by screen and read back from images (one was
        // misread: "Sprt16" as "Spr416", costing a whole wrong investigation into a sprite leak).
        // Serial costs no flash writes, so this is free. Connect USB, open a monitor at 115200, press
        // reset, and the entire report can be copied as text.
        // Printed as one block BEFORE the splashes so it is already in the terminal even if the user
        // stops pressing A partway through the screens.
        console.log("=== CRASH REPORT #" + crash_Count_Int + " ===")
        console.log("  where     : " + (crash_LastScreenSwitch_Int >= crash_RESIDENT_BASE_INT
            ? "RESIDENT on " + ctrl_TitleOfPage_Fn(crash_LastScreenSwitch_Int - crash_RESIDENT_BASE_INT)
            : "SWITCHING " + ctrl_TitleOfPage_Fn(Math.floor(crash_LastScreenSwitch_Int / 100)) + " > " + ctrl_TitleOfPage_Fn(crash_LastScreenSwitch_Int % 100)))
        console.log("  in render : " + (crash_InRenderTrap_Kind_Str == "" ? "n/a (trap off)" : (crash_Snap_InRender_Int >= 0 ? "YES " + ctrl_TitleOfPage_Fn(crash_Snap_InRender_Int) : "no")))
        console.log("  phase     : " + (settings.exists("crashPhase") ? settings.readNumber("crashPhase") : -1) + "   (last render step reached; hang is just after)")
        console.log("  skipped   : " + crash_Snap_Skipped_Int)
        console.log("  sprites   : " + crash_Snap_Sprt_Int + "   (max 19)")
        console.log("  uptime    : " + crash_Snap_Up_Int + "s")
        console.log("  rx/tx/bots: " + crash_Snap_Rx_Int + " / " + crash_Snap_Tx_Int + " / " + crash_Snap_Bots_Int)
        // jwc-26-0901-1940: was "peak gap" (since-boot watermark); now the last tick gap.
        console.log("  last gap  : " + crash_Snap_GapLast_Int + "ms   (100ms = healthy; big = already stalling)")
        console.log("=== END CRASH REPORT ===")
        // jwc-26-0828-0700: NEW /\
        // jwc-26-0828-1030: REPLACED - do not print "NO" when the trap is simply switched off. \/
        // The 26-0828 report read "In render NO", which looks like a finding -- the hang moved out of
        // the render -- but the trap had been disarmed at jwc-26-0828-0620, so nothing was measured
        // at all. "NO" and "not measured" must not render identically in the one artifact this
        // investigation relies on.
        // ORIGINAL: game.splash("In render " + (crash_Snap_InRender_Int >= 0 ? "YES " + ctrl_TitleOfPage_Fn(crash_Snap_InRender_Int) : "NO"), "skipped " + crash_Snap_Skipped_Int)
        // jwc-26-0828-1540: REMOVED screen 5 -- all three fields are dead on this build. \/
        // It read "In render n/a trap off / ph-1  skip0". Two of the three CANNOT produce a value:
        // the in-render trap is disabled (jwc-26-0828-1700) and the phase tracer was retired
        // (jwc-26-0828-1130), so they are permanently "n/a" and -1. The third, skip, has read 0 on
        // every report ever taken -- renders have never once collided.
        // These were debugging instruments for the NET_MY hunt. Leaving them on a classroom device
        // just adds a screen of noise to press through. If the hunt resumes, re-arm
        // crash_InRenderTrap_Kind_Str and restore this line from the archive below.
        // ORIGINAL:
//         game.splash("In render " + (crash_InRenderTrap_Kind_Str == "" ? "n/a trap off" : (crash_Snap_InRender_Int >= 0 ? "YES " + ctrl_TitleOfPage_Fn(crash_Snap_InRender_Int) : "NO")), "ph" + (settings.exists("crashPhase") ? settings.readNumber("crashPhase") : -1) + "  skip" + crash_Snap_Skipped_Int)
        // jwc-26-0828-1540: REMOVED /\n        // jwc-26-0828-1030: REPLACED /\
        // jwc-26-0827-2250: NEW /\
        // jwc-26-0728-1000: NEW - third splash: was this a TOTAL scheduler freeze, or did
        // the system stay alive a while after entering the transition? \/
        // "hbUp" is written independently of any transition, every 3s, as long as the
        // game/update fiber keeps getting scheduled at all -- see the heartbeat timer
        // further down this file. Comparing it against crashUp (this transition's OWN
        // uptime snapshot, captured a few lines above) answers something the transition
        // marker alone cannot: if hbUp is STILL from before this transition began, the
        // whole scheduler froze essentially immediately upon entering it (nothing else
        // ever got to run again, not even the independent heartbeat fiber) -- a total
        // lockup. If hbUp ticked forward PAST crashUp, the heartbeat's own fiber kept
        // running for a while after the transition started (it could only do that during
        // the pause() widening the window below), meaning the freeze is more localized --
        // e.g. specifically the display flush -- not a total system halt.
        // Caveat: "hbUp" can be stale from an EARLIER session if the device rebooted and
        // froze again within the first 3s of that new session, before any heartbeat tick
        // had a chance to fire. Low-probability, but don't over-read a small gap here.
        // jwc-26-0828-1540: REMOVED screen 6 -- the hbUp readout is unreliable and misled me. \/
        // It compares the last heartbeat's uptime against the crash snapshot's, and claims that
        // tells you whether the scheduler died instantly or kept running. It does NOT: the
        // heartbeat only writes every 20s (game.onUpdateInterval(20000, ...)), so what this line
        // actually reports is whether the USER waited 20 seconds before pressing reset. Two
        // reports differing only in reset timing produced "Sys froze AT" vs "Sys alive +75s", and
        // I read real meaning into that difference during the 26-0828 investigation. It was noise.
        // The heartbeat writer itself is KEPT (still useful as a liveness marker in flash); only
        // this misleading interpretation of it is gone.
        // ORIGINAL:
        // if (settings.exists("hbUp")) {
        //     let crash_HbUp_Int = settings.readNumber("hbUp")
        //     if (crash_HbUp_Int > crash_Snap_Up_Int) {
        //         game.splash("Sys alive +" + (crash_HbUp_Int - crash_Snap_Up_Int) + "s", "after transition began")
        //     } else {
        //         game.splash("Sys froze AT", "the transition itself")
        //     }
        // }
        // jwc-26-0828-1540: REMOVED /\
        // jwc-26-0728-1000: NEW /\
    } else {
        // jwc-26-0828-1300: REPLACED the silent else -- it was swallowing real freezes. \/
        // MY REGRESSION, and it cost a real data point: NET_MY froze and produced NO report at all.
        // The gate above corroborates a RESIDENCY death with crashRndr >= 0, but jwc-26-0828-1700
        // disabled the only writer that can set it, so crashRndr is permanently -1 and every
        // resident freeze fell into this branch and vanished. "No report" did not mean "no freeze".
        //
        // The device genuinely cannot tell a resident FREEZE from the user pressing RESET while on
        // a page -- both leave the same residency marker, and distinguishing them needs a
        // per-render marker costing ~80 flash writes/min on the page under suspicion.
        // BUT THE USER CAN TELL: they know whether they pressed reset. So stop trying to decide it
        // in firmware and report it honestly with the ambiguity stated. Zero extra writes.
        //
        // ONE screen, not the full eight: after a deliberate reset that is a single button press,
        // versus the 8-screen wall that made this behaviour unacceptable the first time round
        // (see jwc-26-0828-1330). And crash_Count_Int is deliberately NOT incremented here -- an
        // ambiguous event must never inflate the tally, which was the original bug at that same
        // timestamp.
        // ORIGINAL: crash_Count_Int = settings.exists("crashCount") ? settings.readNumber("crashCount") : 0
        crash_Count_Int = settings.exists("crashCount") ? settings.readNumber("crashCount") : 0
        // jwc-26-0831-0930: dialog REMOVED (per user). Every normal power-off/on cycle left the
        // residency marker in this same "not cleanly cleared" state -- there is no clean-shutdown
        // hook on a micro:bit, power just cuts -- so this fired on nearly EVERY boot, not just real
        // freezes, and had become pure noise (the "Hard-Reset from Screen:..." popup the user saw
        // every startup). The comments below explain why the firmware genuinely cannot tell a real
        // freeze apart from a normal power-cycle from this marker alone; rather than fake a fix,
        // just stop popping the dialog. The residency data is still WRITTEN to flash (crash_LastScreenSwitch_Int,
        // crashAt) in case it's ever wanted for inspection -- only the boot-time popup is gone.
        // if (crash_LastScreenSwitch_Int >= crash_RESIDENT_BASE_INT) {
        //     // jwc-26-0828-1530: REPLACED the wording -- state only what is CERTAIN (user's phrasing). \/
        //     // Progression: "reset? or froze" (1300, misplaced '?') -> "reset or crash?" (1510) ->
        //     // this. Both earlier versions asked the reader to decide between two causes. This one
        //     // stops guessing: a hard reset DID happen from this screen, and that is true whether the
        //     // device froze first or the user simply pressed the button. The firmware cannot know
        //     // which -- so it now reports the event, not a speculated cause.
        //     // The crash signal is not lost, it just moves to the reader: if you did NOT press reset,
        //     // then an unexplained hard-reset from this screen IS the finding.
        //     // Widths: title 15 chars; subtitle 16 at worst ("Screen: Health_1"). Report's widest
        //     // existing subtitle is 21, so both fit comfortably.
        //     // ORIGINAL: game.splash("Was on " + ctrl_TitleOfPage_Fn(crash_LastScreenSwitch_Int - crash_RESIDENT_BASE_INT), "reset or crash?")
        //     game.splash("Hard-Reset from", "Screen: " + ctrl_TitleOfPage_Fn(crash_LastScreenSwitch_Int - crash_RESIDENT_BASE_INT))
        //     // jwc-26-0828-1530: REPLACED /\
        // }
        // jwc-26-0828-1300: REPLACED /\
    }
} else {
    crash_Count_Int = 0
}
// Always re-arm: clear the marker so a clean, crash-free run doesn't get misread as a
// death at the NEXT boot.
health_WriteNumber_Fn("crashAt", -1)
crash_LastScreenSwitch_Int = -1
// jwc-26-0827-2250: NEW - re-arm the in-render trap marker for the same reason. \/
// health_RenderExit_Fn only clears "crashRndr" when the render it armed actually COMPLETES. After
// a freeze it is left set, which is precisely the signal we read above -- but if it were not also
// cleared here it would stay set forever and report "In render YES" on every future boot, turning
// a one-time finding into a permanent false positive.
health_WriteNumber_Fn("crashRndr", -1)
// jwc-26-0828-1200: NEW - re-arm crashPhase too, same reasoning as crashRndr above: it is only
// meaningful as "the phase the LAST run died at", so a stale value would report a phantom hang
// on every future boot.
health_WriteNumber_Fn("crashPhase", -1)
// jwc-26-0827-2250: NEW /\
// jwc-26-0728-1000: NEW - seed the heartbeat clock at boot, not 0. \/
// Without this, DEBUG's "Heart" row would compute control.millis() - 0 for the first 3
// seconds after boot (before the heartbeat timer's first tick) -- i.e. show the raw
// milliseconds-since-power-on as a bogus multi-thousand-second "gap".
heartbeat_LastMs_Int = control.millis()
// jwc-26-0728-1000: NEW /\
// jwc-26-0728-0700: NEW /\
// jwc-26-0519: Start on page 0 (Drive) - auto-detects single bot
// jwc-26-0831-0800: welcome splash REMOVED (per user). It was the boot's SECOND game.splash (after the
// crash report), and a later splash draws over whatever the earlier one left on screen -- that leftover
// was the residue. Deleting it kills the residue at the source; the nav hints it showed (A:Next / B:Prev
// / Menu) are already on every screen's own nav row, so nothing is lost. The FIRST boot splash (the crash
// report) still comes up clean, because the runtime paints a fresh frame for the first dialog. \/
// ORIGINAL: game.splash("Screen: Nxt[A] Prv[B]", "OK/Yes: [Menu]")
switchToPage(0)
// jwc-26-0827-2250: NEW - arm the residency marker for the boot page. \/
// Without this there is a real hole in the new residency scheme: the re-arm above writes -1, and
// this switchToPage(0) is a DIRECT call, not routed through the deferred page-switch consumer that
// does the crash bookkeeping. So nothing would re-arm the marker until the user's first manual
// navigation -- meaning a freeze while sitting on DRIVE straight after boot would still report
// nothing, which is the exact class of bug this whole change exists to catch.
crash_LastScreenSwitch_Int = crash_RESIDENT_BASE_INT + currentPage
health_WriteNumber_Fn("crashAt", crash_LastScreenSwitch_Int)
// jwc-26-0827-2250: NEW /\
// jwc-26-0827-1140: NEW - count every engine frame, feeding the RunLoop fps readout. \/
// game.onUpdate() has NO interval check -- the engine calls it once per frame
// (verified in pxt-common-packages libs/game/gameutil.ts), so this is a true frame counter.
// Drained once a second by the 1Hz sampler into runLoop_Rate_Fps_Int.
// Placed here, immediately after the initial switchToPage, purely because it is unambiguous
// top-level code: an earlier attempt to anchor this next to the 50ms handler accidentally matched
// a COMMENTED-OUT copy of that handler in an archive block and un-commented it. Kept away from
// archived regions on purpose.
game.onUpdate(function () {
    runLoop_Count_Int += 1
})
// jwc-26-0827-1140: NEW /\
// jwc-26-0523-1900: REPLACED 50ms polling loop - gated drive to Control_1 only; removed A+B chord + chord-undo (arms moved to Control_2 D-pad); kept blink-tick decrement; added armLastMoved_BlinkTicks expiry for Control_2 \/
// ORIGINAL (verbatim):
// // jwc-26-0519: Drive control loop (50ms = 20fps) - only active on Screen 0 (Drive)
// game.onUpdateInterval(50, function () {
// if (currentPage != 0) return
// 
// let isMoving = false
// let direction = "stop"
// // jwc-26-0523-0300: REPLACED turbo logic - A+B now toggles arm mode (turbo retired but kept) \/
// // ORIGINAL:
// // let isTurbo = controller.A.isPressed() && controller.B.isPressed()
// // if (controller.up.isPressed()) {
// //     direction = isTurbo ? "forward_turbo" : "forward"
// //     isMoving = true
// // } else if (controller.down.isPressed()) {
// //     direction = isTurbo ? "backward_turbo" : "backward"
// //     isMoving = true
// // } else if (controller.left.isPressed()) {
// //     direction = isTurbo ? "left_turbo" : "left"
// //     isMoving = true
// // } else if (controller.right.isPressed()) {
// //     direction = isTurbo ? "right_turbo" : "right"
// //     isMoving = true
// // }
// // jwc-26-0523-0300: REPLACED /\
// 
// // jwc-26-0523-0300: NEW - Rising-edge detect of A+B chord -> toggle arm mode (S7 <-> S6) \/
// let isAB_ChordNow_Bool = controller.A.isPressed() && controller.B.isPressed()
// if (isAB_ChordNow_Bool && !prevAB_Chord_Bool) {
// // jwc-26-0523-0700: NEW - Undo recent arm cmd before toggling \/
// // The first-pressed button of the chord has already fired its arm cmd (~5-50ms ago).
// // Send the REVERSE cmd now so net displacement = 0; user perceives chord = pure mode toggle.
// let undoAppliedHint_Str = ""
// if (lastArmCmd_Sent_Str != "" && (game.runtime() - lastArmCmd_Sent_Tick_Int) < LAST_ARM_UNDO_WINDOW_MS_INT) {
// let undoCmd_Str = ""
// if (lastArmCmd_Sent_Str == "arm1_up") {
// undoCmd_Str = "arm1_dn"
// } else if (lastArmCmd_Sent_Str == "arm1_dn") {
// undoCmd_Str = "arm1_up"
// } else if (lastArmCmd_Sent_Str == "arm2_up") {
// undoCmd_Str = "arm2_dn"
// } else if (lastArmCmd_Sent_Str == "arm2_dn") {
// undoCmd_Str = "arm2_up"
// }
// if (undoCmd_Str != "") {
// sendDriveCommand(undoCmd_Str)
// undoAppliedHint_Str = "+undo"
// }
// }
// lastArmCmd_Sent_Str = ""
// // jwc-26-0523-0700: NEW /\
// currentArmMode_Int = currentArmMode_Int == 1 ? 2 : 1
// driveLastCommand = "ARM->" + currentArmMode_Int + undoAppliedHint_Str
// // jwc-26-0523-0500: NEW - trigger A+B button green-flash blink
// ctrlBtnAB_BlinkTicks_Int = CTRLBTN_BLINK_TICKS_INT
// renderPage_Drive()
// }
// prevAB_Chord_Bool = isAB_ChordNow_Bool
// // jwc-26-0523-0300: NEW /\
// 
// // jwc-26-0523-0500: NEW - Decrement blink-tick counters; re-render once when any expires (1 -> 0) \/
// let blinkExpired_Bool = false
// if (ctrlBtnA_BlinkTicks_Int > 0) {
// ctrlBtnA_BlinkTicks_Int -= 1
// if (ctrlBtnA_BlinkTicks_Int == 0) blinkExpired_Bool = true
// }
// if (ctrlBtnB_BlinkTicks_Int > 0) {
// ctrlBtnB_BlinkTicks_Int -= 1
// if (ctrlBtnB_BlinkTicks_Int == 0) blinkExpired_Bool = true
// }
// if (ctrlBtnAB_BlinkTicks_Int > 0) {
// ctrlBtnAB_BlinkTicks_Int -= 1
// if (ctrlBtnAB_BlinkTicks_Int == 0) blinkExpired_Bool = true
// }
// if (blinkExpired_Bool) renderPage_Drive()
// // jwc-26-0523-0500: NEW /\
// 
// // jwc-26-0523-0300: NEW - D-pad drive (non-turbo only, since A+B is now arm-mode toggle) \/
// if (controller.up.isPressed()) {
// direction = "forward"
// isMoving = true
// } else if (controller.down.isPressed()) {
// direction = "backward"
// isMoving = true
// } else if (controller.left.isPressed()) {
// direction = "left"
// isMoving = true
// } else if (controller.right.isPressed()) {
// direction = "right"
// isMoving = true
// }
// // jwc-26-0523-0300: NEW /\
// 
// if (isMoving) {
// sendDriveCommand(direction)
// driveLastCommand = direction.toUpperCase()
// driveIdleCount = 0
// renderPage_Drive()
// } else {
// // Send stop with throttling (first 5 idle cycles, then stop sending)
// driveIdleCount += 1
// if (driveIdleCount <= 5) {
// sendDriveCommand("stop")
// driveLastCommand = "STOP"
// if (driveIdleCount == 1) renderPage_Drive()
// }
// }
// })
// NEW: serves both Control_1 (drive polling) and Control_2 (arm-blink expiry).
// Drive polling is gated to currentPage == 0 (Control_1). Blink decrement runs on Control_1 + Control_2.
// --- Blink-tick decrement (A/B/AB legacy) - kept for any future reuse on Control_1 (A/B retired here) ---
// jwc-26-0523-2300: REMOVED Control_2 D-pad highlight refresh - D-pad arrows are now static (Program-style); no per-tick refresh needed \/
// PRIOR (jwc-26-0523-2000, verbatim):
// if (currentPage == 1) {
// let anyDpadHeld_Bool = controller.up.isPressed() || controller.down.isPressed() || controller.left.isPressed() || controller.right.isPressed()
// if (anyDpadHeld_Bool || prev_Ctrl2_DpadHeld_Bool) {
// renderPage_ArmJog()
// }
// prev_Ctrl2_DpadHeld_Bool = anyDpadHeld_Bool
// }
// Press feedback now lives entirely in the right-column arm-angle green flash (armLastMoved_Int + armLastMoved_BlinkTicks_Int).
// jwc-26-0523-2300: REMOVED /\
game.onUpdateInterval(50, function () {
    // jwc-26-0810-2350: NEW - Mod_1/2/3 deferred GET_ALL refresh, checked FIRST, before the
    // pendingPage_Int block below. Ordering is the whole point: switchToPage() (called from the
    // pendingPage_Int block later in THIS tick) is what sets pendingModRefresh_PageNum_Int, so
    // this check -- running BEFORE that -- sees it still -1 on the tick it was just set, and
    // only picks it up on the FOLLOWING tick, 50ms later. That gap is a real frame boundary,
    // guaranteeing the immediate render switchToPage() already did gets an actual chance to
    // flush to the physical screen before this potentially-500ms wait begins. See
    // pendingModRefresh_PageNum_Int's own declaration comment for why a second render call
    // inside the SAME tick (tried first) didn't work. \/
    // jwc-26-0811-0050: REPLACED - added a `pendingPage_Int < 0` guard: a NEW page switch
    // already queued at this exact tick must take priority over finishing a stale refresh from
    // the page being left. Without this, Mod_1 -> Mod_2 (or any Mod-to-Mod hop) inherited a
    // full up-to-500ms block from Mod_1's OWN still-pending refresh (this check ran BEFORE the
    // pendingPage_Int block later in the same tick, so it saw pendingModRefresh_PageNum_Int==
    // currentPage still true and ran the wait to completion first) -- confirmed on hardware:
    // Control_2->Mod_1 and LANS_ALL->Mod_3 (neither source page ever sets this flag) were fast,
    // while every Mod-to-Mod transition specifically lagged. Dropping the stale refresh instead
    // costs nothing but that one visit's background update; switchToPage() re-arms the flag
    // fresh on every entry, so the page gets another chance next time it's visited. ORIGINAL:
    // if (pendingModRefresh_PageNum_Int >= 0 && pendingModRefresh_PageNum_Int == currentPage) { \/
    if (pendingPage_Int < 0 && pendingModRefresh_PageNum_Int >= 0 && pendingModRefresh_PageNum_Int == currentPage) {
        // jwc-26-0811-0050: REPLACED /\
        let pageToRefresh_Int = pendingModRefresh_PageNum_Int
        pendingModRefresh_PageNum_Int = -1
        settingsOverride_SendGetAll_AndWaitForReply_Fn()
        // jwc-26-0825-1930: REPLACED - dispatch by the KIND of the CAPTURED page (via the
        // generalized ctrl_KindOfPage_Fn, not ctrl_CurrentKind_Fn) instead of a literal number.
        // Must stay keyed on pageToRefresh_Int, not currentPage: the whole reason this value was
        // captured separately is that the wait above can yield long enough for the user to have
        // already navigated to a DIFFERENT page by the time this fires. ORIGINAL:
        // if (pageToRefresh_Int == 2) {...} else if (pageToRefresh_Int == 3) {...} else if
        // (pageToRefresh_Int == 4) {...}  \/
        // jwc-26-0826-1850: REPLACED - skip this re-render entirely if a page switch is now
        // pending. \/
        // The guard on the enclosing `if` only proves no switch was queued when this block STARTED;
        // settingsOverride_SendGetAll_AndWaitForReply_Fn above yields (pause(10)), so the user can
        // and does press A/B during it -- that is exactly the case the 1850 wait-abort exists for.
        // Once pendingPage_Int is set, pageToRefresh_Int names a page being LEFT, so this ~200ms
        // render paints a screen that switchToPage is about to replace a few lines later in this
        // same tick. Skipping it removes ~200ms from the stall AND removes a redundant
        // destroyAllSpritesOfKind + ~20-sprite rebuild immediately ahead of another one -- the
        // shape of churn this file already ties to white-screen lockups (jwc-26-0728-0130).
        // Nothing is lost: switchToPage renders the destination page itself, and the abandoned
        // Mod page re-arms its own refresh the next time it is entered.
        // ORIGINAL (ungated):
        // let refreshKind_Str = ctrl_KindOfPage_Fn(pageToRefresh_Int)
        // if (refreshKind_Str == "calibWhl") {
        //     renderPage_Mod1()
        // } else if (refreshKind_Str == "calibWhlTrbo") {
        //     renderPage_Mod2()
        // } else if (refreshKind_Str == "calibArm") {
        //     renderPage_Mod3()
        // } \/
        if (pendingPage_Int < 0) {
            let refreshKind_Str = ctrl_KindOfPage_Fn(pageToRefresh_Int)
            if (refreshKind_Str == "calibWhl") {
                renderPage_Mod1()
            } else if (refreshKind_Str == "calibWhlTrbo") {
                renderPage_Mod2()
            } else if (refreshKind_Str == "calibArm") {
                renderPage_Mod3()
            }
        }
        // jwc-26-0826-1850: REPLACED /\
        // jwc-26-0825-1930: REPLACED /\
    } else if (pendingModRefresh_PageNum_Int >= 0) {
        // User navigated away again before this fired (either a new page switch is already
        // queued this same tick, or landed on a different page) -- drop it. Refreshing/
        // redrawing a page that's no longer current would be wasted work and risks a visible
        // wrong-page flash.
        pendingModRefresh_PageNum_Int = -1
    }
    // jwc-26-0810-2350: NEW /\
    // jwc-26-0728-0130: perform any pending page switch HERE, on the game fiber. \/
    // This block MUST stay above the early-return below, otherwise page changes would be
    // impossible from Config(2)/Network(3)/Debug(4).
    // The A/B handlers no longer call switchToPage themselves; they only set
    // pendingPage_Int.
    // jwc-26-0728-0700: REPLACED - wrapped with the flight recorder. \/
    // ORIGINAL (verbatim):
    // if (pendingPage_Int >= 0) {
    //     switchToPage(pendingPage_Int)
    //     pendingPage_Int = -1
    // }
    // WHY: switchToPage() itself is still atomic (no yield points -- see the
    // flight-recorder note by pendingPage_Target_Int's declaration), so this wrapper adds
    // no synchronization. What it adds is a MARKER THAT SURVIVES A HARDWARE RESET. If
    // switchToPage() is what's dying (an image.create() panic, a driver hang), the value
    // written to flash on the line immediately before the call is still there at the next
    // boot; the "crashAt" clear on the line immediately after only executes if
    // switchToPage() actually returned. serial.writeLine calls bracket the same window in
    // case the device is connected to the MakeCode editor's Device console over WebUSB.
    if (pendingPage_Int >= 0) {
        // Capture-then-clear pendingPage_Int BEFORE the (long, ~200ms) switchToPage()
        // call, not after -- so a button pressed while switchToPage is executing queues
        // its event fiber-side and sets a NEW pendingPage_Int that survives, instead of
        // being clobbered by a "pendingPage_Int = -1" that runs only after switchToPage
        // returns.
        pendingPage_Target_Int = pendingPage_Int
        pendingPage_Int = -1
        // jwc-26-0827-1500: REPLACED *10 -> *100. THE OLD ENCODING WAS SILENTLY AMBIGUOUS. \/
        // from*10+to only round-trips while `to` is a single digit. The tier split took the page
        // count from 9 (0-8) to 11 (0-10), so a target of 10 now overflows into the tens column:
        //     page  9 -> 10  encodes 9*10+10  = 100
        //     page 10 ->  0  encodes 10*10+0  = 100     <-- SAME VALUE
        // Both then decode and print as "11>1". Observed on hardware 26-0827: the recorder
        // reported "DIED switching 11>1" while the user had watched the freeze happen going
        // F/G -> G/G, i.e. 9 -> 10. The report was not wrong about the crash, it was ambiguous
        // about WHERE -- the worst possible failure in a flight recorder, because it sends you
        // looking at the wrong transition.
        // *100 gives each field its own decade and is good to 99 pages, far past any plausible
        // count here. Both decode sites (the boot splash and Health_1's Crash row) are updated to
        // /100 and %100 in the same change -- they MUST move together or the display silently
        // misreads every stored value.
        // NOTE: values written by older firmware are misread after this change. That is
        // acceptable: crashAt is re-armed to -1 on every boot and every clean switch, so a stale
        // value survives at most one reboot, and this reset also clears crashCount.
        // The plan file flagged exactly this ("digit-safety assumption still fine at 9 total
        // pages, confirm explicitly rather than assuming") and it was not re-checked when the page
        // count changed.
        // ORIGINAL: crash_LastScreenSwitch_Int = currentPage * 10 + pendingPage_Target_Int
        crash_LastScreenSwitch_Int = currentPage * 100 + pendingPage_Target_Int
        // jwc-26-0827-1500: REPLACED /\
        health_WriteNumber_Fn("crashAt", crash_LastScreenSwitch_Int)
        // jwc-26-0728-0930: NEW - pre-crash snapshot, written alongside "crashAt". \/
        // A panic can only be diagnosed from state captured BEFORE it happens -- once the
        // runtime panics, our TS code never runs again to record anything new. These
        // fields don't need their own clear-after-switchToPage: "crashAt" is the sole
        // sentinel that gates whether boot ever reads them back, so stale leftovers here
        // are harmless. health_SpriteCount_Int/health_Uptime_Sec_Int/rx_Rate_PerSec_Int/
        // tx_Rate_PerSec_Int are the 1Hz-sampled health-page values (up to ~1s stale);
        // bot count is read live since it costs nothing extra.
        // jwc-26-0827-2250: REPLACED six separate writeNumber calls with ONE packed string. \/
        // Every page switch was costing 8 flash writes (crashAt + these 6 + the clear below).
        // Flash appends are ~8ms but the store's periodic COMPACTION measured ~470ms on hardware,
        // and the 26-0827 crash report showed a 1209ms peak main-loop gap -- roughly 2-3
        // compactions. The recorder was plausibly causing a large share of the very stall it
        // exists to measure. Packing the snapshot takes the transition from 8 writes to 3.
        // Comma-joined and parsed back with .split(",") + parseFloat, both of which already have
        // live precedent in this file (see the radio packet parser's .split(",") and its
        // parseFloat conversions) -- parseInt is used nowhere in this codebase.
        // render_Overlap_Int rides along as a 7th field: it has been counted since 26-0827 but
        // NEVER displayed anywhere, so this is the first readout it has ever had, and it costs
        // nothing extra to carry here.
        // ORIGINAL: health_WriteNumber_Fn("crashSprt", health_SpriteCount_Int)
        // ORIGINAL: health_WriteNumber_Fn("crashUp", health_Uptime_Sec_Int)
        // ORIGINAL: health_WriteNumber_Fn("crashRx", rx_Rate_PerSec_Int)
        // ORIGINAL: health_WriteNumber_Fn("crashTx", tx_Rate_PerSec_Int)
        // ORIGINAL: health_WriteNumber_Fn("crashBots", scoreboard_BotsAll_ArrayListOfText_2D.length)
        // ORIGINAL: health_WriteNumber_Fn("crashLag", tick_Gap_Max_Ms_Int)
        // jwc-26-0901-1940: REPLACED field 5, tick_Gap_Max_Ms_Int -> tick_Gap_Last_Ms_Int, per user.
        // WHY: tick_Gap_Max_Ms_Int is a PEAK-SINCE-BOOT watermark, only cleared by an explicit
        // stats-reset -- so on a device with an hour of uptime it reported the worst pause that
        // happened ANYWHERE in that hour, not the pause at the moment of the crash. A real
        // diagnosis went badly wrong on exactly this: a report reading "Lag 1538ms" was taken as
        // "the freeze lasted 1.5s", when that peak had most likely been set by a stress-test run
        // 30 minutes EARLIER and had nothing to do with the crash being investigated.
        // tick_Gap_Last_Ms_Int is the gap measured on the MOST RECENT 100ms tick, so it answers
        // the question the crash report actually needs to answer: was the scheduler already
        // stalling right before this died, or was it healthy and something in the switch itself
        // killed it? A healthy reading here (~100ms) exonerates the scheduler entirely.
        // NOTE ON TIMING: this snapshot is written BEFORE switchToPage runs, so this value
        // describes the state going INTO the switch, not during it. That is the intended reading.
        // Field COUNT is deliberately unchanged at 7, so the reader's ">= 7" guard and every
        // field index below it stay valid -- this is a swap, not an addition.
        // ORIGINAL: ... + "," + tick_Gap_Max_Ms_Int + "," + render_Skipped_Int)
        health_WriteString_Fn("crashSnap", "" + health_SpriteCount_Int + "," + health_Uptime_Sec_Int + "," + rx_Rate_PerSec_Int + "," + tx_Rate_PerSec_Int + "," + scoreboard_BotsAll_ArrayListOfText_2D.length + "," + tick_Gap_Last_Ms_Int + "," + render_Skipped_Int)
        // jwc-26-0827-2250: REPLACED /\
        // jwc-26-0728-0930: NEW /\
        serial.writeLine("* CRASH-REC: entering switchToPage " + currentPage + ">" + pendingPage_Target_Int)
        switchToPage(pendingPage_Target_Int)
        serial.writeLine("* CRASH-REC: switchToPage returned, holding window for flush")
        // jwc-26-0728-1000: NEW - widen the armed window past switchToPage() itself. \/
        // switchToPage() only manipulates sprite objects; the actual pixel flush to the
        // physical ST7735 over SPI happens in the ENGINE's own per-frame step, which runs
        // separately, AFTER this callback returns. If the hang is there rather than in our
        // TS code, clearing crashAt immediately (the original design) erases the marker
        // before the hang even happens. pause() yields this fiber for ~2 frames, giving the
        // engine's background render/flush step room to run -- and potentially hang --
        // while the marker is still armed. This is also what lets the heartbeat's own timer
        // interleave and tick forward during the pause if the scheduler is still healthy.
        pause(100)
        serial.writeLine("* CRASH-REC: flush window elapsed, clearing crashAt")
        // jwc-26-0728-1000: NEW /\
        // jwc-26-0827-2250: REPLACED the "nothing to see" clear with a RESIDENCY marker. \/
        // This is the whole blind spot. The old line disarmed the recorder the instant a page
        // finished loading, so every freeze that happened while SITTING on a page -- i.e. driven
        // by a timer rather than by a button press -- left crashAt at -1, and the boot check
        // silently reported nothing. Two Screen G (NET_MY) freezes did exactly that.
        // Same write count as before; the write simply carries information now instead of
        // throwing it away. Boot decodes >= crash_RESIDENT_BASE_INT as "died resident on page N".
        // ORIGINAL: crash_LastScreenSwitch_Int = -1
        // ORIGINAL: health_WriteNumber_Fn("crashAt", -1)
        crash_LastScreenSwitch_Int = crash_RESIDENT_BASE_INT + currentPage
        health_WriteNumber_Fn("crashAt", crash_LastScreenSwitch_Int)
        // jwc-26-0827-2250: REPLACED /\
    }
    // jwc-26-0728-0700: REPLACED /\
    // Loop is no-op on Config (2) and Network (3)
    // jwc-26-0825-1930: REPLACED - kind checks instead of literal numbers, defensively: DRIVE and
    // CONTROL never move from flat indices 0/1 in this redesign, so this specific site was never
    // actually broken by the renumbering -- converted anyway for consistency with every other
    // currentPage==N site this round, and so a future reorder of the Standard tier's first two
    // entries (not something this task does, but not impossible either) can't silently break this
    // gate the way it would have before. ORIGINAL: if (currentPage != 0 && currentPage != 1) {
    // return }  \/
    // jwc-26-1115-1300: NEW - Mod_* 'Sent' message blink / auto-clear tick (placed BEFORE the Drive/Control-only early return below, so it runs on Mod pages)
    mod_SentMsg_Tick_Fn()
    let ctrlPollKind_Str = ctrl_CurrentKind_Fn()
    if (ctrlPollKind_Str != "drive" && ctrlPollKind_Str != "armJog") {
        return
    }
    // jwc-26-0825-1930: REPLACED /\
    // --- Control_1 (Drive) polling: D-pad -> wheel commands ---
    // jwc-26-0530-1000: REPLACED /\
    // jwc-26-0825-1930: REPLACED - kind check instead of literal number, condition line only
    // (body below unchanged). ORIGINAL: if (currentPage == 0) {  \/
    if (ctrlPollKind_Str == "drive") {
        // jwc-26-0825-1930: REPLACED /\
        direction = "stop"
        // jwc 26-0713: reset the moving-latch each tick. It was never cleared, so after the first
        // d-pad press the loop stayed in the "moving" branch forever -> re-rendering + radio-sending
        // every 50ms even when idle (the throttled-stop path below was effectively dead code).
        isMoving = false
        // jwc-26-0530-1000: REPLACED turbo modifier: B → Menu (B is now Prev-Screen; Menu is now OK/Action including turbo on Drive) \/
        // PRIOR (jwc-26-0523-2000): let isTurbo_Bool = controller.B.isPressed()
        // Bot still handles forward_turbo/backward_turbo/left_turbo/right_turbo via bot_Servo_Motors_Turbo_HardCoded_Fn (no bot change needed).
        isTurbo_Bool = controller.menu.isPressed()
        // jwc-26-0530-1000: REPLACED /\
        if (controller.up.isPressed()) {
            direction = isTurbo_Bool ? "forward_turbo" : "forward"
isMoving = true
        } else if (controller.down.isPressed()) {
            direction = isTurbo_Bool ? "backward_turbo" : "backward"
isMoving = true
        } else if (controller.left.isPressed()) {
            direction = isTurbo_Bool ? "left_turbo" : "left"
isMoving = true
        } else if (controller.right.isPressed()) {
            direction = isTurbo_Bool ? "right_turbo" : "right"
isMoving = true
        }
        // jwc-26-0523-2000: RESTORED /\
        // jwc-26-0825-0230: REPLACED - STAGE 2 traffic reduction. This loop was the single
        // biggest source of radio traffic in the whole system: it re-sent the SAME direction
        // every 50ms tick = 20 sends/sec per driver while a D-pad direction is held, 59 of every
        // 60 being byte-identical repeats. With bots sharing one channel that is what breaks
        // scale -- 10 simultaneous drivers offered ~200 packets/sec, an estimated ~15% collision
        // loss (and each send also performs two radio.setGroup switches).
        //
        // Now SEND-ON-CHANGE plus a ~2Hz keepalive: fire immediately when the direction actually
        // changes (so response feel is unchanged -- it is the repeats that are dropped, not the
        // first send), then only every DRIVE_KEEPALIVE_TICKS thereafter. ~8x fewer packets.
        //
        // The keepalive is NOT redundant: it recovers a lost initial command, and it is what
        // lets the bot run a watchdog ("no command for ~1.5s -> stop") -- which is strictly safer
        // than today, where a lost stop leaves the bot driving with nothing to catch it.
        //
        // Stop burst cut 5 -> 2: still the fast, explicit path on release (the bot must not wait
        // for its watchdog to notice, that would coast ~1.5s and feel awful), but 2 sends at the
        // measured delivery rate already make an all-lost stop vanishingly unlikely, and the
        // watchdog now backstops the case where it does happen.
        // ORIGINAL:
        // if (isMoving) {
        //     sendDriveCommand(direction)
        //     driveLastCommand = direction.toUpperCase()
        //     driveIdleCount = 0
        // } else {
        //     // Send stop with throttling (first 5 idle cycles, then stop sending)
        //     driveIdleCount += 1
        //     if (driveIdleCount <= 5) {
        //         sendDriveCommand("stop")
        //         driveLastCommand = "STOP"
        //     }
        // } \/
        if (isMoving) {
            driveKeepalive__50_MsecPerTick_TicksTotal_Int += 1
            if (direction != driveLastSent_Str || driveKeepalive__50_MsecPerTick_TicksTotal_Int >= DRIVE_KEEPALIVE__50_MSEC_PER_TICK__TICKS_TOTAL_INT) {
                sendDriveCommand(direction)
                driveLastSent_Str = direction
                driveKeepalive__50_MsecPerTick_TicksTotal_Int = 0
            }
            driveLastCommand = direction.toUpperCase()
            driveIdleCount = 0
        } else {
            driveIdleCount += 1
            // Clear the send-on-change memory so the NEXT press always sends immediately rather
            // than waiting on a keepalive tick.
            driveLastSent_Str = ""
            driveKeepalive__50_MsecPerTick_TicksTotal_Int = 0
            if (driveIdleCount <= 2) {
                sendDriveCommand("stop")
                driveLastCommand = "STOP"
            }
        }
        // jwc-26-0825-0230: REPLACED /\
        // jwc 26-0713: DIRTY-CHECK the render -- only redraw renderPage_Drive() when the
        // on-screen state (direction + turbo) actually changes, instead of every 50ms. The
        // full-screen image.create(160,120) + dozens of drawLine + destroy/recreate-all-sprites
        // was running 20x/sec = the input/display lag (and it delayed each radio send). Drive
        // commands still send every tick while moving; only the redraw is throttled.
        driveRenderKey_Str = "" + direction + "|" + (isTurbo_Bool ? "T" : "-")
        if (driveRenderKey_Str != lastDriveRenderKey_Str) {
            lastDriveRenderKey_Str = driveRenderKey_Str
            renderPage_Drive()
        }
        // jwc-26-0530-1000: REPLACED turbo-indicator refresh: B → Menu \/
        // PRIOR (jwc-26-0523-2100): tracked controller.B.isPressed() / prev_Ctrl1_BPressed_Bool
        // Without this, Menu pressed/released while D-pad idle wouldn't update the right-side TURBO indicator.
        menuPressedNow_Bool = controller.menu.isPressed()
        if (menuPressedNow_Bool != prev_Ctrl1_MenuPressed_Bool) {
            renderPage_Drive()
        }
        prev_Ctrl1_MenuPressed_Bool = menuPressedNow_Bool
    }
    if (ctrlBtnA_BlinkTicks_Int > 0) {
        ctrlBtnA_BlinkTicks_Int += 0 - 1
        if (ctrlBtnA_BlinkTicks_Int == 0) {
            blinkExpired_Bool = true
        }
    }
    if (ctrlBtnB_BlinkTicks_Int > 0) {
        ctrlBtnB_BlinkTicks_Int += 0 - 1
        if (ctrlBtnB_BlinkTicks_Int == 0) {
            blinkExpired_Bool = true
        }
    }
    if (ctrlBtnAB_BlinkTicks_Int > 0) {
        ctrlBtnAB_BlinkTicks_Int += 0 - 1
        if (ctrlBtnAB_BlinkTicks_Int == 0) {
            blinkExpired_Bool = true
        }
    }
    // jwc-26-0825-1930: REPLACED - reuses ctrlPollKind_Str from the top of this same tick, same
    // fix as the gate above. ORIGINAL: if (blinkExpired_Bool && currentPage == 0) {  \/
    if (blinkExpired_Bool && ctrlPollKind_Str == "drive") {
        renderPage_Drive()
    }
    // jwc-26-0825-1930: REPLACED /\
    // --- Control_2 (Arms) arm-blink expiry: clear green flash after ~200ms ---
    if (armLastMoved_BlinkTicks_Int > 0) {
        armLastMoved_BlinkTicks_Int += 0 - 1
        if (armLastMoved_BlinkTicks_Int == 0) {
            armLastMoved_Int = 0
            if (currentPage == 1) {
                renderPage_ArmJog()
            }
        }
    }
})
// jwc-26-0519: Blink selected param on Config screen every 1 sec
// jwc-26-0521-1320: REPLACED - also blink on Screen 2 (Network) for selected bot row \/
// if (currentPage == 1) { ... }
// jwc-26-0521-1320: REPLACED /\
// jwc-26-0523-1900: REPLACED page indices: Config 1->2, Network 2->3 (shifted by Control_2 insertion at idx 1) \/
// ORIGINAL (verbatim):
// game.onUpdateInterval(1000, function () {
// mod_BlinkOn = !mod_BlinkOn
// if (currentPage == 1) {
// renderPage_Mod1()
// } else if (currentPage == 2) {
// renderPage_NetAll()
// }
// })
// jwc-26-0806-2040: REPLACED - CALIBRATE split into 3 pages (2/3/4); the selected-param blink
// needs to redraw whichever of the 3 is visible. ORIGINAL:
// if (currentPage == 2) { renderPage_Mod1() } \/
// jwc-26-0825-1930: REPLACED - dispatch by KIND instead of literal currentPage number. ORIGINAL:
// if (currentPage == 2) {...} else if (currentPage == 3) {...} else if (currentPage == 4) {...}  \/
game.onUpdateInterval(1000, function () {
    mod_BlinkOn = !(mod_BlinkOn)
    let ctrlBlinkKind_Str = ctrl_CurrentKind_Fn()
    if (ctrlBlinkKind_Str == "calibWhl") {
        renderPage_Mod1()
    } else if (ctrlBlinkKind_Str == "calibWhlTrbo") {
        renderPage_Mod2()
    } else if (ctrlBlinkKind_Str == "calibArm") {
        renderPage_Mod3()
    }
    // jwc-26-0825-1930: REPLACED /\
    // jwc-26-0806-2040: REPLACED /\
    // jwc-26-0727-1840: REMOVED the page-3 branch from this blink timer. \/
    // ORIGINAL (verbatim):
    // } else if (currentPage == 3) {
    //     renderPage_NetAll()
    // }
    // The mod_BlinkOn toggle above is KEPT -- the selected-row blink still works, because
    // the 500ms timer redraws page 3 twice a second and picks up the new blink state
    // within half a second. This was a third redundant renderer for the same page, each
    // one costing 200ms+ (see the radio-handler note above).
    // jwc-26-0727-1840: REMOVED /\
})
// jwc-26-0827-1720: REPLACED - moved OUT of a forever() loop and corrected to the real tag. \/
// TWO PROBLEMS. (1) These are CONSTANTS, and they were being reassigned ~50 times a second inside
// a forever loop for no reason. (2) The value had drifted badly: it read "v0.7.x" while the repo's
// newest tag was v0.8.2 -- two releases stale, and close enough to the BOT's displayed "v0.8.x" to
// actively mislead about which device you were looking at.
// Now assigned once as ordinary top-level start-up code, and set to the exact tag this build is
// released under rather than a hand-waved "x" suffix.
// MAINTENANCE, stated honestly: MakeCode is a web IDE with no build-time injection, so this string
// CANNOT be derived from git automatically -- it has to be typed. It drifted once already, which
// is the argument for the small `git describe` sync script discussed separately. Until that
// exists, this line must be updated in the SAME commit that moves the tag.
// ORIGINAL: forever(function () { _system_Github_VER_STRING = "v0.7.x"; _comment_String = ... })
// jwc-26-1116-0530: REPLACED - the live line below is auto-rewritten by the git pre-commit hook (git describe, minus the -g<hash>); it ignores // comment lines, so this archived value is safe. Previous value the hook overwrote:
// ORIGINAL: _system_Github_VER_STRING = "v0.9.9-11"
_system_Github_VER_STRING = "v1.0.3"
// jwc-26-0828-0900: NEW - version on the console, placed AFTER the assignment above so it is not
// the empty declaration value. Confirms which build is actually flashed. \/
console.log("=== CONTROLLER VERSION " + _system_Github_VER_STRING + " ===")
// jwc-26-0828-0900: NEW /\
_comment_String = "©️2026 Encourage and Empower. All rights reserved. "
// jwc-26-0827-1720: REPLACED /\
// jwc-26-0523-1900: REPLACED /\
// jwc-26-0523-1900: REPLACED page index 2 -> 3 (Network/BotList shifted from idx 2 to idx 3 by Control_2 insertion) \/
// ORIGINAL (verbatim):
// // Refresh display every 500ms if on Bot List (Screen 2)
// game.onUpdateInterval(500, function () {
// if (currentPage == 2) {
// renderPage_NetAll()
// }
// })
// jwc-26-0806-2040: REPLACED - CALIBRATE split from 1 page into 3 (2/3/4); trailing pages
// renumbered +2 (Network 3->5, NETWORK_2 4->6, DEBUG_2 5->7). ORIGINAL:
// if (currentPage == 3) { renderPage_NetAll() } else if (currentPage == 4) { renderPage4_Network2() } else if (currentPage == 5) { renderPage_NetMy() } \/
// Refresh display every 500ms if on Network/BotList (page 5)
// jwc-26-0825-1930: REPLACED - dispatch by KIND instead of literal currentPage number. ORIGINAL:
// if (currentPage == 5) {...} else if (currentPage == 6) {...} else if (currentPage == 7) {...}  \/
// jwc-26-0826-2010: REPLACED interval 500 -> 1500. \/
// WHY: measured on real hardware 26-0826, straight off NET_MY_1's own "Draw" row, which times
// renders with control.millis() brackets in health_RenderEnter_Fn/health_RenderExit_Fn --
// independent of the tick-gap counter, so this is a direct reading, not an inference:
//     Draw  2 pk  4ms  341/373      <- last render 341ms, worst 373ms, running 2/sec
// A single render of this page costs ~341-373ms, NOT the ~200ms this file's older comments
// assume. At the old 500ms interval that is ~68% of the CPU spent redrawing ONE read-only
// diagnostic page, forever; the observed peak of 4 renders/sec works out to ~136%, i.e. more
// work than there is time to do it. When the fiber falls behind, queued ticks bunch and run
// back-to-back -- which is exactly what the same screen's CPU row showed: a 1068ms worst gap,
// and 1068 / ~356 ~= 3 renders consecutively. That backlog is the documented "event queue grows
// without bound" failure this file already fixed once for per-packet renders (jwc-26-0727-1840);
// this is the same pathology arriving via the timer instead of via radio traffic, and it lands
// hardest on NET_MY_1/NET_MY_2 -- the two pages the 26-0826 freezes occurred on -- because a page
// transition adds its own ~350ms render plus switchToPage's pause(100) on top of an already
// saturated fiber.
// 1500ms takes the duty cycle from ~68% to ~23% (500->34% at 1000ms, ~23% at 1500ms), which is
// still comfortably live for reading stats that update on a 3s bot heartbeat anyway.
// Ruled OUT before landing here, so this is not another guess: flash-write cost (NET_MY_1's Menu
// reset was measuring its own cleanup -- see jwc-26-0826-1950 -- and moving those writes out of
// the measured window left the peak unchanged at ~1100ms), and the GET_ALL burst path (fixed at
// jwc-26-0826-1730/1850; the stall reproduces with no page switch at all).
// NOTE: the local `ctrl500Kind_Str` name below is left as-is deliberately -- renaming it would be
// pure churn across this block for no behavioural gain. Read it as "this timer's kind", not "the
// 500ms timer's kind".
// ORIGINAL: game.onUpdateInterval(500, function () {
// jwc-26-0830-0740: literal 1500 -> DATA_REFRESH_MS_INT (declared near runLoop_FPS_EXPECTED_INT).
game.onUpdateInterval(DATA_REFRESH_MS_INT, function () {
    // jwc-26-0826-2010: REPLACED /\
    // jwc-26-0828-0110: NEW - skip this refresh if a render is already in flight. \/
    // Crash 26-0828 #1 read "DIED on NET_MY / resident" + "In render YES NET_MY": the entry render
    // COMPLETED (the residency marker proves it) and a later refresh render hung. With the pad
    // buffers now private (jwc-26-0828-0010), the remaining damage from two overlapping renders is
    // that each STARTS with sprites.destroyAllSpritesOfKind(SpriteKind.Text) -- so the second one
    // destroys the sprite handles the first is still positioning, and the first then calls
    // setMaxFontHeight/setPosition on destroyed objects.
    //
    // render_Busy_Bool has existed since jwc-26-0727-1840 but was MEASURE-ONLY: health_RenderEnter_Fn
    // counted overlaps into render_Overlap_Int and nothing ever acted on it. This is the first time
    // it prevents anything.
    //
    // Safe to skip rather than queue: this timer only does periodic refresh, so a dropped tick
    // self-heals 1.5s later. Verified all 11 render functions have ZERO returns between
    // health_RenderEnter_Fn and health_RenderExit_Fn, so the flag cannot be stranded true by an
    // early return -- only by a render that genuinely never finishes, in which case the screen is
    // already gone and skipping changes nothing.
    //
    // LIKELY TRIGGER for a refresh landing on top of another render: the in-render trap
    // (crash_InRenderTrap_Kind_Str) adds 2 flash writes per NET_MY render, ~80/min at this cadence.
    // Appends are ~8ms but compaction measured ~470ms, so a render can reach ~1340ms against a
    // 1500ms tick. Health_1's "Redraw cost" row shows the real figure -- if it is near or above
    // 1500 the trap is inflating renders into self-overlap and must be turned off.
    if (render_Busy_Bool) {
        render_Skipped_Int += 1
        return
    }
    // jwc-26-0828-0110: NEW /\
    let ctrl500Kind_Str = ctrl_CurrentKind_Fn()
    if (ctrl500Kind_Str == "netAll") {
        renderPage_NetAll()
    // jwc-26-0827-0650: REPLACED - one netMy1 branch becomes three Health_* branches. Each is
    // CHEAPER than the page it replaces (6 rows instead of 9, so fewer sprites per redraw), and
    // only one of them is ever the current page, so total refresh load goes DOWN. ORIGINAL:
    // } else if (ctrl500Kind_Str == "netMy1") { renderPage4_Network2() }  \/
    } else if (ctrl500Kind_Str == "health1") {
        renderPage_Health1_Timing()
    } else if (ctrl500Kind_Str == "health2") {
        renderPage_Health2_Net()
    } else if (ctrl500Kind_Str == "health3") {
        renderPage_Health3_Memory()
    // jwc-26-0827-0650: REPLACED /\
    // jwc-26-0827-0650: ARCHIVED - the retired NET_MY_1 branch. Its "this timer is the ONLY
    // renderer for this page" property is the important part and is INHERITED by all three
    // Health_* branches above: none of them is ever called from radio.onReceivedString, so their
    // render load is fixed by this timer alone and never scales with radio traffic. That property
    // is why the 26-0826 fix (500ms -> 1500ms) worked at all. ORIGINAL:
    // } else if (ctrl500Kind_Str == "netMy1") {
    //     // jwc-26-0727-1840: NEW - NETWORK_2 refresh. This timer is the ONLY renderer for
    //     // this page: it is never called from radio.onReceivedString, so the health page's own
    //     // render load stays flat no matter how heavy the radio traffic gets.
    //     // jwc-26-0826-2010: the "flat at 2/sec" figure this comment used to quote was tied to
    //     // the old 500ms interval; it is now ~0.67/sec. The POINT of the original note is
    //     // unchanged and still correct -- the rate is fixed by this timer alone and never
    //     // scales with radio load.
    //     renderPage4_Network2()
    // jwc-26-0827-0650: ARCHIVED /\
    } else if (ctrl500Kind_Str == "netMy2") {
        // jwc-26-0828-1130: NEW - honour the pause. \/
        // This timer is the ONLY thing that redraws NET_MY while it is just sitting there, so
        // skipping it here IS the pause: the last drawn frame stays on screen untouched while
        // messages keep accumulating in the log underneath. MENU toggles the flag and repaints once
        // itself, so the label and subtitle still update at the moment of the flip.
        if (netMy_ScrollUp_Int > 0) {   // jwc-26-0829-1320: frozen while scrolled up
            return
        }
        // jwc-26-0828-1130: NEW /\
        // jwc-26-0801-0830: NEW - DEBUG_2 refresh, same reasoning as above: radio.onReceivedString
        // only appends to the log array (cheap), never renders directly, so this timer is the
        // ONLY renderer for this page and its render load stays flat regardless of radio traffic.
        renderPage_NetMy()
    }
    // jwc-26-0825-1930: REPLACED /\
})
// jwc-26-0806-2040: REPLACED /\
// jwc-26-0523-1900: REPLACED /\
// Increment global cycle counter every 100ms
game.onUpdateInterval(100, function () {
    cycle_Current_Int += 1
    // jwc-26-0727-1840: NEW measure-only fiber-stall detector. \/
    // Nominal gap between these ticks is 100ms. A materially larger gap means the game
    // update fiber was blocked, which is the precursor to the Screen-4 white-screen lockup.
    // The first tick is skipped (tick_Last_Ms_Int == 0) so boot isn't logged as a stall.
    // jwc-26-0728-1800: REPLACED - also track the LIVE (most recent) gap, not just the
    // running max. The gap literally cannot come in under ~100ms (this interval fires "no
    // sooner than" 100ms, never early), so tick_Gap_Last_Ms_Int has a natural floor around
    // 100 during healthy operation -- it only rises when the fiber was blocked doing
    // something else (a render, the flight-recorder's pause(100), etc.) and couldn't get
    // back to this tick on schedule. Feeds DEBUG's live "Lag" row. \/
    // ORIGINAL:
    // if (tick_Last_Ms_Int > 0) {
    //     if (control.millis() - tick_Last_Ms_Int > tick_Gap_Max_Ms_Int) {
    //         tick_Gap_Max_Ms_Int = control.millis() - tick_Last_Ms_Int
    //     }
    // }
    // jwc-26-0901-1940: REMOVED the tick_Gap_Max_Ms_Int watermark, per user. It had no readers
    // left -- every Health-screen row that once showed it is already commented out (see the
    // "Tick worst" / "CPU" lines), and the crash snapshot now records tick_Gap_Last_Ms_Int
    // instead. Keeping a since-boot peak was actively harmful: it was the number that made a
    // crash report read "Lag 1538ms" when the scheduler had been fine for the last half hour,
    // and it sent a diagnosis down the wrong path. A watermark is only meaningful alongside a
    // reset you actually perform before each test; the last-gap reading needs no such ritual.
    // ORIGINAL:
    // if (tick_Last_Ms_Int > 0) {
    //     tick_Gap_Last_Ms_Int = control.millis() - tick_Last_Ms_Int
    //     if (tick_Gap_Last_Ms_Int > tick_Gap_Max_Ms_Int) {
    //         tick_Gap_Max_Ms_Int = tick_Gap_Last_Ms_Int
    //     }
    // }
    if (tick_Last_Ms_Int > 0) {
        tick_Gap_Last_Ms_Int = control.millis() - tick_Last_Ms_Int
    }
    // jwc-26-0728-1800: REPLACED /\
    tick_Last_Ms_Int = control.millis()
    // jwc-26-0727-1840: NEW /\
})
// jwc-26-0727-1840: NEW 1Hz health sampling window for NETWORK_2 (page 4). \/
// Deliberately a SEPARATE interval rather than folded into the existing 1000ms blink timer,
// so this batch stays purely additive and the existing timer is untouched.
// Converts the free-running counters into per-second rates, tracks peaks, and refreshes the
// two cheap snapshot metrics (live sprite count, stale bot rows).
game.onUpdateInterval(1000, function () {
    rx_Rate_PerSec_Int = rx_Count_Window_Int
    rx_Count_Window_Int = 0
    if (rx_Rate_PerSec_Int > rx_Rate_Peak_Int) {
        rx_Rate_Peak_Int = rx_Rate_PerSec_Int
    }
    tx_Rate_PerSec_Int = tx_Count_Window_Int
    tx_Count_Window_Int = 0
    if (tx_Rate_PerSec_Int > tx_Rate_Peak_Int) {
        tx_Rate_Peak_Int = tx_Rate_PerSec_Int
    }
    render_Rate_PerSec_Int = render_Count_Window_Int
    render_Count_Window_Int = 0
    if (render_Rate_PerSec_Int > render_Rate_Peak_Int) {
        render_Rate_Peak_Int = render_Rate_PerSec_Int
    }
    // jwc-26-0827-0650: NEW - drain the render-ms window into a LOAD percentage. \/
    // This window holds real elapsed render milliseconds per 1 second of wall clock, so
    // ms/1000*100 == ms/10 == percent of the processor spent redrawing. Integer division only,
    // no floats. Drained here (not read-and-left) so each reading covers exactly one second.
    render_Load_Pct_Int = Math.idiv(render_Ms_Window_Int, 10)
    render_Ms_Window_Int = 0
    // jwc-26-0827-1140: NEW - drain the frame counter into the run-loop fps reading, in the same
    // 1-second window everything else here uses.
    runLoop_Rate_Fps_Int = runLoop_Count_Int
    runLoop_Count_Int = 0
    // jwc-26-0827-1320: NEW - low-water mark; first sample discarded as the boot second.
    if (runLoop_Samples_Seen_Int < 1) {
        runLoop_Samples_Seen_Int += 1
    } else if (runLoop_Fps_Min_Int == 0 || runLoop_Rate_Fps_Int < runLoop_Fps_Min_Int) {
        runLoop_Fps_Min_Int = runLoop_Rate_Fps_Int
    }
    // jwc-26-0827-1650: NEW - refresh the on-screen fps sprite here, immediately after the new
    // per-second figure is computed. Without this the number is only as fresh as the last full
    // page render, which on DRIVE/CONTROL/NET_MY can be indefinitely stale -- see
    // ctrl_RunLoopFps_Update_Fn for the full reasoning. One sprite, not a page.
    ctrl_RunLoopFps_Update_Fn()
    // jwc-26-0827-1650: NEW /\
    // jwc-26-0827-1320: NEW /\
    // jwc-26-0827-1140: NEW /\
    // jwc-26-0827-0650: NEW /\
    // Live text-sprite count. Every render destroys all of them and rebuilds ~12-19, so a
    // steady reading is healthy and a climbing one means sprites are leaking.
    health_SpriteCount_Int = sprites.allOfKind(SpriteKind.Text).length
    // jwc-26-0825-1130: NEW - count bots still heartbeating, for the expected-RX denominator.
    // Same shape as the stale-row loop archived just below (removed 26-0728-1800), restored here
    // because network quality is now exactly what is being investigated. Runs once per second,
    // deliberately here rather than in the render path.
    // NOTE this only COUNTS -- it never removes rows. Rows are keyed by bot-id so a power-cycled
    // bot reuses its own row, and never removing means array indices stay stable, which is what
    // keeps page1_selectedBotIndex pointing at the bot the student actually chose.
    health_LiveBots_Count_Int = 0
    for (let health_LiveBotRow of scoreboard_BotsAll_ArrayListOfText_2D) {
        if (cycle_Current_Int - parseFloat(health_LiveBotRow[2]) <= NET_STALE_AGE_CYCLES_INT) {
            health_LiveBots_Count_Int += 1
        }
    }
    // jwc-26-0825-1130: NEW /\
    // jwc-26-0728-1800: REMOVED - stale-bot-row counting ("Idle" on DEBUG). Removed alongside
    // its globals (health_Stale_Count_Int / NET_STALE_AGE_CYCLES_INT, see the globals block) --
    // a network-quality signal, not tied to the scheduler-stall/freeze investigation this
    // sampler otherwise exists for. \/
    // ORIGINAL:
    // // Bot rows that have gone quiet. cycle_Current_Int ticks every 100ms, so the default
    // // NET_STALE_AGE_CYCLES_INT of 50 is 5 seconds without a packet.
    // health_Stale_Count_Int = 0
    // for (let health_botrow of scoreboard_BotsAll_ArrayListOfText_2D) {
    //     if (cycle_Current_Int - parseFloat(health_botrow[8]) > NET_STALE_AGE_CYCLES_INT) {
    //         health_Stale_Count_Int += 1
    //     }
    // }
    // jwc-26-0728-1800: REMOVED /\
    health_Uptime_Sec_Int += 1
})
// jwc-26-0727-1840: NEW /\
// jwc-26-0728-1000: NEW - independent heartbeat timer. \/
// Deliberately a SEPARATE interval, same reasoning as the 1Hz sampler above: stays purely
// additive, doesn't touch any existing timer's behavior. 3000ms balances diagnostic
// granularity against flash-write cost -- this writes on a timer for as long as a debug
// session runs (unlike every other settings.write* call in this file, which are all
// gated behind user button presses). Deliberate exception: the whole point is a signal
// that keeps advancing on its own, independent of anything the user does.
// jwc-26-0826-2220: RESOLVED - probe answered, permanent value set to 20000 (see the 2220 note
// below the probe's own write-up). The 2210 text is kept because it records the measurement that
// justified the change, not because 60000 is still in effect. \/
// jwc-26-0826-2210 (PROBE, superseded by 2220): REPLACED interval 3000 -> 60000. \/
// WHY: after the 26-0826-2010 change dropped the read-only page refresh to 1500ms, NET_MY_1's
// CPU peak still crept to 874ms while sitting completely idle. Its own Draw row put one render at
// 385-397ms, leaving ~477ms unaccounted for:
//     CPU 105/ 874ms       Draw 0 pk 2ms 385/397        874 - 397 = 477
// The likely source is THIS handler's settings.writeNumber -- a flash write. Note the timer
// arithmetic that makes it bite: 1500 divides exactly into 3000, so every SECOND page refresh
// landed on the same frame as this heartbeat, colliding once every 3 seconds -- which is exactly
// the "creeps higher while idle" behaviour observed. Picking 1500 created that alignment; that was
// my oversight when choosing it.
// This does NOT contradict flash being cleared earlier (jwc-26-0826-1950). At that point renders
// were firing every 500ms and bunching three deep, so ~1100ms of render noise swamped everything
// smaller. Both effects are real; the larger one was masking this one. Only now that renders are
// spaced out does anything else become measurable.
// 60000 is chosen to make the test UNAMBIGUOUS (essentially removing the write from the window),
// not because it is a good permanent value -- it is not. hbUp feeds the crash report's
// "Sys alive +Ns" vs "Sys froze AT the transition itself" line, and at 60s granularity that
// distinction becomes nearly useless. If this probe confirms the cost, replace 60000 with
// something like 15000-30000: still cheap, still useful diagnostics.
// EXPECTED: peak drops to ~400ms (one render) => write costs ~477ms, confirmed.
//           peak stays ~874ms              => not the write; look elsewhere.
// jwc-26-0826-2210 (PROBE) /\
//
// jwc-26-0826-2220: RESULT + PERMANENT VALUE. Probe came back at 420ms on hardware (bootup
// reading 637ms, which is higher only because it accumulates page-switch renders on the way to
// the screen). Predicted ~400ms, measured 420ms:
//     874ms (before) = ~397ms render + ~477ms flash write
//     420ms (after)  = ~397ms render + ~23ms  overhead
// So a settings.writeNumber here can cost ~450-480ms. That is NOT the cost of every write --
// flash appends are normally cheap -- it is the periodic COMPACTION (erase + rewrite of the
// store) that costs that much. At a 3000ms interval it fired often enough that the peak reliably
// caught one within ~24s of a reset.
// 60000 -> 20000 as the settled value, chosen on three grounds:
//   1. hbUp stays useful. It feeds the crash report's "Sys alive +Ns" vs "Sys froze AT the
//      transition itself" line; 20s granularity still separates those two cases, where 60s
//      effectively does not.
//   2. Flash traffic drops ~7x versus the original 3000ms, which is where the compaction
//      frequency -- and therefore the stall frequency -- actually comes from.
//   3. 20000 is NOT a multiple of the 1500ms page-refresh interval (20000/1500 = 13.33...), so
//      the every-3-seconds collision that 1500-vs-3000 created by construction cannot recur.
//      Keep this property in mind before changing EITHER interval: two expensive periodic jobs
//      on exactly-divisible intervals will always eventually land on the same frame.
// STILL KNOWN, deliberately NOT changed here: the flight recorder does EIGHT settings.writeNumber
// calls on every page switch (see game.onUpdateInterval(50)) -- eight chances to hit a ~470ms
// compaction, on exactly the operation the 26-0826 freezes occurred during. Left alone because
// the freezes stopped once the render load was fixed (jwc-26-0826-2010), and cutting it trades
// away crash diagnostics for a problem that is no longer occurring. FIRST thing to revisit if
// freezes ever return.
// ORIGINAL: game.onUpdateInterval(3000, function () {   [then 60000 for the 2210 probe]
game.onUpdateInterval(20000, function () {
    heartbeat_LastMs_Int = control.millis()
    health_WriteNumber_Fn("hbUp", health_Uptime_Sec_Int)
})
// jwc-26-0826-2220: RESULT + PERMANENT VALUE /\
// jwc-26-0728-1000: NEW /\
