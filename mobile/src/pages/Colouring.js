import React, { useEffect, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import {
    View,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import SearchResultItem from '../components/search/Colouring'
import SearchEmpty from '../components/search/Empty'
import db from '../models/colouring'
import { searchString, isCloseToBottom } from '../libs/utils'
import { isSM, isMD } from '../libs/constants'

import colouringIcon from '../assets/images/icons/header/colouring.png'
import favouriteIcon from '../assets/images/icons/header/favourite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let colourings = [], searchedColourings = [], offset, limit = 10

export default ({ navigation, route }) => {
    const favouritePage = route.name == 'FavouriteColouring',
        titleIcon = !favouritePage ? colouringIcon : favouriteIcon,
        title = !favouritePage ? 'COLOURING' : 'FAVOURITES'
    const [loading, setLoadingVal] = useState(true)
    const [keyword, setKeywordVal] = useState('')
    const [number, setNumberVal] = useState(0)
    const [results, setResultsVal] = useState([])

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
        db.search(null, favouritePage && 'favourite').then(data => {
            initSearchedResults(colourings = data)
            setLoadingVal(false)
        })
    }

    const clearPage = () => {
        colourings = searchedColourings = []
        offset = 0
        setLoadingVal(true), setKeywordVal(''), setNumberVal(0), setResultsVal([])
    }

    const initSearchedResults = results => {
        searchedColourings = results, offset = 0
        setNumberVal(searchedColourings.length)
        setResultsVal(searchedColourings.slice(offset, limit))
    }

    const searchColouring = keyword => {
        setKeywordVal(keyword)
        initSearchedResults(colourings.filter(el => {
            return searchString(el.book, keyword) || searchString(el.chapter, keyword)
                || searchString(el.section, keyword) || searchString(el.lesson, keyword)
        }))
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && offset + limit < searchedColourings.length) {
            setResultsVal(results.concat(searchedColourings.slice(offset += limit, offset + limit)))
        }
    }

    const deleteColouring = id => {
        colourings = colourings.filter(el => el.id != id)
        searchColouring(keyword)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={title}
            loading={loading} onScroll={onScroll}
            hideSearchBox={favouritePage && !colourings.length}
            onSubmit={!favouritePage && searchColouring}
            onChangeText={favouritePage && searchColouring}
        >
            {
                !favouritePage &&
                <Text style={[
                    styles.fontGilroyExtraBold, s.textWhite, {marginBottom: -c.SPACERS[1]},
                    (
                        isSM ? styles.fs14
                        : isMD ? styles.fs17
                        : styles.fs20
                    )
                ]}>
                    { !keyword ? 'Available Colouring' : 'Search Results'}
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
                        Favourite Colouring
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
                            colouring={result} onDelete={deleteColouring}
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