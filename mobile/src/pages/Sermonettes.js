import React, { useEffect, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import SearchResultItem from '../components/search/Sermonette'
import SearchEmpty from '../components/search/Empty'
import Player from '../components/media/Sermonette'
import db from '../models/sermonette'
import { searchString, isCloseToBottom } from '../libs/utils'

import videoIcon from '../assets/images/icons/header/video.png'
import favoriteIcon from '../assets/images/icons/header/favorite.png'
import downloadIcon from '../assets/images/icons/header/download.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let sermonettes = [], searchedSermonettes = [], offset, limit = 10

export default ({ navigation, route }) => {
    const favoritePage = route.name == 'FavoriteSermonettes',
        downloadPage = route.name == 'DownloadSermonettes',
        titleIcon = favoritePage ? favoriteIcon : downloadPage ? downloadIcon : videoIcon,
        title = favoritePage ? 'FAVOURITES' : downloadPage ? 'DOWNLOADS' : 'SERMONETTES'
    const [loading, setLoadingVal] = useState(true)
    const [keyword, setKeywordVal] = useState('')
    const [number, setNumberVal] = useState(0)
    const [results, setResultsVal] = useState([])
    const [playingSermonette, setPlayingSermonetteVal] = useState(null)

    useEffect(() => {
        db.search(null, favoritePage && 'favorite' || downloadPage && 'download').then(data => {
            initSearchedResults(sermonettes = data)
            setLoadingVal(false)
        })
    }, [])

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

    const deleteSermonette = id => {
        sermonettes = sermonettes.filter(el => el.id != id)
        searchSermonette(searchingKeyword)
    }

    const playSermonette = id => {
        const index = results.findIndex(el => el.id == id)
        setPlayingSermonetteVal(results[index])
    }

    const closePlayScreen = () => {
        setPlayingSermonetteVal(null)
    }


    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={title}
            loading={loading} onScroll={onScroll}
            onBack={() => playingSermonette ? closePlayScreen() : navigation.goBack()}
            onSubmit={!favoritePage && !downloadPage && searchSermonette}
            onChangeText={(favoritePage || downloadPage) && searchSermonette}
        >
            {
                playingSermonette &&
                <Player sermonette={playingSermonette} sermonettes={downloadPage ? searchedSermonettes : [playingSermonette]} />
                ||
                <View>
                    {
                        !favoritePage && !downloadPage &&
                        <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, {marginBottom: -c.SPACERS[1]}]}>
                            { !keyword ? 'Available Sermonettes' : 'Search Results' }
                        </Text>
                        ||
                        <View style={[s.flexRow, s.justifyContentBetween]}>
                            <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                                { favoritePage ? 'Favourite' : 'Downloaded' } Sermonettes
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
                                    sermonette={result} deleteSermonette={deleteSermonette} onPlay={playSermonette}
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