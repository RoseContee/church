import React, { useEffect, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import SearchResultItem from '../components/search/Coloring'
import SearchEmpty from '../components/search/Empty'
import db from '../models/coloring'
import { searchString, isCloseToBottom } from '../libs/utils'

import coloringIcon from '../assets/images/icons/header/coloring.png'
import favoriteIcon from '../assets/images/icons/header/favorite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let colorings = [], searchedColorings = [], offset, limit = 10

export default ({ navigation, route }) => {
    const favoritePage = route.name == 'FavoriteColoring',
        titleIcon = !favoritePage ? coloringIcon : favoriteIcon,
        title = !favoritePage ? 'COLORING' : 'FAVOURITES'
    const [loading, setLoadingVal] = useState(true)
    const [keyword, setKeywordVal] = useState('')
    const [number, setNumberVal] = useState(0)
    const [results, setResultsVal] = useState([])

    useEffect(() => {
        db.search(null, favoritePage && 'favorite').then(data => {
            initSearchedResults(colorings = data)
            setLoadingVal(false)
        })
    }, [])

    const initSearchedResults = results => {
        searchedColorings = results, offset = 0
        setNumberVal(searchedColorings.length)
        setResultsVal(searchedColorings.slice(offset, limit))
    }

    const searchColoring = keyword => {
        setKeywordVal(keyword)
        initSearchedResults(colorings.filter(el => {
            return searchString(el.book, keyword) || searchString(el.chapter, keyword)
                || searchString(el.section, keyword) || searchString(el.lesson, keyword)
        }))
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && offset + limit < searchedColorings.length) {
            setResultsVal(results.concat(searchedColorings.slice(offset += limit, offset + limit)))
        }
    }

    const deleteColoring = id => {
        colorings = colorings.filter(el => el.id != id)
        searchColoring(keyword)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={title}
            loading={loading} onScroll={onScroll}
            placeholder={'What Topic Are You Looking for?'}
            onSubmit={!favoritePage && searchColoring}
            onChangeText={favoritePage && searchColoring}
        >
            {
                !favoritePage &&
                <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, {marginBottom: -c.SPACERS[1]}]}>
                    { !keyword ? 'Available Coloring' : 'Search Results'}
                </Text>
                ||
                <View style={[s.flexRow, s.justifyContentBetween]}>
                    <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                        Favourite Coloring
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
                            coloring={result} onDelete={deleteColoring}
                        />
                    )
                })
                ||
                keyword &&
                <SearchEmpty />
            }
        </Layouts>
    )
}