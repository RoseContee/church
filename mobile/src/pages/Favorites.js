import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
} from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import Layouts from '../components/Layouts'
import MenuItem from '../components/menu/MainMenu'
import curriculumDB from '../models/curriculum'
import videoDB from '../models/video'
import songDB from '../models/song'
import coloringDB from '../models/coloring'
import sermonetteDB from '../models/sermonette'

import titleIcon from '../assets/images/icons/header/favorite.png'
import booksIcon from '../assets/images/icons/main-menu/books.png'
import videosIcon from '../assets/images/icons/main-menu/videos.png'
import songsIcon from '../assets/images/icons/main-menu/hymns-songs.png'
import coloringIcon from '../assets/images/icons/main-menu/coloring.png'
import sermonettesIcon from '../assets/images/icons/main-menu/sermonettes.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        where = 'favorite'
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
            <View style={[s.flexRow, s.flexWrap, s.justifyContentCenter, portrait && s.mt3]}>
                <MenuItem route={route.name} icon={booksIcon} text={'Books'} number={books}
                    onPress={() => openPage('FavoriteBooks')}
                />
                <MenuItem route={route.name} icon={videosIcon} text={'Videos'} number={videos}
                    onPress={() => openPage('FavoriteVideos')}
                />
                <MenuItem route={route.name} icon={songsIcon} text={'Songs'} number={songs}
                    onPress={() => openPage('FavoriteSongs')}
                />
                <MenuItem route={route.name} icon={coloringIcon} text={'Coloring'} number={coloring}
                    onPress={() => openPage('FavoriteColoring')}
                />
                <MenuItem route={route.name} icon={sermonettesIcon} text={'Sermonettes'} number={sermonettes}
                    onPress={() => openPage('FavoriteSermonettes')}
                />
            </View>
        </Layouts>
    )
}