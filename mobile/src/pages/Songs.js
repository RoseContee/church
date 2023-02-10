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
import { searchString, isCloseToBottom } from '../libs/utils'

import songIcon from '../assets/images/icons/header/song.png'
import favoriteIcon from '../assets/images/icons/header/favorite.png'
import downloadIcon from '../assets/images/icons/header/download.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let songs = [], searchedSongs = [], offset, limit = 10

export default ({ navigation, route }) => {
    const favoritePage = route.name == 'FavoriteSongs',
        downloadPage = route.name == 'DownloadSongs',
        titleIcon = favoritePage ? favoriteIcon : downloadPage ? downloadIcon : songIcon,
        title = favoritePage ? 'FAVOURITES' : downloadPage ? 'DOWNLOADS' : 'SONGS'
    const [loading, setLoadingVal] = useState(true)
    const [keyword, setKeywordVal] = useState('')
    const [number, setNumberVal] = useState(0)
    const [results, setResultsVal] = useState([])
    const [playingSong, setPlayingSongVal] = useState(null)

    useEffect(() => {
        db.search(null, favoritePage && 'favorite' || downloadPage && 'download').then(data => {
            initSearchedResults(songs = data)
            setLoadingVal(false)
        })
    }, [])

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

    const deleteSong = id => {
        songs = songs.filter(el => el.id != id)
        searchSong(keyword)
    }

    const playSong = id => {
        const index = results.findIndex(el => el.id == id)
        setPlayingSongVal(results[index])
    }

    const closePlayScreen = () => {
        setPlayingSongVal(null)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={title}
            loading={loading} onScroll={onScroll}
            onBack={() => playingSong ? closePlayScreen() : navigation.goBack()}
            onSubmit={!favoritePage && !downloadPage && searchSong}
            onChangeText={(favoritePage || downloadPage) && searchSong}
        >
            {
                playingSong &&
                <Player song={playingSong} songs={downloadPage ? searchedSongs : [playingSong]} />
                ||
                <View>
                    {
                        !favoritePage && !downloadPage &&
                        <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, {marginBottom: -c.SPACERS[1]}]}>
                            { !keyword ? 'Available Songs' : 'Search Results' }
                        </Text>
                        ||
                        <View style={[s.flexRow, s.justifyContentBetween]}>
                            <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                                {favoritePage ? 'Favourite' : 'Downloaded'} Songs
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
                                    song={result} deleteSong={deleteSong} onPlay={playSong}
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