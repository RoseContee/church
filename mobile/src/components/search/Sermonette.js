import React from 'react'
import {
    View,
    TouchableOpacity,
    Image,
    Text
} from 'react-native'
import ImageIcon from 'react-native-scalable-image'
import Hr from '../Hr'

import trashIcon from '../../assets/images/icons/trash.png'
import downloadIcon from '../../assets/images/icons/download2.png'
import favoritIcon from '../../assets/images/icons/favorite.png'
import videoIcon from '../../assets/images/icons/video.png'
import playIcon from '../../assets/images/icons/play.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route }) => {

    const download = route && route.indexOf('Download') === 0

    return (
        <View>
            <Hr />
            <View style={s.row}>
                <View style={[s.col8]}>
                    <Text style={[s.h6, styles.textActive, s.mb0]}>JESUS HEALS SIMON'S MOTHER-IN-LAW</Text>
                    <Text style={[s.h4, s.textWhite, s.mt3]}>Kings of Kings</Text>
                    <Text style={[s.h6, s.textWhite, s.mt3, s.mb0]}>SEPTEMBER 2022</Text>
                </View>
                <View style={[s.col2]}>
                    {
                        download &&
                        <View style={[s.flexRow, s.justifyContentEnd]}>
                            <TouchableOpacity style={[s.p1, s.pr0]}>
                                <Image source={trashIcon} style={styles.icon25} />
                            </TouchableOpacity>
                        </View>
                        ||
                        <View style={[s.flexRow, s.justifyContentEnd]}>
                            <TouchableOpacity style={s.p1}>
                                <Image source={downloadIcon} style={styles.icon25} />
                            </TouchableOpacity>
                            <TouchableOpacity style={[s.p1, s.pr0]}>
                                <Image source={favoritIcon} style={styles.icon25} />
                            </TouchableOpacity>
                        </View>
                    }
                    <View style={[s.flexRow, s.justifyContentEnd, s.mtAuto]}>
                        {
                            download &&
                            <ImageIcon source={playIcon} width={50} onPress={() => {}} />
                            ||
                            <ImageIcon source={videoIcon} width={50} onPress={() => {}} />
                        }
                    </View>
                </View>
            </View>
        </View>
    )
}