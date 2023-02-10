import React from 'react'
import { View, Text } from 'react-native'
import ScalableImage from 'react-native-scalable-image'
import Hr from '../Hr'

import triangleExclamation from '../../assets/images/icons/triangle-exclamation.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default () => {
    return (
        <View>
            <Hr />
            <View style={[s.flexRow, s.justifyContentCenter, s.mt5]}>
                <ScalableImage source={triangleExclamation} width={130} />
            </View>
            <Text style={[styles.textActive, styles.oppss]}>
                Oppsss!
            </Text>
            <Text style={[s.h5, styles.fontGilroyExtraBold, s.textCenter, styles.textActive]}>
                TRY ANOTHER KEYWORD
            </Text>
        </View>
    )
}