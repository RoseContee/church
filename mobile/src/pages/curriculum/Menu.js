import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
    TextInput,
    Text
} from 'react-native'
import Layouts from '../../components/Layouts'
import Button from '../../components/Button'
import Hr from '../../components/Hr'
import Grade from '../../components/curriculum/Grade'

import titleIcon from '../../assets/images/icons/header/curriculum.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    const [page, changePageVal] = useState('cover')
    const [year, changeYearVal] = useState(new Date().getFullYear().toString())
    const grades = [
        'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6',
        'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12',
    ]
    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={'CURRICULUM'}>
            <View style={[s.flexRow, s.alignItemsCenter, portrait ? [s.justifyContentCenter, s.mt4, s.pt5] : [s.justifyContentStart, s.mt3]]}>
                <Text style={[s.textWhite, portrait ? [styles.fs10, s.mr1] : [s.mr2]]}>Open Index Year On</Text>
                <Button style={[portrait ? s.mr1 : s.mr2]}
                    buttonColor={page === 'cover' && styles.btnActive}
                    textColor={page === 'cover' && styles.btnActiveText}
                    title={'Cover Page'}
                    onPress={() => changePageVal('cover')}
                />
                <Button style={[portrait ? s.mr1 : s.mr2]}
                    buttonColor={page === 'curriculum' && styles.btnActive}
                    textColor={page === 'curriculum' && styles.btnActiveText}
                    title={'Curriculum Page For Year'}
                    onPress={() => changePageVal('curriculum')}
                />
                <TextInput style={[styles.curriculumYearInput, portrait ? [{width: 40, height: 23}, styles.fs10] : [{width: 50, height: 25}, styles.fs12]]}
                    maxLength={4}
                    value={year}
                    onChange={({ nativeEvent: { text} }) => changeYearVal(text)}
                    onPressIn={() => changePageVal('curriculum')}
                />
            </View>
            <View>
                <Hr />
                <Text style={[s.h4, s.fontWeightBold, s.textWhite]}>Books</Text>
                {grades.map((grade, index) => {
                    return (
                        <Grade key={index} title={grade} openBook={() => navigation.navigate('ViewBook')} />
                    )
                })}
            </View>
        </Layouts>
    )
}