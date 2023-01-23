import React, { useEffect, useRef, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import db from '../../models/song'
import Layouts from '../../components/Layouts'
import SearchResultItem from '../../components/search/Song'
import SearchEmpty from '../../components/search/Empty'
import { searchString } from '../../libs/utils'

import titleIcon from '../../assets/images/icons/header/favorite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

let songs = [], searchedSongs = [], offset = 0, limit = 10, searchingKeyword = ''

export default ({ navigation, route }) => {
    const scrollRef = useRef()
    const [loading, setLoadingVal] = useState(true)
    const [number, setNumberVal] = useState(0)
    const [searched, setSearchedVal] = useState(false)
    const [results, setResultsVal] = useState([])

    useEffect(() => {
        db.search(null, 'favorite').then(data => {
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

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"FAVOURITES"}
            loading={loading} scrollRef={scrollRef} onScroll={onScroll}
            onChangeText={searchSong}
        >
            <View style={[s.flexRow, s.justifyContentBetween, s.mt4]}>
                <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                    Favourite Songs
                </Text>
                <Text style={[styles.fontGilroyExtraBold, s.small, styles.textActive]}>
                    ({ number })
                </Text>
            </View>
            <View>
                {
                    results.length &&
                    results.map((result, index) => {
                        return (
                            <SearchResultItem key={index} navigation={navigation} route={route.name}
                                song={result} deleteSong={deleteSong}
                            />
                        )
                    })
                    ||
                    searched && <SearchEmpty />
                }
            </View>
        </Layouts>
    )
}