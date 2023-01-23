import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
    TouchableOpacity,
    Text
} from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import curriculumDB from '../../models/curriculum'
import videoDB from '../../models/video'
import songDB from '../../models/song'
import coloringDB from '../../models/coloring'
import sermonetteDB from '../../models/sermonette'
import ImageIcon from 'react-native-scalable-image'
import Layouts from '../../components/Layouts'

import titleIcon from '../../assets/images/icons/header/favorite.png'
import booksIcon from '../../assets/images/icons/main-menu/books.png'
import videosIcon from '../../assets/images/icons/main-menu/videos.png'
import songsIcon from '../../assets/images/icons/main-menu/hymns-songs.png'
import coloringIcon from '../../assets/images/icons/main-menu/coloring.png'
import sermonettesIcon from '../../assets/images/icons/main-menu/sermonettes.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

const MenuItem = ({ onPress, icon, text, number }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    return (
        <TouchableOpacity onPress={onPress}
            style={[
                s.alignItemsCenter, portrait ? s.mt4 : s.mt5,
                {width: (vw100 - c.SPACER * (portrait ? 4 : 5 * 3)) / (portrait ? 2 : 5)}
            ]}
        >
            <ImageIcon source={icon} height={portrait ? 80 : 70} />
            <Text style={[s.h5, s.textCenter, s.fontWeightBold, styles.textActive, s.mt2, s.mb0]}>
                { text }
            </Text>
            <Text style={[styles.textActive]}>({ number })</Text>
        </TouchableOpacity>
    )
}

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100
    const where = 'favorite'
    const [books, setBooksVal] = useState(0)
    const [videos, setVideosVal] = useState(0)
    const [songs, setSongsVal] = useState(0)
    const [coloring, setColoringVal] = useState(0)
    const [sermonettes, setSermonettesVal] = useState(0)

    useFocusEffect(
        React.useCallback(() => {
            curriculumDB.search(null, where).then(books => setBooksVal(books.length))
            videoDB.search(null, where).then(videos => setVideosVal(videos.length))
            songDB.search(null, where).then(songs => setSongsVal(songs.length))
            coloringDB.search(null, where).then(coloring => setColoringVal(coloring.length))
            sermonetteDB.search(null, where).then(sermonettes => setSermonettesVal(sermonettes.length))
        }, [])
    )

    const openPage = page => navigation.navigate(page)

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"FAVORITES"}>
            {
                portrait &&
                <View style={[s.my5]}></View>
            }
            <View style={[s.flexRow, s.flexWrap, s.justifyContentCenter]}>
                <MenuItem onPress={() => openPage('FavoriteBooks')} icon={booksIcon} number={books} text={'Books'} />
                <MenuItem onPress={() => openPage('FavoriteVideos')} icon={videosIcon} number={videos} text={'Videos'} />
                <MenuItem onPress={() => openPage('FavoriteSongs')} icon={songsIcon} number={songs} text={'Songs'} />
                <MenuItem onPress={() => openPage('FavoriteColoring')} icon={coloringIcon} number={coloring} text={'Coloring'} />
                <MenuItem onPress={() => openPage('FavoriteSermonettes')} icon={sermonettesIcon} number={sermonettes} text={'Sermonettes'} />
            </View>
        </Layouts>
    )
}