import React from 'react'
import {
    useWindowDimensions,
    View,
    TouchableOpacity,
    Text,
    Platform
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import ScalableImage from 'react-native-scalable-image'
import {
    BottombarPortraitHeight, BottombarLandscapeHeight, isSM, isMD
} from '../../libs/constants'

import homeIcon from '../../assets/images/icons/bottom/home.png'
import curriculumIcon from '../../assets/images/icons/bottom/curriculum.png'
import downloadIcon from '../../assets/images/icons/bottom/download.png'
import favouriteIcon from '../../assets/images/icons/bottom/favourite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

const MenuItem = ({ onPress, icon, text, style }) => {
    return (
        <TouchableOpacity onPress={onPress} style={[s.alignItemsCenter, style]}>
            <ScalableImage source={icon}
                height={isSM ? 15 : isMD ? 20 : 25}
            />
            <Text style={[
                styles.fontGilroySemiBold, styles.textActive,
                {fontSize: (isSM ? 10 : isMD ? 13 : 16)}
            ]}>
                { text }
            </Text>
        </TouchableOpacity>
    )
}

export default ({ style, onPress }) => {
    const isIOS = Platform.OS === 'ios',
        {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        bottombarHeight = (portrait ? BottombarPortraitHeight : BottombarLandscapeHeight),
        insets = useSafeAreaInsets()

    return (
        <View style={[
            styles.bottomBar,
            {
                justifyContent: portrait ? 'space-around' : 'center',
                width: vw100,
                height: bottombarHeight,
            },
            isIOS && !portrait && {marginLeft: -insets.left},
            style
        ]}>
            <MenuItem icon={homeIcon} text={'Home'}
                style={[!portrait && {marginRight: c.SPACER * 5.3}]}
                onPress={() => onPress('Home')}
            />
            <MenuItem icon={curriculumIcon} text={'Curriculum'}
                style={[!portrait && {marginRight: c.SPACER * 5.3}]}
                onPress={() => onPress('Curriculum')}
            />
            <MenuItem icon={downloadIcon} text={'Downloads'}
                style={[!portrait && {marginRight: c.SPACER * 5.3}]}
                onPress={() => onPress('Downloads')}
            />
            <MenuItem icon={favouriteIcon} text={'Favourites'}
                onPress={() => onPress('Favourites')}
            />
        </View>
    )
}