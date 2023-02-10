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
import { SidebarWidth } from '../../libs/constants'

import logo from '../../assets/images/icons/sidebar/logo.png'
import homeIcon from '../../assets/images/icons/sidebar/home.png'
import aboutIcon from '../../assets/images/icons/sidebar/about.png'
import downloadIcon from '../../assets/images/icons/sidebar/download.png'
import favoriteIcon from '../../assets/images/icons/sidebar/favorite.png'
import termsIcon from '../../assets/images/icons/sidebar/about.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

const MenuItem = ({ onPress, icon, text, portrait }) => {
    return (
        <TouchableOpacity onPress={onPress}
            style={[s.flexRow, s.justifyContentBetween, s.alignItemsCenter, s.pt2, portrait ? s.mt4 : s.mt2]}
        >
            <View style={[s.flexRow, s.alignItemsCenter]}>
                <ScalableImage source={icon} width={25} />
                <Text style={[s.h4, styles.fontGilroyExtraBold, styles.textActive, s.ml3, s.mb0]}>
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
                        <View style={[s.flexRow, s.justifyContentEnd, s.pr3, s.pt4]}>
                            <TouchableOpacity onPress={onCloseMenu}>
                                <FontAwesomeIcon icon={faTimes} style={styles.textActive} size={40} />
                            </TouchableOpacity>
                        </View>
                        <View style={[s.flexRow, s.justifyContentCenter, portrait && s.mt4]}>
                            <ScalableImage source={logo} width={180} />
                        </View>
                        <View style={[s.pl5, s.pr3, s.mt3, s.mb4]}>
                            <MenuItem icon={homeIcon} text={'Home'} portrait={portrait}
                                onPress={() => onPressSidebarMenu('Home')}
                            />
                            <MenuItem icon={aboutIcon} text={'About'} portrait={portrait}
                                onPress={() => onPressSidebarMenu('About')}
                            />
                            <MenuItem icon={downloadIcon} text={'Downloads'} portrait={portrait}
                                onPress={() => onPressSidebarMenu('Downloads')}
                            />
                            <MenuItem icon={favoriteIcon} text={'Favorites'} portrait={portrait}
                                onPress={() => onPressSidebarMenu('Favorites')}
                            />
                            <MenuItem icon={termsIcon} text={'Terms Of Use'} portrait={portrait}
                                onPress={() => onPressSidebarMenu('Terms')}
                            />
                        </View>
                        <View style={[portrait ? [s.mtAuto, s.mb4] : [s.mt3, s.mb3]]}>
                            <Text style={[styles.copyright]}>{ version }</Text>
                            <Text style={[styles.copyright]}>© { new Date().getFullYear() } Coptic SSC. All Rights Reserved.</Text>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </DropShadow>
    )
}