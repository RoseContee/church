import { Platform } from 'react-native'
import axios from 'axios'
import RNFetchBlob from 'rn-fetch-blob'
import ytdl from 'react-native-ytdl'
import settingDB from '../models/setting'
import bookDB from '../models/book'
import curriculumDB from '../models/curriculum'
import yearDB from '../models/year'
import colouringDB from '../models/colouring'
import songDB from '../models/song'
import videoDB from '../models/video'
import sermonetteDB from '../models/sermonette'

//const baseURL = 'http://192.168.1.30/church'
const baseURL = 'https://copticssc.org'

class Download {
    constructor() {
        this.dirs           = RNFetchBlob.fs.dirs
        this.pdfPath        = this.dirs.DocumentDir + '/pdfs'
        this.songPath       = this.dirs.DocumentDir + '/songs'
        this.videoPath      = this.dirs.DocumentDir + '/videos'
        this.sermonettePath = this.dirs.DocumentDir + '/sermonettes'
        this.axios = axios.create({
            baseURL: `${baseURL}/api`
        })
    }
    freeSpace() {
        return new Promise(resolve => {
            RNFetchBlob.fs.df()
                .then(disk => resolve(Platform.OS === 'ios' ? disk.free : disk.internal_free))
                .catch(() => resolve(null))
        })
    }
    downloadMedia(url, filePath) {
        return RNFetchBlob.config({path: filePath}).fetch('GET', url)
    }
    downloadFile(url, filePath) {
        return new Promise(resolve => {
            RNFetchBlob
                .config({path : filePath})
                .fetch('GET', url, {})
                .expire(() => resolve(null))
                .then(res => resolve(res.path()))
                .catch(err =>resolve(null))
        })
    }
    fileExists(filePath) {
        return new Promise(resolve => {
            if (!filePath) resolve(false)
            RNFetchBlob.fs.exists(filePath)
                .then(exist => resolve(exist))
                .catch(() => resolve(false))
        })
    }
    deleteDownload(filePath) {
        return new Promise(resolve => {
            this.fileExists(filePath)
                .then(exist => {
                    if (exist) {
                        RNFetchBlob.fs.unlink(filePath)
                            .then(() => resolve(true))
                            .catch(() => resolve(false))
                    } else resolve(false)
                })
        })
    }
    downloadData(url) {
        return new Promise(resolve => {
            if (['books', 'curriculums', 'years', 'colouring', 'songs', 'videos', 'sermonettes'].includes(url)) {
                url = `download/${url}`
            }
            this.axios.get(url)
                .then(({ data }) => resolve(data))
                .catch(() => resolve(null))
        })
    }
    checkChanges() {
        return new Promise(async resolve => {
            this.axios.get(`checker`, {
                params: await settingDB.getSetting([
                            'books_update', 'curriculums_update', 'years_update', 'colouring_update',
                            'songs_update', 'videos_update', 'sermonettes_update'
                        ])
            })
            .then(({ data: { changes } }) => resolve(changes || ''))
            .catch(() => resolve(''))
        })
    }
    async getChanges(changes) {
        try {
            console.log('Initializing...')
            const types = changes.split(',')
            for (let i = 0; i < types.length; i++) {
                const type = types[i]
                if (!type) continue
                let data, url = type, ids = [], error = false
                do {
                    if (!(data = await this.downloadData(url))) break
                    if (type == 'books') {
                        for (let i = 0; i < data.books.length; i++) {
                            const book = data.books[i]
                            const path = await this.downloadFile(book.link, `${this.pdfPath}/${book.id}.pdf`)
                            if (!path ||
                                !await bookDB.updateOrCreate({
                                    id: book.id
                                }, {
                                    id: book.id,
                                    category_id: book.category_id,
                                    title: book.title,
                                    link: book.link,
                                    downloaded: path
                                })
                            ) {
                                error = true
                                break
                            }
                            ids.push(book.id)
                        }
                        if (error) break
                        bookDB.deleteNotIn({id: ids})
                        settingDB.saveSetting('books_update', data.updated_at)
                    } else if (type == 'curriculums') {
                        for (let i = 0; i < data.curriculums.data.length; i++) {
                            const item = data.curriculums.data[i]
                            if (!await curriculumDB.updateOrCreate({
                                    id: item.id
                                }, {
                                    id: item.id,
                                    book_id: item.book_id,
                                    chapter: item.chapter,
                                    section: item.section,
                                    page: item.page,
                                    real_page: item.real_page,
                                    paragraph: item.paragraph
                                })
                            ) {
                                error = true
                                break
                            }
                            ids.push(item.id)
                        }
                        if (error) break
                        if (!data.curriculums.next_page_url) {
                            curriculumDB.deleteNotIn({id: ids})
                            settingDB.saveSetting('curriculums_update', data.updated_at)
                        }
                    } else if (type == 'years') {
                        for (let i = 0; i < data.years.length; i++) {
                            const year = data.years[i]
                            if (!await yearDB.updateOrCreate({
                                    id: year.id
                                }, {
                                    id: year.id,
                                    book_id: year.book_id,
                                    years: year.years,
                                    page: year.page
                                })
                            ) {
                                error = true
                                break
                            }
                            ids.push(book.id)
                        }
                        if (error) break
                        yearDB.deleteNotIn({id: ids})
                        settingDB.saveSetting('years_update', data.updated_at)
                    } else if (type == 'colouring') {
                        for (let i = 0; i < data.colouring.data.length; i++) {
                            const item = data.colouring.data[i]
                            if (!await colouringDB.updateOrCreate({
                                    id: item.id
                                }, {
                                    id: item.id,
                                    book_id: item.book_id,
                                    chapter: item.chapter,
                                    section: item.section,
                                    lesson: item.lesson,
                                    page: item.page,
                                    real_page: item.real_page,
                                })
                            ) {
                                error = true
                                break
                            }
                            ids.push(item.id)
                        }
                        if (error) break
                        if (!data.colouring.next_page_url) {
                            colouringDB.deleteNotIn({id: ids})
                            settingDB.saveSetting('colouring_update', data.updated_at)
                        }
                    } else if (type == 'songs') {
                        for (let i = 0; i < data.songs.data.length; i++) {
                            const item = data.songs.data[i]
                            if (!await songDB.updateOrCreate({
                                    id: item.id
                                }, {
                                    id: item.id,
                                    book_id: item.book_id,
                                    chapter: item.chapter,
                                    section: item.section,
                                    lesson: item.lesson,
                                    title: item.title,
                                    link: item.link,
                                })
                            ) {
                                error = true
                                break
                            }
                            ids.push(item.id)
                        }
                        if (error) break
                        if (!data.songs.next_page_url) {
                            songDB.deleteNotIn({id: ids})
                            settingDB.saveSetting('songs_update', data.updated_at)
                        }
                    } else if (type == 'videos') {
                        for (let i = 0; i < data.videos.data.length; i++) {
                            const item = data.videos.data[i]
                            if (!await videoDB.updateOrCreate({
                                    id: item.id
                                }, {
                                    id: item.id,
                                    book_id: item.book_id,
                                    chapter: item.chapter,
                                    section: item.section,
                                    lesson: item.lesson,
                                    title: item.title,
                                    link: item.link,
                                })
                            ) {
                                error = true
                                break
                            }
                            ids.push(item.id)
                        }
                        if (error) break
                        if (!data.videos.next_page_url) {
                            videoDB.deleteNotIn({id: ids})
                            settingDB.saveSetting('videos_update', data.updated_at)
                        }
                    } else if (type == 'sermonettes') {
                        for (let i = 0; i < data.sermonettes.data.length; i++) {
                            const item = data.sermonettes.data[i]
                            if (!await sermonetteDB.updateOrCreate({
                                    id: item.id
                                }, {
                                    id: item.id,
                                    title: item.title,
                                    link: item.link,
                                    created_at: item.created_at,
                                })
                            ) {
                                error = true
                                break
                            }
                            ids.push(item.id)
                        }
                        if (error) break
                        if (!data.sermonettes.next_page_url) {
                            sermonetteDB.deleteNotIn({id: ids})
                            settingDB.saveSetting('sermonettes_update', data.updated_at)
                        }
                    }
                } while(url = (data[type] || {}).next_page_url)
            }
            console.log('Done init')
        } catch (err) {
            console.log('Error', err)
        }
    }
    youtubeLinks(url) {
        return new Promise(resolve => {
            ytdl(url, {
                filter: 'videoandaudio',
                quality: 'lowest' //'highest'
            })
            .then(urls => resolve(urls[0].url))
            .catch(() => resolve(null))
        })
    }
    setting() {
        return new Promise(async resolve => {
            this.axios.get(`setting`)
                .then(({ data }) => resolve(data))
                .catch(() => resolve(null))
        })
    }
}

export default new Download()
