import React from 'react'
import {
    View,
    TouchableOpacity,
    Text
} from 'react-native'
import ImageIcon from 'react-native-scalable-image'
import Layouts from '../../components/Layouts'

import titleIcon from '../../assets/images/icons/header/favorite.png'
import books from '../../assets/images/icons/main-menu/books.png'
import videos from '../../assets/images/icons/main-menu/videos.png'
import songs from '../../assets/images/icons/main-menu/hymns-songs.png'
import coloring from '../../assets/images/icons/main-menu/coloring.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

const MenuItem = ({ onPress, icon, text, number }) => {
    return (
        <TouchableOpacity style={[s.col, s.alignItemsCenter]} onPress={onPress}>
            <ImageIcon source={icon} height={140} />
            <Text style={[s.h3, s.textCenter, s.fontWeightBold, styles.textActive, s.mt2, s.mb0]}>{ text }</Text>
            <Text style={[styles.textActive]}>({ number })</Text>
        </TouchableOpacity>
    )
}

export default ({ navigation, route }) => {
    const openPage = page => navigation.navigate(page)
    
    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"FAVORITES"}>
            <View style={[s.my5]}></View>
            <View style={[s.row, s.mt4]}>
                <MenuItem onPress={() => openPage('FavoriteBooks')} icon={books} number={265} text={'Books'} />
                <MenuItem onPress={() => openPage('FavoriteVideos')} icon={videos} number={154} text={'Videos'} />
            </View>
            <View style={[s.row, s.mt4]}>
                <MenuItem onPress={() => openPage('FavoriteSongs')} icon={songs} number={175} text={'Songs'} />
                <MenuItem onPress={() => openPage('FavoriteColoring')} icon={coloring} number={64} text={'Coloring'} />
            </View>
        </Layouts>
    )
}