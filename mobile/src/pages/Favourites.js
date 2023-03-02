import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
} from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import Layouts from '../components/Layouts'
import MenuItem from '../components/menu/MainMenu'
import bookDB from '../models/book'
import curriculumDB from '../models/curriculum'
import videoDB from '../models/video'
import songDB from '../models/song'
import colouringDB from '../models/colouring'
import sermonetteDB from '../models/sermonette'
import { isSM, isMD } from '../libs/constants'

import titleIcon from '../assets/images/icons/header/favourite.png'
import booksIcon from '../assets/images/icons/main-menu/books.png'
import videosIcon from '../assets/images/icons/main-menu/videos.png'
import songsIcon from '../assets/images/icons/main-menu/hymns-songs.png'
import colouringIcon from '../assets/images/icons/main-menu/colouring.png'
import sermonettesIcon from '../assets/images/icons/main-menu/sermonettes.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        where = 'favourite'
    const [books, setBooksVal] = useState(0)
    const [videos, setVideosVal] = useState(0)
    const [songs, setSongsVal] = useState(0)
    const [colouring, setColouringVal] = useState(0)
    const [sermonettes, setSermonettesVal] = useState(0)

    useFocusEffect(
        React.useCallback(() => {
            bookDB.search().then(n => {
                setBooksVal(n.length)
                curriculumDB.search(null, where).then(m => {
                    setBooksVal(n.length + m.length)
                })
            })
            videoDB.search(null, where).then(videos => setVideosVal(videos.length))
            songDB.search(null, where).then(songs => setSongsVal(songs.length))
            colouringDB.search(null, where).then(colouring => setColouringVal(colouring.length))
            sermonetteDB.search(null, where).then(sermonettes => setSermonettesVal(sermonettes.length))
        }, [])
    )

    const openPage = page => navigation.navigate(page)

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={'FAVOURITES'}>
            <View style={[
                s.flexRow, s.flexWrap, s.justifyContentCenter,
                portrait && !isSM && !isMD && s.mt3
            ]}>
                <MenuItem route={route.name} icon={booksIcon} text={'Books'} number={books}
                    onPress={() => openPage('FavouriteBooks')}
                />
                <MenuItem route={route.name} icon={videosIcon} text={'Videos'} number={videos}
                    onPress={() => openPage('FavouriteVideos')}
                />
                <MenuItem route={route.name} icon={songsIcon} text={'Songs'} number={songs}
                    onPress={() => openPage('FavouriteSongs')}
                />
                <MenuItem route={route.name} icon={colouringIcon} text={'Colouring'} number={colouring}
                    onPress={() => openPage('FavouriteColouring')}
                />
                <MenuItem route={route.name} icon={sermonettesIcon} text={'Sermonettes'} number={sermonettes}
                    onPress={() => openPage('FavouriteSermonettes')}
                />
            </View>
        </Layouts>
    )
}