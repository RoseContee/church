import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
    Text
} from 'react-native'
import Layouts from '../../components/Layouts'
import Button from '../../components/Button'
import SearchBox from '../../components/search/TextInput'
import Hr from '../../components/Hr'
import Grade from '../../components/curriculum/Grade'
import SearchResultItem from '../../components/search/Curriculum'
import SearchEmpty from '../../components/search/Empty'

import titleIcon from '../../assets/images/icons/header/curriculum.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    const [type, changeTypeVal] = useState('all')
    const grades = [
        'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6',
        'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12',
    ]
    const [book, changeBookVal] = useState()
    const [books, changeBooksVal] = useState([])
    const [searched, changeSearchedVal] = useState(false)
    const [results, changeResultsVal] = useState([])

    const selectBook = (index) => {
        if (type === 'all') {
        } else if (type === 'one') {
            changeBookVal(index)
        } else if (type === 'multiple') {
            if (books.find(el => el === index) !== undefined) {
                changeBooksVal(books.filter(el => el !== index))
            } else {
                books.push(index)
                changeBooksVal([...books])
            }
        }
    }

    const searchBooks = keyword => {
        if (!keyword) {
            //changeSearchedVal(false)
            changeResultsVal([])
            return
        }
        changeSearchedVal(true)
        changeResultsVal([
            1, 2, 3, 4
        ])
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={'CURRICULUM'}>
            <SearchBox placeholder={'St. Mary and Humility. Piercing or Tattooing'}
                onPress={keyword => searchBooks(keyword)}
            />
            <View style={[s.flexRow, s.alignItemsCenter, portrait ? [s.justifyContentCenter, s.mt3] : [s.justifyContentStart, {marginTop: -c.SPACER}]]}>
                <Text style={[s.textWhite, portrait ? [styles.fs12, s.mr1] : [s.mr2]]}>Select Book:</Text>
                <Button style={[portrait ? s.mr1 : s.mr2]}
                    buttonColor={type === 'all' && styles.btnActive}
                    textColor={type === 'all' && styles.btnActiveText}
                    title={'All Books'}
                    onPress={() => changeTypeVal('all')}
                />
                <Button style={[portrait ? s.mr1 : s.mr2]}
                    buttonColor={type === 'one' && styles.btnActive}
                    textColor={type === 'one' && styles.btnActiveText}
                    title={'One Book'}
                    onPress={() => changeTypeVal('one')}
                />
                <Button style={[]}
                    buttonColor={type === 'multiple' && styles.btnActive}
                    textColor={type === 'multiple' && styles.btnActiveText}
                    title={'Multiple Books'}
                    onPress={() => changeTypeVal('multiple')}
                />
            </View>
            {
                (!searched || type !== 'all') &&
                <View>
                    <Hr />
                    <Text style={[s.h4, s.fontWeightBold, s.textWhite]}>Books</Text>
                    {grades.map((grade, index) => {
                        return (
                            <Grade key={index} id={index} title={grade} type={type}
                                book={book} books={books}
                                onPress={() => selectBook(index)}
                            />
                        )
                    })}
                </View>
            }
            {
                searched &&
                <View>
                    <Hr />
                    <Text style={[s.h4, s.fontWeightBold, s.textWhite]}>Search Results</Text>
                    {
                        results.length &&
                        results.map((result, index) => {
                            return (
                                <SearchResultItem key={index} />
                            )
                        }) ||
                        <SearchEmpty />
                    }
                </View>
            }
        </Layouts>
    )
}