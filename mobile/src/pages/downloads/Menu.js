import React from 'react'
import {
    useWindowDimensions,
    View,
    TouchableOpacity,
    Text
} from 'react-native'
import ImageIcon from 'react-native-scalable-image'
import Layouts from '../../components/Layouts'

import titleIcon from '../../assets/images/icons/header/download.png'
import books from '../../assets/images/icons/main-menu/books.png'
import videos from '../../assets/images/icons/main-menu/videos.png'
import songs from '../../assets/images/icons/main-menu/hymns-songs.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

const MenuItem = ({ onPress, icon, text, number }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    return (
        <TouchableOpacity onPress={onPress}
            style={[s.alignItemsCenter, s.mt4, {width: (vw100 - c.SPACER * (portrait ? 4 : 5 * 2)) / (portrait ? 2 : 3)}]}
        >
            <ImageIcon source={icon} height={portrait ? 140 : 80} />
            <Text style={[s.h3, s.textCenter, s.fontWeightBold, styles.textActive, s.mt2, s.mb0]}>{ text }</Text>
            <Text style={[styles.textActive]}>({ number })</Text>
        </TouchableOpacity>
    )
}

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100
    const openPage = page => navigation.navigate(page)
    
    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"DOWNLOADS"}>
            {
                portrait &&
                <View style={[s.my5]}></View>
            }
            <View style={[s.flexRow, s.flexWrap, s.justifyContentCenter]}>
                <MenuItem onPress={() => openPage('DownloadSongs')} icon={songs} number={175} text={'Songs'} />
                <MenuItem onPress={() => openPage('DownloadVideos')} icon={videos} number={154} text={'Videos'} />
                <MenuItem onPress={() => openPage('DownloadSermonettes')} icon={books} number={265} text={'Sermonettes'} />
            </View>
        </Layouts>
    )
}