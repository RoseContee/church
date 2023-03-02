import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
} from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import Layouts from '../components/Layouts'
import MenuItem from '../components/menu/MainMenu'
import songDB from '../models/song'
import videoDB from '../models/video'
import sermonetteDB from '../models/sermonette'
import download from '../libs/download'
import { isSM, isMD } from '../libs/constants'

import titleIcon from '../assets/images/icons/header/download.png'
import sermonettesIcon from '../assets/images/icons/main-menu/sermonettes.png'
import videosIcon from '../assets/images/icons/main-menu/videos.png'
import songsIcon from '../assets/images/icons/main-menu/hymns-songs.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        where = 'download'
    const [songs, setSongsVal] = useState(0)
    const [videos, setVideosVal] = useState(0)
    const [sermonettes, setSermonettesVal] = useState(0)

    useFocusEffect(
        React.useCallback(() => {
            songDB.search(null, where).then(songs => {
                setSongsVal(songs.filter(async song => await download.fileExists(song.downloaded)).length)
            })
            videoDB.search(null, where).then(videos => {
                setVideosVal(videos.filter(async video => await download.fileExists(video.downloaded)).length)
            })
            sermonetteDB.search(null, where).then(sermonettes => {
                setSermonettesVal(sermonettes.filter(async sermonette => await download.fileExists(sermonette.downloaded)).length)
            })
        }, [])
    )

    const openPage = page => navigation.navigate(page)
    
    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={'DOWNLOADS'}>
            <View style={[
                s.flexRow, s.flexWrap, s.justifyContentCenter,
                portrait && !isSM && !isMD && s.mt3
            ]}>
                <MenuItem route={route.name} icon={songsIcon} text={'Songs'} number={songs}
                    onPress={() => openPage('DownloadSongs')}
                />
                <MenuItem route={route.name} icon={videosIcon} text={'Videos'} number={videos}
                    onPress={() => openPage('DownloadVideos')}
                />
                <MenuItem route={route.name} icon={sermonettesIcon} text={'Sermonettes'} number={sermonettes}
                    onPress={() => openPage('DownloadSermonettes')}
                />
            </View>
        </Layouts>
    )
}