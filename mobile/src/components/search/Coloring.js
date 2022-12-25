import React from 'react'
import {
    View,
    TouchableOpacity,
    Image,
    Text,
    useWindowDimensions
} from 'react-native'
import ColorImage from 'react-native-scalable-image'
import Hr from '../Hr'

import openIcon from '../../assets/images/icons/curriculum2.png'
import favoritIcon from '../../assets/images/icons/favorite.png'
import trashIcon from '../../assets/images/icons/trash.png'
import colorImg from '../../assets/media/color.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route }) => {
    const favorite = route && route.indexOf('Favorite') === 0

    return (
        <View>
            <Hr />
            <View style={[s.row, s.pl2]}>
                <View style={[s.col2, s.justifyContentCenter, s.alignItemsCenter]}>
                    <ColorImage source={colorImg} width={useWindowDimensions().width / 10 * 2}
                        style={[styles.colorBorder]}
                    />
                </View>
                <View style={[s.col7]}>
                    <View style={[{display: 'flex', flexDirection: 'column'}]}>
                        <Text style={[s.h5, styles.textActive, s.mb0]}>JESUS HEALS SIMON'S MOTHER-IN-LAW</Text>
                        <Text style={[s.small, s.textWhite]}>Grade 1</Text>
                        <Text style={[s.textWhite, s.mb0, {marginTop: 'auto'}]}>SEPTEMBER</Text>
                        <Text style={[s.textWhite, s.mb0]}>FIRST SUNDAY</Text>
                    </View>
                </View>
                <View style={[s.col3, s.flexRow, s.justifyContentEnd]}>
                    <TouchableOpacity style={s.p1}>
                        <Image source={openIcon} style={styles.icon25} />
                    </TouchableOpacity>
                    {
                        favorite ?
                            <TouchableOpacity style={[s.p1, s.pr0]}>
                                <Image source={trashIcon} style={styles.icon25} />
                            </TouchableOpacity>
                        :
                            <TouchableOpacity style={[s.p1, s.pr0]}>
                                <Image source={favoritIcon} style={styles.icon25} />
                            </TouchableOpacity>
                    }
                    <Text style={[s.h6, s.small, s.textWhite, s.mtAuto, s.mb0]}>Page#: <Text>100</Text></Text>
                </View>
            </View>
        </View>
    )
}