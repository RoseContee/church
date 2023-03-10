import React, { useEffect, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import SearchResultItem from '../components/search/Song'
import SearchEmpty from '../components/search/Empty'
import Player from '../components/media/Song'
import db from '../models/song'
import download from '../libs/download'
import { searchString, isCloseToBottom } from '../libs/utils'
import { isSM, isMD } from '../libs/constants'

import songsIcon from '../assets/images/icons/header/hymns-songs.png'
import favouriteIcon from '../assets/images/icons/header/favourite.png'
import downloadIcon from '../assets/images/icons/header/download.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'
import { useFocusEffect } from '@react-navigation/native'

let songs = [], searchedSongs = [], offset, limit = 10, playList = []

export default ({ navigation, route }) => {
    const favouritePage = route.name == 'FavouriteSongs',
        downloadPage = route.name == 'DownloadSongs',
        titleIcon = favouritePage ? favouriteIcon : downloadPage ? downloadIcon : songsIcon,
        title = favouritePage ? 'FAVOURITES' : downloadPage ? 'DOWNLOADS' : 'HYMNS & SONGS'
    const [loading, setLoadingVal] = useState(true)
    const [keyword, setKeywordVal] = useState('')
    const [number, setNumberVal] = useState(0)
    const [results, setResultsVal] = useState([])
    const [playingSong, setPlayingSongVal] = useState(null)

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
            initSearchedResults(songs = data)
            setLoadingVal(false)
        })
    }

    const clearPage = () => {
        songs = searchedSongs = []
        offset = 0
        setLoadingVal(true), setKeywordVal(''), setNumberVal(0), setResultsVal([]), setPlayingSongVal(null)
    }

    const initSearchedResults = results => {
        searchedSongs = results, offset = 0
        setNumberVal(searchedSongs.length)
        setResultsVal(searchedSongs.slice(offset, limit))
    }

    const searchSong = keyword => {
        closePlayScreen()
        setKeywordVal(keyword)
        initSearchedResults(songs.filter(el => {
            return searchString(el.book, keyword)
                || searchString(el.title, keyword) || searchString(el.chapter, keyword)
                || searchString(el.section, keyword) || searchString(el.lesson, keyword)
        }))
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && !playingSong && offset + limit < searchedSongs.length) {
            setResultsVal(results.concat(searchedSongs.slice(offset += limit, offset + limit)))
        }
    }

    const updateSong = (id, path) => {
        songs = songs.map(el => {
            if (el.id == id) {el.downloaded = path, el.favourite = 1}
            return el
        })
        searchedSongs = searchedSongs.map(el => {
            if (el.id == id) {el.downloaded = path, el.favourite = 1}
            return el
        })
    }

    const deleteSong = id => {
        songs = songs.filter(el => el.id != id)
        searchSong(keyword)
    }

    const playSong = async id => {
        let playingSong
        playList = []
        for (let i = 0; i < searchedSongs.length; i++) {
            const el = searchedSongs[i]
            if (el.id == id) playingSong = el
            if (await download.fileExists(el.downloaded)) playList.push(el)
        }
        setPlayingSongVal(playingSong)
    }

    const closePlayScreen = () => {
        setPlayingSongVal(null)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={title}
            loading={loading} onScroll={onScroll}
            hideSearchBox={!!playingSong || ((favouritePage || downloadPage) && !songs.length)}
            playingMedia={!!playingSong}
            onBack={() => playingSong ? closePlayScreen() : navigation.goBack()}
            onSubmit={!favouritePage && !downloadPage && searchSong}
            onChangeText={(favouritePage || downloadPage) && searchSong}
        >
            {
                playingSong &&
                <Player song={playingSong} playList={playList} />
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
                            { !keyword ? 'Available Songs' : 'Search Results' }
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
                                {favouritePage ? 'Favourite' : 'Downloaded'} Songs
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
                                    song={result} updateSong={updateSong} deleteSong={deleteSong} onPlay={playSong}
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