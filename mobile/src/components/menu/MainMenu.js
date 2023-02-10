import React from 'react'
import {
    useWindowDimensions,
    TouchableOpacity,
    Text
} from 'react-native'
import ScalableImage from 'react-native-scalable-image'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ route, icon, text, number, onPress }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        mainPage = route === 'Home', favoritePage = route === 'Favorites',
        downloadPage = route === 'Downloads',
        portraitCols = mainPage ? 3 : favoritePage ? 2 : 2,
        landscapeCols = mainPage ? 5 : favoritePage ? 5 : 3,
        cols = portrait ? portraitCols : landscapeCols,
        portraitIconSize = mainPage ? 80 : favoritePage ? 80 : 140,
        landscapeIconSize = mainPage ? 70 : favoritePage ? 70 : 80,
        iconSize = portrait ? portraitIconSize : landscapeIconSize

    return (
        <TouchableOpacity onPress={onPress}
            style={[
                s.alignItemsCenter, s.mt3,
                {width: (vw100 - c.SPACER * (portrait ? 4 : 5 * 3)) / cols}
            ]}
        >
            <ScalableImage source={icon} height={iconSize} />
            <Text style={[
                mainPage ? [styles.fontGilroyBold, styles.fs14] : [favoritePage ? s.h5 : (portrait ? s.h3 : s.h5), styles.fontGilroyExtraBold, s.mb0],
                styles.textActive, s.textCenter, s.mt2
            ]}>
                { text }
            </Text>
            {
                (favoritePage || downloadPage) &&
                <Text style={[styles.fontGilroyMedium, styles.textActive]}>({ number })</Text>
            }
        </TouchableOpacity>
    )
}