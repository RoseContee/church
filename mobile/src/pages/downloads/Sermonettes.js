import React, { useEffect, useRef, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import db from '../../models/sermonette'
import Layouts from '../../components/Layouts'
import SearchResultItem from '../../components/search/Sermonette'
import SearchEmpty from '../../components/search/Empty'
import Player from '../../components/media/Sermonette'
import { searchString } from '../../libs/utils'

import titleIcon from '../../assets/images/icons/header/download.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

let sermonettes = [], searchedSermonettes = [], offset = 0, limit = 10, searchingKeyword = ''

export default ({ navigation, route }) => {
    const scrollRef = useRef()
    const [loading, setLoadingVal] = useState(true)
    const [number, setNumberVal] = useState(0)
    const [searched, setSearchedVal] = useState(false)
    const [results, setResultsVal] = useState([])
    const [playingSermonette, setPlayingSermonetteVal] = useState(null)

    useEffect(() => {
        db.search(null, 'download').then(data => {
            initSearchedResults(sermonettes = data)
            setLoadingVal(false)
        })
    }, [])

    const initSearchedResults = results => {
        searchedSermonettes = results
        setNumberVal(searchedSermonettes.length)
        setResultsVal(searchedSermonettes.slice(offset, limit))
    }

    const searchSermonette = keyword => {
        closePlayScreen()
        searchingKeyword = keyword, offset = 0
        initSearchedResults(sermonettes.filter(el => {
            return searchString(el.title, keyword)
        }))
        setSearchedVal(!!keyword || !!searchedSermonettes.length)
    }

    const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
        const paddingToBottom = 10
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && offset + limit < searchedSermonettes.length) {
            setResultsVal(results.concat(searchedSermonettes.slice(offset += limit, offset + limit)))
        }
    }

    const deleteSermonette = id => {
        sermonettes = sermonettes.filter(el => el.id != id)
        searchSermonette(searchingKeyword)
    }

    const playSermonette = id => {
        const index = sermonettes.findIndex(el => el.id == id)
        setPlayingSermonetteVal(sermonettes[index])
    }

    const closePlayScreen = () => {
        setPlayingSermonetteVal(null)
    }

    const onPrev = repeat => {
        let len = searchedSermonettes.length,
            currentIndex = searchedSermonettes.findIndex(el => el.id == playingSermonette.id),
            prevIndex = (currentIndex - 1 + len) % len
        setPlayingSermonetteVal({...searchedSermonettes[prevIndex]})
    }

    const onNext = repeat => {
        let len = searchedSermonettes.length,
            currentIndex = searchedSermonettes.findIndex(el => el.id == playingSermonette.id),
            nextIndex = (currentIndex + 1) % len
        if (nextIndex == 0 && !repeat) return
        setPlayingSermonetteVal({...searchedSermonettes[nextIndex]})
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"DOWNLOADS"}
            loading={loading} scrollRef={scrollRef} onScroll={onScroll}
            onBack={() => playingSermonette ? closePlayScreen() : navigation.goBack()}
            onChangeText={searchSermonette}
        >
            {
                playingSermonette &&
                <Player sermonette={playingSermonette}  onPrev={onPrev} onNext={onNext} />
                ||
                <View>
                    <View style={[s.flexRow, s.justifyContentBetween, s.mt4]}>
                        <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                            Download Sermonettes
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
                                    sermonette={result} deleteSermonette={deleteSermonette} onPlay={playSermonette}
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