import React, { useEffect, useRef, useState } from 'react'
import {
    View,
    Text
} from 'react-native'
import db from '../../models/curriculum'
import Layouts from '../../components/Layouts'
import SearchResultItem from '../../components/search/Curriculum'
import SearchEmpty from '../../components/search/Empty'
import { searchString } from '../../libs/utils'

import titleIcon from '../../assets/images/icons/header/favorite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

let books = [], searchedBooks = [], offset = 0, limit = 10, searchingKeyword = ''

export default ({ navigation, route }) => {
    const scrollRef = useRef()
    const [loading, setLoadingVal] = useState(true)
    const [number, setNumberVal] = useState(0)
    const [searched, setSearchedVal] = useState(false)
    const [results, setResultsVal] = useState([])

    useEffect(() => {
        db.search(null, 'favorite').then(data => {
            initSearchedResults(books = data)
            setLoadingVal(false)
        })
    }, [])

    const initSearchedResults = results => {
        searchedBooks = results
        setNumberVal(searchedBooks.length)
        setResultsVal(searchedBooks.slice(offset, limit))
    }

    const searchBook = keyword => {
        searchingKeyword = keyword, offset = 0
        initSearchedResults(books.filter(el => {
            return searchString(el.title, keyword) || searchString(el.chapter, keyword)
                || searchString(el.section, keyword) || searchString(el.lesson, keyword)
        }))
        setSearchedVal(!!keyword || !!searchedBooks.length)
    }

    const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
        const paddingToBottom = 10
        return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent) && offset + limit < searchedBooks.length) {
            setResultsVal(results.concat(searchedBooks.slice(offset += limit, offset + limit)))
        }
    }

    const deleteBook = id => {
        books = books.filter(el => el.id != id)
        searchBook(searchingKeyword)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"FAVOURITES"}
            loading={loading} scrollRef={scrollRef} onScroll={onScroll}
            placeholder={'What Topic Are You Looking for?'}
            onChangeText={searchBook}
        >
            <View style={[s.flexRow, s.justifyContentBetween, s.mt4]}>
                <Text style={[s.h4, styles.fontGilroyExtraBold, s.textWhite, s.mb0]}>
                    Favourite Books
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
                                curriculum={result}
                                book={{
                                    category_id: result.category_id,
                                    title: result.title,
                                    link: result.link,
                                    download: result.download
                                }}
                                deleteBook={deleteBook}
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