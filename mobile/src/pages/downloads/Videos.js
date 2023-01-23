import React, { useEffect, useRef, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import db from '../../models/video'
import Layouts from '../../components/Layouts'
import SearchResultItem from '../../components/search/Video'
import SearchEmpty from '../../components/search/Empty'
import Player from '../../components/media/Video'
import { searchString } from '../../libs/utils'

import titleIcon from '../../assets/images/icons/header/download.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

let videos = [], searchedVideos = [], offset = 0, limit = 10, searchingKeyword = ''

export default ({ navigation, route }) => {
    const scrollRef = useRef()
    const [loading, setLoadingVal] = useState(true)
    const [number, setNumberVal] = useState(0)
    const [searched, setSearchedVal] = useState(false)
    const [results, setResultsVal] = useState([])
    const [playingVideo, setPlayingVideoVal] = useState(null)

    useEffect(() => {
        db.search(null, 'download').then(data => {
            initSearchedResults(videos = data)
            setLoadingVal(false)
        })
    }, [])

    const initSearchedResults = results => {
        searchedVideos = results
        setNumberVal(searchedVideos.length)
        setResultsVal(searchedVideos.slice(offset, limit))
    }

    const searchVideo = keyword => {
        closePlayScreen()
        searchingKeyword = keyword, offset = 0
        initSearchedResults(videos.filter(el => {
            return searchString(el.book, keyword)
                || searchString(el.title, keyword) || searchString(el.chapter, keyword)
                || searchString(el.section, keyword) || searchString(el.lesson, keyword)
        }))
        setSearchedVal(!!keyword || !!searchedVideos.length)
    }

    const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
        const paddingToBottom = 10
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && offset + limit < searchedVideos.length) {
            setResultsVal(results.concat(searchedVideos.slice(offset += limit, offset + limit)))
        }
    }

    const deleteVideo = id => {
        videos = videos.filter(el => el.id != id)
        searchVideo(searchingKeyword)
    }

    const playVideo = id => {
        const index = videos.findIndex(el => el.id == id)
        setPlayingVideoVal(videos[index])
    }

    const closePlayScreen = () => {
        setPlayingVideoVal(null)
    }

    const onPrev = repeat => {
        let len = searchedVideos.length,
            currentIndex = searchedVideos.findIndex(el => el.id == playingVideo.id),
            prevIndex = (currentIndex - 1 + len) % len
        setPlayingVideoVal({...searchedVideos[prevIndex]})
    }

    const onNext = repeat => {
        let len = searchedVideos.length,
            currentIndex = searchedVideos.findIndex(el => el.id == playingVideo.id),
            nextIndex = (currentIndex + 1) % len
        if (nextIndex == 0 && !repeat) return
        setPlayingVideoVal({...searchedVideos[nextIndex]})
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"DOWNLOADS"}
            loading={loading} scrollRef={scrollRef} onScroll={onScroll}
            onBack={() => playingVideo ? closePlayScreen() : navigation.goBack()}
            onChangeText={searchVideo}
        >
            {
                playingVideo &&
                <Player video={playingVideo}  onPrev={onPrev} onNext={onNext} />
                ||
                <View>
                    <View style={[s.flexRow, s.justifyContentBetween, s.mt4]}>
                        <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                            Download Videos
                        </Text>
                        <Text style={[styles.fontGilroyExtraBold, s.small, styles.textActive]}>
                            ({ number })
                        </Text>
                    </View>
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
                        searched && <SearchEmpty />
                    }
                </View>
            }
        </Layouts>
    )
}