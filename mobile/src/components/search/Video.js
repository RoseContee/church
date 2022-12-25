import React from 'react'
import {
    View,
    TouchableOpacity,
    Image,
    Text
} from 'react-native'
import ImageIcon from 'react-native-scalable-image'
import Hr from '../Hr'

import downloadIcon from '../../assets/images/icons/download2.png'
import favoritIcon from '../../assets/images/icons/favorite.png'
import trashIcon from '../../assets/images/icons/trash.png'
import videoIcon from '../../assets/images/icons/video.png'
import playIcon from '../../assets/images/icons/play.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route, onPlay }) => {

    const favorite = route && route.indexOf('Favorite') === 0
    const download = route && route.indexOf('Download') === 0

    return (
        <View>
            <Hr />
            <View style={s.row}>
                <View style={[s.col8]}>
                    <Text style={[s.h6, styles.textActive, s.mb0]}>JESUS HEALS SIMON'S MOTHER-IN-LAW</Text>
                    <Text style={[s.h6, s.small, s.textWhite]}>Grade 1</Text>
                    <Text style={[s.h4, s.textWhite]}>Kings of Kings</Text>
                    <Text style={[s.h6, s.textWhite, s.mt2, s.mb0]}>SEPTEMBER</Text>
                    <Text style={[s.h6, s.textWhite, s.mb0]}>FIRST SUNDAY</Text>
                </View>
                <View style={[s.col2]}>
                    <View style={[s.flexRow, s.justifyContentEnd]}>
                        {
                            !download &&
                            <TouchableOpacity style={s.p1}>
                                <Image source={downloadIcon} style={styles.icon25} />
                            </TouchableOpacity>
                        }
                        {
                            (favorite || download) &&
                            <TouchableOpacity style={[s.p1, s.pr0]}>
                                <Image source={trashIcon} style={styles.icon25} />
                            </TouchableOpacity>
                            ||
                            <TouchableOpacity style={[s.p1, s.pr0]}>
                                <Image source={favoritIcon} style={styles.icon25} />
                            </TouchableOpacity>
                        }
                    </View>
                    <View style={[s.flexRow, s.justifyContentEnd, s.mtAuto]}>
                        {
                            download &&
                            <ImageIcon source={playIcon} width={50} onPress={() => onPlay()} />
                            ||
                            <ImageIcon source={videoIcon} width={50} onPress={() => {}} />
                        }
                    </View>
                </View>
            </View>
        </View>
    )
}