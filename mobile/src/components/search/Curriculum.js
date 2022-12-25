import React from 'react'
import {
    View,
    TouchableOpacity,
    Image,
    Text
} from 'react-native'
import Hr from '../Hr'

import openIcon from '../../assets/images/icons/curriculum2.png'
import favoritIcon from '../../assets/images/icons/favorite.png'
import trashIcon from '../../assets/images/icons/trash.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route }) => {

    const favorite = route && route.indexOf('Favorite') === 0

    return (
        <View>
            <Hr />
            <View style={[s.flexRow, s.alignItemsCenter, s.justifyContentBetween, s.mb1]}>
                <Text style={[s.h5, styles.textActive, s.mb0]}>Grade 1</Text>
                <View style={[s.flexRow]}>
                    <TouchableOpacity style={s.p1}>
                        <Image source={openIcon} style={styles.icon25} />
                    </TouchableOpacity>
                    {
                        favorite ?
                            <TouchableOpacity style={s.p1}>
                                <Image source={trashIcon} style={styles.icon25} />
                            </TouchableOpacity>
                        :
                            <TouchableOpacity style={[s.p1, s.pr0]}>
                                <Image source={favoritIcon} style={styles.icon25} />
                            </TouchableOpacity>
                    }
                </View>
            </View>
            <Text style={[s.h6, s.textWhite]}>Chapter: <Text>NOVEMBER</Text></Text>
            <View style={[s.flexRow, s.alignItemsCenter, s.justifyContentBetween, s.mb3]}>
                <Text style={[s.h6, s.textWhite]}>Section: <Text>SECOND SUNDAY</Text></Text>
                <Text style={[s.h6, s.textWhite]}>Page#: <Text>100</Text></Text>
            </View>
            <Text style={[styles.textActive]}>
                Our Beloved Jesus is very kind and He loves us. As well, He is the Son of God and He has full power
                and authority to heal the sick people. So, if mom or dad is sick we entreat our Lord Jesus to heal them.
                Remember what <Text style={[s.bgWhite, styles.textPrimary]}>St. Mary</Text> said,
                For with God nothing will be impossible (Luke 1:37).
            </Text>
        </View>
    )
}