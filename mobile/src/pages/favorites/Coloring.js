import React, { useEffect, useRef, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import db from '../../models/coloring'
import Layouts from '../../components/Layouts'
import SearchResultItem from '../../components/search/Coloring'
import SearchEmpty from '../../components/search/Empty'
import { searchString } from '../../libs/utils'

import titleIcon from '../../assets/images/icons/header/favorite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

let colorings = [], searchedColorings = [], offset = 0, limit = 10, searchingKeyword = ''

export default ({ navigation, route }) => {
    const scrollRef = useRef()
    const [loading, setLoadingVal] = useState(true)
    const [number, setNumberVal] = useState(0)
    const [searched, setSearchedVal] = useState(false)
    const [results, setResultsVal] = useState([])

    useEffect(() => {
        db.search(null, 'favorite').then(data => {
            initSearchedResults(colorings = data)
            setLoadingVal(false)
        })
    }, [])

    const initSearchedResults = results => {
        searchedColorings = results
        setNumberVal(searchedColorings.length)
        setResultsVal(searchedColorings.slice(offset, limit))
    }

    const searchColoring = keyword => {
        searchingKeyword = keyword, offset = 0
        initSearchedResults(colorings.filter(el => {
            return searchString(el.book, keyword) || searchString(el.chapter, keyword)
                || searchString(el.section, keyword) || searchString(el.lesson, keyword)
        }))
        setSearchedVal(!!keyword || !!searchedColorings.length)
    }

    const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
        const paddingToBottom = 10
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && offset + limit < searchedColorings.length) {
            setResultsVal(results.concat(searchedColorings.slice(offset += limit, offset + limit)))
        }
    }

    const deleteColoring = id => {
        colorings = colorings.filter(el => el.id != id)
        searchColoring(searchingKeyword)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"FAVOURITES"}
            loading={loading} scrollRef={scrollRef} onScroll={onScroll}
            placeholder={'What Topic Are You Looking for?'}
            onChangeText={searchColoring}
        >
            <View style={[s.flexRow, s.justifyContentBetween, s.mt4]}>
                <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                    Favourite Coloring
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
                                coloring={result} deleteColoring={deleteColoring}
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