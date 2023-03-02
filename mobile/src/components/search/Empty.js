import React from 'react'
import { View, Text } from 'react-native'
import ScalableImage from 'react-native-scalable-image'
import Hr from '../Hr'
import { isSM, isMD } from '../../libs/constants'

import triangleExclamation from '../../assets/images/icons/triangle-exclamation.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default () => {
    return (
        <View>
            <Hr style={[isSM && s.my2]} />
            <View style={[
                s.flexRow, s.justifyContentCenter,
                (
                    isSM ? s.mt2
                    : isMD ? s.mt3
                    : s.mt5
                )
            ]}>
                <ScalableImage source={triangleExclamation}
                    width={
                        isSM ? 90
                        : isMD ? 110
                        : 130
                    }
                />
            </View>
            <Text style={[
                styles.textActive, styles.oppss,
                (
                    isSM ? styles.fs50
                    : isMD ? styles.fs60
                    : styles.fs70
                )
            ]}>
                Oppsss!
            </Text>
            <Text style={[
                styles.fontGilroyExtraBold, s.textCenter, styles.textActive,
                {marginTop: c.SPACER * (isSM || isMD ? -.7 : 0)},
                (
                    isSM ? styles.fs12
                    : isMD ? styles.fs15
                    : styles.fs18
                )
            ]}>
                TRY ANOTHER KEYWORD
            </Text>
        </View>
    )
}