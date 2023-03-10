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
import download from '../libs/download'
import { searchString, isCloseToBottom } from '../libs/utils'
import { isSM, isMD } from '../libs/constants'

import videoIcon from '../assets/images/icons/header/videos.png'
import favouriteIcon from '../assets/images/icons/header/favourite.png'
import downloadIcon from '../assets/images/icons/header/download.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'
import { useFocusEffect } from '@react-navigation/native'

let videos = [], searchedVideos = [], offset, limit = 10, playList = []

export default ({ navigation, route }) => {
    const favouritePage = route.name == 'FavouriteVideos',
        downloadPage = route.name == 'DownloadVideos',
        titleIcon = favouritePage ? favouriteIcon : downloadPage ? downloadIcon : videoIcon,
        title = favouritePage ? 'FAVOURITES' : downloadPage ? 'DOWNLOADS' : 'VIDEOS'
    const [loading, setLoadingVal] = useState(true)
    const [keyword, setKeywordVal] = useState('')
    const [number, setNumberVal] = useState(0)
    const [results, setResultsVal] = useState([])
    const [playingVideo, setPlayingVideoVal] = useState(null)

    useEffect(() => {
        initPage()
        return () => {
            clearPage()
        }
    }, [])

    useFocusEffect(
        React.useCallback(() => {
            initPage()
            return () => {
                clearPage()
            }
        }, [])
    )

    const initPage = () => {
        db.search(null, favouritePage && 'favourite' || downloadPage && 'download').then(data => {
            initSearchedResults(videos = data)
            setLoadingVal(false)
        })
    }

    const clearPage = () => {
        videos = searchedVideos = []
        offset = 0
        setLoadingVal(true), setKeywordVal(''), setNumberVal(0), setResultsVal([]), setPlayingVideoVal(null)
    }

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

    const updateVideo = (id, path) => {
        videos = videos.map(el => {
            if (el.id == id) {el.downloaded = path, el.favourite = 1}
            return el
        })
        searchedVideos = searchedVideos.map(el => {
            if (el.id == id) {el.downloaded = path, el.favourite = 1}
            return el
        })
    }

    const deleteVideo = id => {
        videos = videos.filter(el => el.id != id)
        searchVideo(keyword)
    }

    const playVideo = async id => {
        let playingVideo
        playList = []
        for (let i = 0; i < searchedVideos.length; i++) {
            const el = searchedVideos[i]
            if (el.id == id) playingVideo = el
            if (await download.fileExists(el.downloaded)) playList.push(el)
        }
        setPlayingVideoVal(playingVideo)
    }

    const closePlayScreen = () => {
        setPlayingVideoVal(null)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={title}
            loading={loading} onScroll={onScroll}
            hideSearchBox={!!playingVideo || ((favouritePage || downloadPage) && !videos.length)}
            playingMedia={!!playingVideo}
            onBack={() => playingVideo ? closePlayScreen() : navigation.goBack()}
            onSubmit={!favouritePage && !downloadPage && searchVideo}
            onChangeText={(favouritePage || downloadPage) && searchVideo}
        >
            {
                playingVideo &&
                <Player video={playingVideo} playList={playList} />
                ||
                <View>
                    {
                        !favouritePage && !downloadPage &&
                        <Text style={[
                            styles.fontGilroyExtraBold, s.textWhite, {marginBottom: -c.SPACERS[1]},
                            (
                                isSM ? styles.fs14
                                : isMD ? styles.fs17
                                : styles.fs20
                            )
                        ]}>
                            { !keyword ? 'Available Videos' : 'Search Results' }
                        </Text>
                        ||
                        <View style={[s.flexRow, s.justifyContentBetween, s.alignItemsCenter]}>
                            <Text style={[
                                styles.fontGilroyExtraBold, s.textWhite, s.mb0,
                                (
                                    isSM ? styles.fs14
                                    : isMD ? styles.fs17
                                    : styles.fs20
                                )
                            ]}>
                                {favouritePage ? 'Favourite' : 'Downloaded'} Videos
                            </Text>
                            <Text style={[
                                styles.fontGilroyExtraBold, styles.textActive,
                                (
                                    isSM ? styles.fs10
                                    : isMD ? styles.fs12
                                    : styles.fs14
                                )
                            ]}>
                                ({ number })
                            </Text>
                        </View>
                    }
                    {
                        results.length &&
                        results.map((result, index) => {
                            return (
                                <SearchResultItem key={index} navigation={navigation} route={route.name}
                                    video={result} updateVideo={updateVideo} deleteVideo={deleteVideo} onPlay={playVideo}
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