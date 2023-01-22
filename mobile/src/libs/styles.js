import { StyleSheet } from 'react-native'

export default styles = StyleSheet.create({
    splashOvelay: {
        position: 'absolute',
        bottom: 30,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
    },
    splashProgressBar: {
        width: 200,
        backgroundColor: '#57585a',
        paddingTop: 4,
        borderRadius: 5
    },
    splashProgress: {
        position: 'absolute',
        top: 0,
        backgroundColor: '#fff',
        paddingTop: 4,
        borderRadius: 5
    },
    sidebar: {
        position: 'absolute',
        height: '100%',
        zIndex: 1,
        shadowColor: '#c8ac7a',
        shadowOffset: {width: 10, height: 0},
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    sidebarOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#000',
        opacity: 0.3,
    },
    sidebarContainer: {
        backgroundColor: '#3a3a3c',
        height: '100%',
    },
    headerBackground: {
        position: 'absolute',
        left: 0,
    },
    logo: {
        position: 'absolute',
        top: 0,
        width: '100%',
        alignItems: 'center',
    },
    headerTitle: {
        fontFamily: '☞Gilroy-Heavy',
        fontSize: 30,
        fontWeight: 'bold',
        color: '#fff'
    },
    bottomBar: {
        position: 'absolute',
        left: 0,
        bottom: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    icon25: {
        width: 25,
        height: 25,
    },
    icon40: {
        width: 40,
        height: 40,
    },
    icon50: {
        width: 50,
        height: 50,
    },
    copyright: {
        fontFmaily: '☞Gilroy-Medium',
        color: '#c8ac7a',
        fontSize: 10,
        textAlign: 'center',
    },
    hr: {
        borderTopColor: '#c8ac7a',
        borderTopWidth: 1,
    },
    btn: {
        borderColor: '#c8ac7a',
        borderWidth: 1,
        borderRadius: 50,
    },
    btnText: {
        color: '#c8ac7a',
    },
    btnActive: {
        backgroundColor: '#c8ac7a',
        borderWidth: 0,
    },
    btnActiveText: {
        color: '#761c13',
    },
    textPrimary: {
        color: '#761c13',
    },
    textActive: {
        color: '#c8ac7a',
    },
    bgPrimary: {
        backgroundColor: '#761c13'
    },
    bgActive: {
        backgroundColor: '#c8ac7a'
    },
    bgBlack: {
        backgroundColor: '#000'
    },
    bgTransparent: {
        backgroundColor: 'transparent'
    },
    borderPrimary: {
        borderColor: '#761c13',
        borderWidth: 1,
    },
    borderActive: {
        borderColor: '#c8ac7a',
        borderWidth: 1,
    },
    fs10: {
        fontSize: 10
    },
    fs12: {
        fontSize: 12,
    },
    fs20: {
        fontSize: 20,
    },
    fs24: {
        fontSize: 24,
    },
    br5: {
        borderRadius: 5,
    },
    br30: {
        borderRadius: 30,
    },
    br50: {
        borderRadius: 50,
    },
    absolute: {
        position: 'absolute',
    },
    curriculumYearInput: {
        backgroundColor: '#fff',
        color: '#761c13',
        padding: 0,
        textAlign: 'center',
        borderRadius: 50
    },
    colorBorder: {
        borderColor: '#c8ac7a',
        borderWidth: 3,
    },
    backgroundVideo: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    textRight: {
        textAlign: 'right',
    },
    loading: {
        position: 'absolute',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2
    },
    loadingOverlay: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: '#000',
        opacity: 0.3,
    },
    downloadingOverlay: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1
    },
    downloadingText: {        
        color: '#fff',
        fontSize: 12,
    },
    songPlaySlider: {
        width: '100%',
        backgroundColor: '#57585a',
        paddingTop: 4,
        borderRadius: 5,
        marginTop: 3,
    },
    songPlayProgressSlider: {
        position: 'absolute',
        top: 0,
        backgroundColor: '#c8ac7a',
        paddingTop: 4,
        borderTopLeftRadius: 5,
        borderBottomLeftRadius: 5,
        marginTop: 3,
    },
    songPlayProgress: {
        position: 'absolute',
        width: 10,
        height: 10,
        borderRadius: 50,
        backgroundColor: '#fff'
    },
    videoPlaySlider: {
        width: '100%',
        backgroundColor: '#a6aaad',
        paddingTop: 2,
        marginTop: 4,
    },
    videoPlayProgressSlider: {
        position: 'absolute',
        top: 0,
        backgroundColor: 'red',
        paddingTop: 2,
        marginTop: 4,
    },
    videoPlayProgress: {
        position: 'absolute',
        width: 3,
        height: 10,
        backgroundColor: '#fff',
    },


    testBorder: {
        borderColor: '#000',
        borderWidth: 2,
    },
})