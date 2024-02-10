import React from 'react'
import {
    useWindowDimensions,
    TouchableOpacity,
    Text
} from 'react-native'
import ScalableImage from 'react-native-scalable-image'
import { isSM, isMD } from '../../libs/constants'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ route, icon, text, number, onPress, hidden }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        mainPage = route === 'Home',
        favouritePage = route === 'Favourites',
        downloadPage = route === 'Downloads',
        portraitCols = isSM || isMD ? 2 : 3,
        landscapeCols = isSM || isMD ? 4 : 5,
        cols = portrait ? portraitCols : landscapeCols,
        portraitIconSize = isSM ? 50
                        : isMD ? 65
                        : 80,
        landscapeIconSize = isSM ? 35
                        : isMD ? 55
                        : 70,
        iconSize = portrait ? portraitIconSize : landscapeIconSize,
        paddingSpace = (
                        isSM ? (portrait ? c.SPACERS[2] : c.SPACERS[3])
                        : isMD ? (portrait ? c.SPACERS[3] : c.SPACERS[4])
                        : (portrait ? c.SPACERS[4] : c.SPACERS[5])
                    ) * 2 + (isSM || isMD ? c.SPACERS[3] * 2 : 0)

    return (
        <TouchableOpacity onPress={onPress}
            style={[
                s.alignItemsCenter,
                (isSM || isMD ? s.mt2 : s.mt3),
                {width: (vw100 - paddingSpace) / cols},
                hidden && s.dNone
            ]}
        >
            <ScalableImage source={icon} height={iconSize} />
            <Text style={[
                styles.fontGilroyExtraBold, styles.textActive, s.textCenter,
                {fontSize: (isSM ? 10 : isMD ? 13 : 15)},
                s.mt2, s.mb0
            ]}>
                { text }
            </Text>
            {
                (favouritePage || downloadPage) &&
                <Text style={[
                    styles.fontGilroyMedium, styles.textActive,
                    {fontSize: (isSM || isMD ? 10 : 12)}
                ]}>
                    ({ number })
                </Text>
            }
        </TouchableOpacity>
    )
}