import React, { useEffect, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import SearchResultItem from '../components/search/Video'
import SearchEmpty from '../components/search/Empty'
import Player from '../components/media/Video'
import db from '../models/video'
import { searchString, isCloseToBottom } from '../libs/utils'

import videoIcon from '../assets/images/icons/header/video.png'
import favoriteIcon from '../assets/images/icons/header/favorite.png'
import downloadIcon from '../assets/images/icons/header/download.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let videos = [], searchedVideos = [], offset, limit = 10

export default ({ navigation, route }) => {
    const favoritePage = route.name == 'FavoriteVideos',
        downloadPage = route.name == 'DownloadVideos',
        titleIcon = favoritePage ? favoriteIcon : downloadPage ? downloadIcon : videoIcon,
        title = favoritePage ? 'FAVOURITES' : downloadPage ? 'DOWNLOADS' : 'VIDEOS'
    const [loading, setLoadingVal] = useState(true)
    const [keyword, setKeywordVal] = useState('')
    const [number, setNumberVal] = useState(0)
    const [results, setResultsVal] = useState([])
    const [playingVideo, setPlayingVideoVal] = useState(null)

    useEffect(() => {
        db.search(null, favoritePage && 'favorite' || downloadPage && 'download').then(data => {
            initSearchedResults(videos = data)
            setLoadingVal(false)
        })
    }, [])

    const initSearchedResults = results => {
        searchedVideos = results, offset = 0
        setNumberVal(searchedVideos.length)
        setResultsVal(searchedVideos.slice(offset, limit))
    }

    const searchVideo = keyword => {
        closePlayScreen()
        setKeywordVal(keyword)
        initSearchedResults(videos.filter(el => {
            return searchString(el.book, keyword)
                || searchString(el.title, keyword) || searchString(el.chapter, keyword)
                || searchString(el.section, keyword) || searchString(el.lesson, keyword)
        }))
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && !playingVideo && offset + limit < searchedVideos.length) {
            setResultsVal(results.concat(searchedVideos.slice(offset += limit, offset + limit)))
        }
    }

    const deleteVideo = id => {
        videos = videos.filter(el => el.id != id)
        searchVideo(keyword)
    }

    const playVideo = id => {
        const index = results.findIndex(el => el.id == id)
        setPlayingVideoVal(results[index])
    }

    const closePlayScreen = () => {
        setPlayingVideoVal(null)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={title}
            loading={loading} onScroll={onScroll}
            onBack={() => playingVideo ? closePlayScreen() : navigation.goBack()}
            onSubmit={!favoritePage && !downloadPage && searchVideo}
            onChangeText={(favoritePage || downloadPage) && searchVideo}
        >
            {
                playingVideo &&
                <Player video={playingVideo} videos={downloadPage ? searchedVideos : [playingVideo]} />
                ||
                <View>
                    {
                        !favoritePage && !downloadPage &&
                        <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, {marginBottom: -c.SPACERS[1]}]}>
                            { !keyword ? 'Available Videos' : 'Search Results' }
                        </Text>
                        ||
                        <View style={[s.flexRow, s.justifyContentBetween]}>
                            <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                                {favoritePage ? 'Favourite' : 'Downloaded'} Videos
                            </Text>
                            <Text style={[styles.fontGilroyExtraBold, s.small, styles.textActive]}>
                                ({ number })
                            </Text>
                        </View>
                    }
                    {
                        results.length &&
                        results.map((result, index) => {
                            return (
                                <SearchResultItem key={index} navigation={navigation} route={route.name}
                                    video={result} deleteVideo={deleteVideo} onPlay={playVideo}
                                />
                            )
                        })
                        ||
                        keyword &&
                        <SearchEmpty />
                    }
                </View>
            }
        </Layouts>
    )
}