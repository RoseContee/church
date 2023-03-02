import React, { useState } from 'react'
import {
    useWindowDimensions,
    ScrollView,
    View,
    TouchableOpacity,
    Text
} from 'react-native'
import DropShadow from 'react-native-drop-shadow'
import ScalableImage from 'react-native-scalable-image'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faChevronRight } from '@fortawesome/free-solid-svg-icons/faChevronRight'
import { faTimes } from '@fortawesome/free-solid-svg-icons/faTimes'
import { SidebarWidth, isSM, isMD } from '../../libs/constants'

import logo from '../../assets/images/icons/sidebar/logo.png'
import homeIcon from '../../assets/images/icons/sidebar/home.png'
import aboutIcon from '../../assets/images/icons/sidebar/about.png'
import downloadIcon from '../../assets/images/icons/sidebar/download.png'
import favouriteIcon from '../../assets/images/icons/sidebar/favourite.png'
import termsIcon from '../../assets/images/icons/sidebar/about.png'
import privacyIcon from '../../assets/images/icons/sidebar/about.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

const MenuItem = ({ onPress, icon, text, portrait }) => {
    return (
        <TouchableOpacity onPress={onPress}
            style={[
                s.flexRow, s.justifyContentBetween, s.alignItemsCenter, s.pt2,
                portrait ? (
                    isSM ? s.mt2
                    : isMD ? s.mt3
                    : s.mt4
                ) : (
                    isSM ? s.mt0
                    : isMD ? s.mt1
                    : s.mt2
                )
            ]}
        >
            <View style={[s.flexRow, s.alignItemsCenter]}>
                <ScalableImage source={icon}
                    width={isSM ? 15 : 25}
                />
                <Text style={[
                    styles.fontGilroyExtraBold, styles.textActive, s.mb0,
                    (
                        isSM ? styles.fs14
                        : isMD ? styles.fs20
                        : styles.fs20
                    ),
                    (
                        isSM || isMD ? s.ml2
                        : s.ml3
                    ),
                ]}>
                    { text }
                </Text>
            </View>
            <FontAwesomeIcon icon={faChevronRight} style={styles.textActive} />
        </TouchableOpacity>
    )
}

export default ({ style, version, onCloseMenu, onPressSidebarMenu }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    const [height, setHeightVal] = useState(vh100)

    return (
        <DropShadow style={[styles.sidebar, style]}>
            <View style={[styles.sidebarOverlay, {width: vw100 + SidebarWidth}]} onTouchStart={onCloseMenu} />
            <View style={[styles.sidebarContainer, {width: SidebarWidth}]}>
                <ScrollView style={[s.w100, s.h100]}
                    onLayout={({nativeEvent: {layout: {height}}}) => setHeightVal(height)}
                >
                    <View style={[portrait && {height: height}]}>
                        <View style={[
                            s.flexRow, s.justifyContentEnd,
                            (
                                isSM || isMD ? s.pr2
                                : s.pr3
                            ),
                            (
                                isSM ? s.pt2
                                : isMD ? s.pt3
                                : s.pt4
                            )
                        ]}>
                            <TouchableOpacity onPress={onCloseMenu}>
                                <FontAwesomeIcon icon={faTimes} style={styles.textActive}
                                    size={
                                        isSM ? 20
                                        : isMD ? 30
                                        : 40
                                    }
                                />
                            </TouchableOpacity>
                        </View>
                        <View style={[
                            s.flexRow, s.justifyContentCenter,
                            portrait && (
                                isSM ? s.mt2
                                : isMD ? s.mt3
                                : s.mt4
                            )
                        ]}>
                            <ScalableImage source={logo}
                                width={
                                    isSM ? 130
                                    : isMD ? 150
                                    : 180
                                }
                            />
                        </View>
                        <View style={[
                            (
                                isSM ? s.mt1
                                : isMD ? s.mt2
                                : s.mt3
                            ),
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
                            <MenuItem icon={downloadIcon} text={'Downloads'} portrait={portrait}
                                onPress={() => onPressSidebarMenu('Downloads')}
                            />
                            <MenuItem icon={favouriteIcon} text={'Favourites'} portrait={portrait}
                                onPress={() => onPressSidebarMenu('Favourites')}
                            />
                            <MenuItem icon={termsIcon} text={'Terms Of Use'} portrait={portrait}
                                onPress={() => onPressSidebarMenu('Terms')}
                            />
                            <MenuItem icon={privacyIcon} text={'Privacy Policy'} portrait={portrait}
                                onPress={() => onPressSidebarMenu('Privacy')}
                            />
                        </View>
                        <View style={[
                            portrait ? [s.mtAuto, s.mb4]
                            : [s.mt3, s.mb3]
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
        </DropShadow>
    )
}