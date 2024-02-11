import React, { useEffect, useRef, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import {
    useWindowDimensions,
    View,
    TextInput,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import Button from '../components/Button'
import Hr from '../components/Hr'
import Grade from '../components/curriculum/Grade'
import SearchResultItem from '../components/search/Book'
import SearchEmpty from '../components/search/Empty'
import store from '../store'
import bookDB from '../models/book'
import db from '../models/curriculum'
import { searchParagraph, searchString, isCloseToBottom } from '../libs/utils'
import { isSM, isMD, FS_STEP } from '../libs/constants'

import curriculumIcon from '../assets/images/icons/header/curriculum.png'
import servantsPrePIcon from '../assets/images/icons/header/servants-prep.png'
import hymnsOfPraiseIcon from '../assets/images/icons/header/hymns-of-praise.png'
import contemporaryIcon from '../assets/images/icons/header/contemporary.png'
import churchAgapeIcon from '../assets/images/icons/header/church-agape.png'
import spiritualSubjectsIcon from '../assets/images/icons/header/spiritual-subjects.png'
import patrologyIcon from '../assets/images/icons/header/patrology.png'
import favouriteIcon from '../assets/images/icons/header/favourite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let searchingKeyword, searching, selectedBooks, offset = 0, limit, noMore, firstSearch,
    curriculums = [], searchedCurriulums = []

export default ({ navigation, route }) => {
    const fs_step = store.getState().setting.font_size * FS_STEP,
        {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        favouritePage = route.name == 'FavouriteBooks',
        category = route.params && route.params.category,
        titleIcon = favouritePage ? favouriteIcon
                : category == 1 ? curriculumIcon
                : category == 2 ? servantsPrePIcon
                : category == 3 ? hymnsOfPraiseIcon
                : category == 4 ? contemporaryIcon
                : category == 5 ? churchAgapeIcon
                : category == 6 ? spiritualSubjectsIcon
                : patrologyIcon,
        title = favouritePage ? 'FAVOURITES'
            : category == 1 ? 'CURRICULUM'
            : category == 2 ? "SERVANT'S PREP"
            : category == 3 ? 'HYMNS OF PRAISE'
            : category == 4 ? 'CONTEMPORARY ISSUES'
            : category == 5 ? 'CHURCH AGAPE'
            : category == 6 ? 'SPIRITUAL SUBJECTS'
            : 'Patrology',
        currentYear = new Date().getFullYear().toString(),
        scrollRef = useRef(),
        yearRef = useRef()


    const [books, setBooksVal] = useState([])
    const [page, setPageVal] = useState('list') //list, search

    const [index, setIndexVal] = useState('cover')
    const [year, setYearVal] = useState(currentYear)

    const [loading, setLoadingVal] = useState(false)
    const [type, setTypeVal] = useState('all')
    const [selectedOne, setSelectedOneVal] = useState()
    const [selectedMulti, setSelectedMultiVal] = useState([])
    const [searched, setSearchedVal] = useState(false)
    const [results, setResultsVal] = useState([])
    const [number, setNumberVal] = useState(0)
    const [selectedBook, setSelectedBook] = useState(null)

    useEffect(() => {
        initPage()
        return () => {
            clearPage()
        }
    }, [route])

    useFocusEffect(
        React.useCallback(() => {
            initPage()
            return () => {
                clearPage()
            }
        }, [route])
    )

    const initPage = () => {
        if (!favouritePage) {
            limit = 1000
            bookDB.select({category_id: category}).then(books => setBooksVal(books))
        } else {
            limit = 10
            setLoadingVal(true)
            bookDB.search().then(books => setBooksVal(books))
            db.search(null, 'favourite').then(data => {
                initSearchedResults(curriculums = data)
                setLoadingVal(false)
            })
        }
    }

    const clearPage = () => {
        searchingKeyword = searching = selectedBooks = noMore = firstSearch = false
        offset = 0
        curriculums = searchedCurriulums = []
        setBooksVal([]), setPageVal('list'), setIndexVal('cover'), setYearVal(currentYear)
        setLoadingVal(false), setTypeVal('all'), setSelectedOneVal(null), setSelectedMultiVal([])
        setSearchedVal(false), setResultsVal([]), setNumberVal(0)
    }

    const initSearchedResults = results => {
        searchedCurriulums = results, offset = 0
        setNumberVal(searchedCurriulums.length)
        setResultsVal(searchedCurriulums.slice(offset, limit))
    }

    const searchThread = async keyword => {
        if (searchingKeyword != keyword || !searching) return
        let curriculums, found = false, paragraph
        do {
            curriculums = await db.curriculums(selectedBooks, offset, limit)
            offset += limit
            if (!curriculums.length) {
                noMore = true
                break
            }
            curriculums.map(item => {
                if (paragraph = searchParagraph(keyword, item.paragraph)) {
                    searchedCurriulums.push({ ...item, paragraph: paragraph })
                    found = !firstSearch || searchedCurriulums.length >= 10
                }
            })
        } while (curriculums.length && !found)
        setLoadingVal(false), setSearchedVal(true), setResultsVal(searchedCurriulums)
        if (!curriculums.length) searching = false
    }

    const searchBook = keyword => {
        if (!keyword) return
        if ((type === 'one' && !selectedOne) || (type === 'multiple' && !selectedMulti.length)) {
            return alert('Please select book.')
        }
        searchingKeyword = keyword, offset = 0, searching = firstSearch = true, noMore = false
        setLoadingVal(true), setResultsVal(searchedCurriulums = []), setSearchedVal(false)
        if (page === 'search' && type === 'one') selectedBooks = [selectedOne]
        else if (page === 'search' && type === 'multiple') selectedBooks = selectedMulti
        else selectedBooks = books.map(el => el.id)
        setTimeout(() => searchThread(keyword), 100)
    }

    const searchFavouriteBook = keyword => {
        searchingKeyword = keyword, offset = 0
        initSearchedResults(curriculums.filter(el => {
            return searchString(el.title, keyword) || searchString(el.chapter, keyword)
                || searchString(el.section, keyword) || searchString(el.lesson, keyword)
                || searchParagraph(keyword, el.paragraph)
        }))
        setSearchedVal(!!keyword || !!searchedCurriulums.length)
    }

    const onScroll = nativeEvent => { 
        if (isCloseToBottom(nativeEvent)) {
            if (!favouritePage && (category != 1 || page === 'search') && searching && !noMore) {
                setLoadingVal(true)
                setTimeout(() => searchThread(searchingKeyword), 100)
            } else if (offset + limit < searchedCurriulums.length) {
                setResultsVal(results.concat(searchedCurriulums.slice(offset += limit, offset + limit)))
            }
        }
    }

    const onBack = () => {
        if (selectedBook) setSelectedBook(null)
        else navigation.goBack()
    }

    const yearWarning = () => {
        alert('Please input year.')
        return yearRef.current.focus()
    }

    const selectBook = id => {
        if (page === 'search') {
            if (type === 'one') {
                setSelectedOneVal(id)
            } else if (type === 'multiple') {
                if (selectedMulti.find(el => el === id) !== undefined) {
                    setSelectedMultiVal(selectedMulti.filter(el => el !== id))
                } else {
                    selectedMulti.push(id)
                    setSelectedMultiVal([...selectedMulti])
                }
            }
        }
    }

    const openBook = book => {
        setSelectedBook(book)
    }

    const deleteFavouriteBook = id => {
        setBooksVal(books.filter(el => el.id != id))
    }

    const deleteFavouriteCurriculum = id => {
        curriculums = curriculums.filter(el => el.id != id)
        searchFavouriteBook(searchingKeyword)
    }

    return (
        <Layouts navigation={navigation} route={route.name}
            titleIcon={titleIcon} title={title} curriculum={page} selectedBook={selectedBook}
            loading={(category != 1 || page == 'search' || favouritePage) && loading}
            scrollRef={scrollRef}
            onScroll={onScroll}
            openCurriculum={page => setPageVal(page)}
            hideSearchBox={(category == 1 && page === 'list') || (favouritePage && !curriculums.length)}
            onBack={onBack}
            onSubmit={!favouritePage && searchBook}
            onChangeText={favouritePage && searchFavouriteBook}
        >
            {
                !favouritePage && category == 1 &&
                <>
                    {
                        page === 'list' &&
                        <View style={[
                            s.flexRow, s.flexWrap, s.alignItemsCenter
                        ]}>
                            <Text style={[
                                styles.fontGilroySemiBold, s.textWhite,
                                {fontSize: 12 + fs_step},
                                portrait ? s.mr1 : s.mr2,
                                isSM || isMD ? s.mb2 : s.mb3
                            ]}>
                                Open Index Year On
                            </Text>
                            <View style={[s.flexRow, s.flexWrap, s.alignItemsCenter]}>
                                <View style={[
                                    s.flexRow, s.alignItemsCenter,
                                    portrait ? s.mr1 : s.mr2,
                                    isSM || isMD ? s.mb2 : s.mb3,
                                ]}>
                                    <Button
                                        style={[
                                            isSM && {paddingTop: c.SPACER * .1, paddingBottom: c.SPACER * .1},
                                            isSM ? s.px1 : (portrait && s.px2)
                                        ]}
                                        title={'Cover Page'}
                                        active={index === 'cover'}
                                        onPress={() => setIndexVal('cover')}
                                    />
                                </View>
                                <View style={[
                                    s.flexRow, s.flexWrap, s.alignItemsCenter
                                ]}>
                                    <Button
                                        style={[
                                            portrait ? s.mr1 : s.mr2,
                                            isSM && {paddingTop: c.SPACER * .1, paddingBottom: c.SPACER * .1},
                                            isSM ? s.px1 : (portrait && s.px2),
                                            isSM || isMD ? s.mb2 : s.mb3,
                                        ]}
                                        title={'Curriculum Page For Year'}
                                        active={index === 'curriculum'}
                                        onPress={() => setIndexVal('curriculum')}
                                    />
                                    <TextInput maxLength={4}
                                        keyboardType="number-pad"
                                        style={[
                                            styles.curriculumYearInput,
                                            {fontSize: 10 + fs_step},
                                            {width: 60},
                                            {height: isSM ? 18 : 23},
                                            isSM || isMD ? s.mb2 : s.mb3,
                                        ]}
                                        ref={yearRef} value={year}
                                        onChange={({ nativeEvent: { text} }) => setYearVal(text)}
                                        onPressIn={() => setIndexVal('curriculum')}
                                    />
                                </View>
                            </View>
                        </View>
                        ||
                        <View style={[
                            s.flexRow, s.flexWrap, s.alignItemsCenter
                        ]}>
                            <Text style={[
                                styles.fontGilroySemiBold, s.textWhite,
                                {fontSize: 12 + fs_step},
                                portrait ? s.mr1 : s.mr2,
                                isSM || isMD ? s.mb2 : s.mb3,
                            ]}>
                                Select Book:
                            </Text>
                            <View style={[s.flexRow, s.flexWrap, s.alignItemsCenter]}>
                                <Button
                                    style={[
                                        s.mr1,
                                        isSM && {paddingTop: c.SPACER * .1, paddingBottom: c.SPACER * .1},
                                        isSM ? s.px1 : (portrait && s.px2),
                                        isSM || isMD ? s.mb2 : s.mb3
                                    ]}
                                    title={'All Books'}
                                    active={type === 'all'}
                                    onPress={() => setTypeVal('all')}
                                />
                                <Button
                                    style={[
                                        s.mr1,
                                        isSM && {paddingTop: c.SPACER * .1, paddingBottom: c.SPACER * .1},
                                        isSM ? s.px1 : (portrait && s.px2),
                                        isSM || isMD ? s.mb2 : s.mb3
                                    ]}
                                    title={'One Book'}
                                    active={type === 'one'}
                                    onPress={() => setTypeVal('one')}
                                />
                                <Button
                                    style={[
                                        isSM && {paddingTop: c.SPACER * .1, paddingBottom: c.SPACER * .1},
                                        isSM ? s.px1 : (portrait && s.px2),
                                        isSM || isMD ? s.mb2 : s.mb
                                    ]}
                                    title={'Multiple Books'}
                                    active={type === 'multiple'}
                                    onPress={() => setTypeVal('multiple')}
                                />
                            </View>
                        </View>
                    }
                    <Hr style={[s.mt1, isSM && s.mb2]} />
                </>
            }
            <View style={[s.flexRow, s.flexWrap, s.justifyContentBetween, s.alignItemsCenter, s.mb2]}>
                <Text
                    style={[
                        styles.fontGilroyExtraBold, s.textWhite,
                        {fontSize: (isSM ? 14 : isMD ? 17 : 20) + fs_step}
                    ]}
                >
                    { favouritePage && 'Favourite' } Books
                </Text>
                {
                    favouritePage &&
                    <Text style={[
                        styles.fontGilroyExtraBold, styles.textActive,
                        {fontSize: (isSM ? 10 : isMD ? 12 : 14) + fs_step}
                    ]}>
                        ({ books.length })
                    </Text>
                }
            </View>
            {
                books.map((book, i) => {
                    return (
                        <Grade key={i} navigation={navigation} favouritePage={favouritePage} book={book}
                            page={page} index={index} year={year} type={type}
                            selectedOne={selectedOne} selectedMulti={selectedMulti}
                            onOpen={openBook}
                            onWarning={yearWarning}
                            onSelect={() => selectBook(book.id)}
                            onDelete={() => deleteFavouriteBook(book.id)}
                        />
                    )
                })
            }
            <Hr style={[isSM && s.my2]} />
            {
                favouritePage &&
                <View style={[s.flexRow, s.flexWrap, s.justifyContentBetween, s.alignItemsCenter]}>
                    <Text style={[
                        styles.fontGilroyExtraBold, s.textWhite,
                        {fontSize: (isSM ? 14 : isMD ? 17 : 20) + fs_step},
                        s.mb0
                    ]}>
                        Favourite Search
                    </Text>
                    <Text style={[
                        styles.fontGilroyExtraBold, styles.textActive,
                        {fontSize: (isSM ? 10 : isMD ? 12 : 14) + fs_step}
                    ]}>
                        ({ number })
                    </Text>
                </View>
                ||
                (category != 1 || page === 'search') && searched &&
                <View onLayout={({nativeEvent: {layout: {y}}}) => {
                    if (firstSearch) {
                        firstSearch = false
                        scrollRef.current.scrollTo({x: 0, y: y, animated: true})
                    }
                }}>
                    <Text style={[
                        styles.fontGilroyExtraBold, s.textWhite,
                        {fontSize: (isSM ? 14 : isMD ? 17 : 20) + fs_step},
                        {marginBottom: -c.SPACERS[1]}
                    ]}>
                        Search Results
                    </Text>
                </View>
            }
            {
                (favouritePage || ((category != 1 || page === 'search') && searched)) &&
                <>
                    {
                        results.length &&
                        results.map((result, index) => {
                            return (
                                <SearchResultItem key={index} navigation={navigation} route={route.name}
                                    curriculum={result}
                                    book={
                                        !favouritePage ?
                                            books.find(el => el.id == result.book_id)
                                        :
                                            {
                                                category_id: result.category_id,
                                                title: result.title,
                                                link: result.link,
                                                default_path: result.default_path,
                                                downloaded: result.downloaded
                                            }
                                    }
                                    onOpen={openBook}
                                    onDelete={deleteFavouriteCurriculum}
                                />
                            )
                        })
                        ||
                        (!favouritePage || searchingKeyword) &&
                        <SearchEmpty />
                    }
                </>
            }
        </Layouts>
    )
}