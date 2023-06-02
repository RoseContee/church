import React, { useState } from 'react'
import {
    useWindowDimensions,
    ScrollView,
    View,
    TouchableOpacity,
    Text,
    Platform
} from 'react-native'
import DropShadow from 'react-native-drop-shadow'
import { SafeAreaView } from 'react-native-safe-area-context'
import ScalableImage from 'react-native-scalable-image'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
// import { faChevronRight } from '@fortawesome/free-solid-svg-icons/faChevronRight'
import { faTimes } from '@fortawesome/free-solid-svg-icons/faTimes'
import { StatusBarHeight, SidebarWidth, isSM, isMD } from '../../libs/constants'

import logo from '../../assets/images/icons/sidebar/logo.png'
import homeIcon from '../../assets/images/icons/sidebar/home.png'
import aboutIcon from '../../assets/images/icons/sidebar/about.png'
import downloadIcon from '../../assets/images/icons/sidebar/download.png'
import favouriteIcon from '../../assets/images/icons/sidebar/favourite.png'
import settingsIcon from '../../assets/images/icons/sidebar/settings.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

const MenuItem = ({ onPress, icon, text, portrait }) => {
    return (
        <TouchableOpacity onPress={onPress}
            style={[
                s.flexRow, s.justifyContentBetween, s.alignItemsCenter, s.pt2,
                portrait ? (isSM ? s.mt2 : isMD ? s.mt3 : s.mt4)
                    : (isSM ? s.mt0 : isMD ? s.mt1 : s.mt2)
            ]}
        >
            <View style={[s.flexRow, s.alignItemsCenter]}>
                <ScalableImage source={icon}
                    width={isSM ? 15 : 25}
                />
                <Text style={[
                    styles.fontGilroyExtraBold, styles.textActive,
                    {fontSize: (isSM ? 14 : isMD ? 20 : 20)},
                    isSM || isMD ? s.ml2 : s.ml3,
                    s.mb0
                ]}>
                    { text }
                </Text>
            </View>
            {/* <FontAwesomeIcon icon={faChevronRight} style={styles.textActive} /> */}
        </TouchableOpacity>
    )
}

export default ({ style, version, onCloseMenu, onPressSidebarMenu }) => {
    const isIOS = Platform.OS === 'ios',
        {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        statusBarHeight = StatusBarHeight(vw100, vh100)

    const [height, setHeightVal] = useState(vh100)

    return (
        <DropShadow style={[
            styles.sidebar,
            style
        ]}>
            <SafeAreaView>
                <View style={[
                        styles.sidebarOverlay,
                        isIOS && !portrait && {width: vw100, marginLeft: -(statusBarHeight * 2 + 8)}
                    ]}
                    onTouchStart={onCloseMenu}
                />
                <View style={[
                    styles.sidebarContainer,
                    {width: SidebarWidth, right: isIOS && !portrait ? -8 : 0}
                ]}>
                    <ScrollView style={[s.w100, s.h100]}
                        onLayout={({nativeEvent: {layout: {height}}}) => setHeightVal(height)}
                    >
                        <View style={[portrait && {height: height}]}>
                            <View style={[
                                s.flexRow, s.justifyContentEnd,
                                (isSM || isMD ? s.pr2 : s.pr3),
                                (isSM ? s.pt2 : isMD ? s.pt3 : s.pt4)
                            ]}>
                                <TouchableOpacity onPress={onCloseMenu}>
                                    <FontAwesomeIcon icon={faTimes} style={styles.textActive}
                                        size={isSM ? 20 : isMD ? 30 : 40}
                                    />
                                </TouchableOpacity>
                            </View>
                            <View style={[
                                s.flexRow, s.justifyContentCenter,
                                portrait && (isSM ? s.mt2 : isMD ? s.mt3 : s.mt4)
                            ]}>
                                <ScalableImage source={logo}
                                    width={isSM ? 130 : isMD ? 150 : 180}
                                />
                            </View>
                            <View style={[
                                (isSM ? s.mt1 : isMD ? s.mt2 : s.mt3),
                                (isSM ? s.mb2 : s.mb4),
                                (isSM || isMD ? s.pl4 : s.pl5),
                                (isSM || isMD ? s.pr2 : s.pr3),
                            ]}>
                                <MenuItem icon={homeIcon} text={'Home'} portrait={portrait}
                                    onPress={() => onPressSidebarMenu('Home')}
                                />
                                <MenuItem icon={aboutIcon} text={'About'} portrait={portrait}
                                    onPress={() => onPressSidebarMenu('About')}
                                />
                                {/* <MenuItem icon={downloadIcon} text={'Downloads'} portrait={portrait}
                                    onPress={() => onPressSidebarMenu('Downloads')}
                                />
                                <MenuItem icon={favouriteIcon} text={'Favourites'} portrait={portrait}
                                    onPress={() => onPressSidebarMenu('Favourites')}
                                />
                                <MenuItem icon={aboutIcon} text={'Contact Us'} portrait={portrait}
                                    onPress={() => onPressSidebarMenu('Contact')}
                                />
                                <MenuItem icon={aboutIcon} text={'Support'} portrait={portrait}
                                    onPress={() => onPressSidebarMenu('Support')}
                                />
                                <MenuItem icon={aboutIcon} text={'Terms Of Use'} portrait={portrait}
                                    onPress={() => onPressSidebarMenu('Terms')}
                                />
                                <MenuItem icon={aboutIcon} text={'Privacy Policy'} portrait={portrait}
                                    onPress={() => onPressSidebarMenu('Privacy')}
                                />
                                <MenuItem icon={settingsIcon} text={'Settings'} portrait={portrait}
                                    onPress={() => onPressSidebarMenu('Settings')}
                                /> */}
                            </View>
                            <View style={[
                                portrait ? [s.mtAuto, s.mb4] : [s.mt3, s.mb3]
                            ]}>
                                <Text style={[styles.copyright]}>
                                    { version }
                                </Text>
                                <Text style={[styles.copyright]}>
                                    © { new Date().getFullYear() } Coptic SSC. All Rights Reserved.
                                </Text>
                            </View>
                        </View>
                    </ScrollView>
                </View>
            </SafeAreaView>
        </DropShadow>
    )
}