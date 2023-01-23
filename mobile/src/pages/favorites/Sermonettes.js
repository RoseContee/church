import React, { useEffect, useRef, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import db from '../../models/sermonette'
import Layouts from '../../components/Layouts'
import SearchResultItem from '../../components/search/Video'
import SearchEmpty from '../../components/search/Empty'
import { searchString } from '../../libs/utils'

import titleIcon from '../../assets/images/icons/header/favorite.png'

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

    useEffect(() => {
        db.search(null, 'favorite').then(data => {
            initSearchedResults(sermonettes = data)
            setLoadingVal(false)
        })
    }, [])

    const initSearchedResults = results => {
        searchedColorings = results
        setNumberVal(searchedColorings.length)
        setResultsVal(searchedColorings.slice(offset, limit))
    }

    const searchSermonette = keyword => {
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

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"FAVOURITES"}
            loading={loading} scrollRef={scrollRef} onScroll={onScroll}
            onChangeText={searchSermonette}
        >
            <View style={[s.flexRow, s.justifyContentBetween, s.mt4]}>
                <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                    Favourite Sermonettes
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
                                video={result} deleteSermonette={deleteSermonette}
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