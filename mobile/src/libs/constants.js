import { Dimensions } from 'react-native'

const { width: w, height: h } = Dimensions.get('window'),
    vw = Math.min(w, h)

export const isSM = vw < 249, isMD = vw < 367,
    SidebarWidth = isSM ? 180
                : isMD ? 250
                : 270,
    BottombarPortraitHeight = isSM ? 50
                            : isMD ? 65
                            : 60,
    BottombarLandscapeHeight = isSM ? 40
                            : isMD ? 50
                            : 60,
    APP_VERSION = 'CPSSC V1.0',
    APP_DEVELOPER = 'ECCENTRIC BUSINESS INTELLIGENCE',
    FS_STEP = 5