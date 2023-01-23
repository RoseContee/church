import React, { useEffect, useRef, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import db from '../../models/song'
import Layouts from '../../components/Layouts'
import SearchResultItem from '../../components/search/Song'
import SearchEmpty from '../../components/search/Empty'
import Player from '../../components/media/Song'
import { searchString } from '../../libs/utils'

import titleIcon from '../../assets/images/icons/header/download.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

let songs = [], searchedSongs = [], offset = 0, limit = 10, searchingKeyword = '',
    playingShuffleList = [], firstPlayingIndex

export default ({ navigation, route }) => {
    const scrollRef = useRef()
    const [loading, setLoadingVal] = useState(true)
    const [number, setNumberVal] = useState(0)
    const [searched, setSearchedVal] = useState(false)
    const [results, setResultsVal] = useState([])
    const [playingSong, setPlayingSongVal] = useState(null)

    useEffect(() => {
        db.search(null, 'download').then(data => {
            initSearchedResults(songs = data)
            setLoadingVal(false)
        })
    }, [])

    const initSearchedResults = results => {
        searchedSongs = results
        setNumberVal(searchedSongs.length)
        setResultsVal(searchedSongs.slice(offset, limit))
    }

    const searchSong = keyword => {
        closePlayScreen()
        searchingKeyword = keyword, offset = 0
        initSearchedResults(songs.filter(el => {
            return searchString(el.book, keyword)
                || searchString(el.title, keyword) || searchString(el.chapter, keyword)
                || searchString(el.section, keyword) || searchString(el.lesson, keyword)
        }))
        setSearchedVal(!!keyword || !!searchedSongs.length)
    }

    const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
        const paddingToBottom = 10
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && offset + limit < searchedSongs.length) {
            setResultsVal(results.concat(searchedSongs.slice(offset += limit, offset + limit)))
        }
    }

    const deleteSong = id => {
        songs = songs.filter(el => el.id != id)
        searchSong(searchingKeyword)
    }

    const playSong = id => {
        const index = songs.findIndex(el => el.id == id)
        setPlayingSongVal(songs[index])
    }

    const closePlayScreen = () => {
        setPlayingSongVal(null)
    }

    const onShuffle = () => {
        firstPlayingIndex = searchedSongs.findIndex(el => el.id == playingSong.id)
        playingShuffleList = Object.keys(searchedSongs).sort(() => Math.random() - 0.5)
    }

    const onPrev = (shuffle, repeat) => {
        let len = searchedSongs.length,
            currentIndex = searchedSongs.findIndex(el => el.id == playingSong.id),
            prevIndex
        if (shuffle) {
            currentIndex = playingShuffleList.findIndex(el => el == currentIndex)
            prevIndex = playingShuffleList[(currentIndex - 1 + len) % len]
        } else {
            prevIndex = (currentIndex - 1 + len) % len
        }
        setPlayingSongVal({...searchedSongs[prevIndex]})
    }

    const onNext = (shuffle, repeat) => {
        let len = searchedSongs.length,
            currentIndex = searchedSongs.findIndex(el => el.id == playingSong.id),
            nextIndex
        if (shuffle) {
            currentIndex = playingShuffleList.findIndex(el => el == currentIndex)
            nextIndex = playingShuffleList[(currentIndex + 1) % len]
            if (nextIndex == firstPlayingIndex && !repeat) return
        } else {
            nextIndex = (currentIndex + 1) % len
            if (nextIndex == 0 && !repeat) return
        }
        setPlayingSongVal({...searchedSongs[nextIndex]})
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"DOWNLOADS"}
            loading={loading} scrollRef={scrollRef} onScroll={onScroll}
            onBack={() => playingSong ? closePlayScreen() : navigation.goBack()}
            onChangeText={searchSong}
        >
            {
                playingSong &&
                <Player song={playingSong} onShuffle={onShuffle} onPrev={onPrev} onNext={onNext} />
                ||
                <View>
                    <View style={[s.flexRow, s.justifyContentBetween, s.mt4]}>
                        <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                            Download Songs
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
                                    song={result} deleteSong={deleteSong} onPlay={playSong}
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