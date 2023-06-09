import { Dimensions, Platform, StatusBar } from 'react-native'
import { getStatusBarHeight } from 'react-native-status-bar-height'

const { width: w, height: h } = Dimensions.get('window'),
    vw = Math.min(w, h)

const IOSStatusBarHeight = (W_WIDTH, W_HEIGHT) => {
    const STATUSBAR_DEFAULT_HEIGHT = 20
    const STATUSBAR_X_HEIGHT = 44
    const STATUSBAR_IP12_HEIGHT = 47
    const STATUSBAR_IP12_HEIGHT_2 = 44
    const STATUSBAR_IP12MAX_HEIGHT = 47
    const STATUSBAR_IP14PRO_HEIGHT = 49
    
    const X_WIDTH = 375
    const X_HEIGHT = 812
    
    const XSMAX_WIDTH = 414
    const XSMAX_HEIGHT = 896
    
    const IP12_WIDTH = 390
    const IP12_HEIGHT = 844

    const IP12_WIDTH_2 = 320
    const IP12_HEIGHT_2 = 693
    
    const IP12MAX_WIDTH = 428
    const IP12MAX_HEIGHT = 926
    
    const IP14PRO_WIDTH = 393
    const IP14PRO_HEIGHT = 852
    
    const IP14PROMAX_WIDTH = 430
    const IP14PROMAX_HEIGHT = 932

    let statusBarHeight = STATUSBAR_DEFAULT_HEIGHT

    if (Platform.OS === 'ios' && !Platform.isPad && !Platform.isTVOS) {
        if (W_WIDTH === X_WIDTH && W_HEIGHT === X_HEIGHT) {
            statusBarHeight = STATUSBAR_X_HEIGHT
        } else if (W_WIDTH === XSMAX_WIDTH && W_HEIGHT === XSMAX_HEIGHT) {
            statusBarHeight = STATUSBAR_X_HEIGHT
        } else if (W_WIDTH === IP12_WIDTH && W_HEIGHT === IP12_HEIGHT) {
            statusBarHeight = STATUSBAR_IP12_HEIGHT
        } else if (W_WIDTH === IP12_WIDTH_2 && W_HEIGHT === IP12_HEIGHT_2) {
            statusBarHeight = STATUSBAR_IP12_HEIGHT_2
        } else if (W_WIDTH === IP12MAX_WIDTH && W_HEIGHT === IP12MAX_HEIGHT) {
            statusBarHeight = STATUSBAR_IP12MAX_HEIGHT
        } else if (W_WIDTH === IP14PROMAX_WIDTH && W_HEIGHT === IP14PROMAX_HEIGHT) {
            statusBarHeight = STATUSBAR_IP14PRO_HEIGHT
        } else if (W_WIDTH === IP14PRO_WIDTH && W_HEIGHT === IP14PRO_HEIGHT) {
            statusBarHeight = STATUSBAR_IP14PRO_HEIGHT
        }
    }
    return statusBarHeight
}

export const StatusBarHeight = () => {
        const width = w < h ? w : h, height = w < h ? h : w
        console.log('height = ' , getStatusBarHeight())
        return Platform.select({
            ios: IOSStatusBarHeight(width, height),
            android: StatusBar.currentHeight,
            default: 0
        })
    },
    AndroidStatusBarLandscapeHeight = 28,
    isSM = vw < 249, isMD = vw < 367,
    SidebarWidth = isSM ? 180
                : isMD ? 250
                : 270,
    BottombarPortraitHeight = isSM ? 50
                            : isMD ? 65
                            : 80,
    BottombarLandscapeHeight = isSM ? 40
                            : isMD ? 50
                            : 60,
    APP_VERSION = 'CPSSC V1.0',
    APP_DEVELOPER = 'ECCENTRIC BUSINESS INTELLIGENCE',
    FS_STEP = 5