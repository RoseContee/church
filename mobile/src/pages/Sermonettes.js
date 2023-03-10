import React, { useEffect, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import SearchResultItem from '../components/search/Sermonette'
import SearchEmpty from '../components/search/Empty'
import Player from '../components/media/Video'
import db from '../models/sermonette'
import download from '../libs/download'
import { searchString, isCloseToBottom } from '../libs/utils'
import { isSM, isMD } from '../libs/constants'

import sermonettesIcon from '../assets/images/icons/header/sermonettes.png'
import favouriteIcon from '../assets/images/icons/header/favourite.png'
import downloadIcon from '../assets/images/icons/header/download.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'
import { useFocusEffect } from '@react-navigation/native'

let sermonettes = [], searchedSermonettes = [], offset, limit = 10, playList = []

export default ({ navigation, route }) => {
    const favouritePage = route.name == 'FavouriteSermonettes',
        downloadPage = route.name == 'DownloadSermonettes',
        titleIcon = favouritePage ? favouriteIcon : downloadPage ? downloadIcon : sermonettesIcon,
        title = favouritePage ? 'FAVOURITES' : downloadPage ? 'DOWNLOADS' : 'SERMONETTES'
    const [loading, setLoadingVal] = useState(true)
    const [keyword, setKeywordVal] = useState('')
    const [number, setNumberVal] = useState(0)
    const [results, setResultsVal] = useState([])
    const [playingSermonette, setPlayingSermonetteVal] = useState(null)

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
            initSearchedResults(sermonettes = data)
            setLoadingVal(false)
        })
    }

    const clearPage = () => {
        sermonettes = searchedSermonettes = []
        offset = 0
        setLoadingVal(true), setKeywordVal(''), setNumberVal(0), setResultsVal([]), setPlayingSermonetteVal(null)
    }

    const initSearchedResults = results => {
        searchedSermonettes = results, offset = 0
        setNumberVal(searchedSermonettes.length)
        setResultsVal(searchedSermonettes.slice(offset, limit))
    }

    const searchSermonette = keyword => {
        closePlayScreen()
        setKeywordVal(keyword)
        initSearchedResults(sermonettes.filter(el => {
            return searchString(el.title, keyword)
        }))
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && !playingSermonette && offset + limit < searchedSermonettes.length) {
            setResultsVal(results.concat(searchedSermonettes.slice(offset += limit, offset + limit)))
        }
    }

    const updateSermonette = (id, path) => {
        sermonettes = sermonettes.map(el => {
            if (el.id == id) {el.downloaded = path, el.favourite = 1}
            return el
        })
        searchedSermonettes = searchedSermonettes.map(el => {
            if (el.id == id) {el.downloaded = path, el.favourite = 1}
            return el
        })
    }

    const deleteSermonette = id => {
        sermonettes = sermonettes.filter(el => el.id != id)
        searchSermonette(keyword)
    }

    const playSermonette = async id => {
        let playingSermonette
        playList = []
        for (let i = 0; i < searchedSermonettes.length; i++) {
            const el = searchedSermonettes[i]
            if (el.id == id) playingSermonette = el
            if (await download.fileExists(el.downloaded)) playList.push(el)
        }
        setPlayingSermonetteVal(playingSermonette)
    }

    const closePlayScreen = () => {
        setPlayingSermonetteVal(null)
    }


    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={title}
            loading={loading} onScroll={onScroll}
            hideSearchBox={!!playingSermonette || ((favouritePage || downloadPage) && !sermonettes.length)}
            playingMedia={!!playingSermonette}
            onBack={() => playingSermonette ? closePlayScreen() : navigation.goBack()}
            onSubmit={!favouritePage && !downloadPage && searchSermonette}
            onChangeText={(favouritePage || downloadPage) && searchSermonette}
        >
            {
                playingSermonette &&
                <Player video={playingSermonette} playList={playList} isSermonette={true} />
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
                            { !keyword ? 'Available Sermonettes' : 'Search Results' }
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
                                { favouritePage ? 'Favourite' : 'Downloaded' } Sermonettes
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
                                    sermonette={result} updateSermonette={updateSermonette} deleteSermonette={deleteSermonette} onPlay={playSermonette}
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