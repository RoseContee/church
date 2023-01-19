import axios from 'axios'
import RNFetchBlob from 'rn-fetch-blob'
import settingDB from '../models/setting'
import bookDB from '../models/book'
import curriculumDB from '../models/curriculum'
import yearDB from '../models/year'
import coloringDB from '../models/coloring'
import songDB from '../models/song'
import videoDB from '../models/video'
import sermonetteDB from '../models/sermonette'

let baseURL = 'http://192.168.1.30/church'
//baseURL = 'https://copticssc.org'

class Download {
    constructor() {
        this.dirs = RNFetchBlob.fs.dirs
        this.pdfPath = this.dirs.DocumentDir + '/pdfs'
        this.dbPath = this.dirs.DocumentDir + '/db/church1.db'
        this.axios = axios.create({
            baseURL: `${baseURL}/api`
        })
    }
    downloadFile(url, filePath) {      
        return new Promise(resolve => {
            RNFetchBlob
                .config({ path : filePath })
                .fetch('GET', url, {})
                .then(res => resolve(res.path()))
                .catch(err => resolve(null))
        })
    }
    downloadData(type) {
        return new Promise(resolve => {
            let url = type
            if (['all', 'books', 'curriculums', 'years', 'coloring', 'songs', 'videos', 'sermonettes'].includes(type)) {
                url = `download/${type}`
            }
            this.axios.get(url).then(({ data }) => resolve(data)).catch(() => resolve(null))
        })
    }
    async getChanges() {
        const {changes} = await new Promise(async resolve => {
            this.axios.get(`checker`, {
                params: await settingDB.getSetting()
            })
            .then(({ data }) => resolve(data))
            .catch(err => resolve({}))
        })
        if (!changes) return
        changes.split(',').map(async type => {
            if (!type) return
            let data, url = type, ids = []
            do {
                data = await this.downloadData(url)
                if (type == 'all') {
                    const paths = {}
                    for (const id in data.books) {
                        const path = await this.downloadFile(data.books[id], `${this.pdfPath}/${id}.pdf`)
                        if (!path) return
                        paths[id] = path
                    }
                    const dbPath = await this.downloadFile(data.db, this.dbPath)
                    if (!dbPath) return
                    RNFetchBlob.fs.mv(dbPath, bookDB.dbPath)
                    for (const id in paths) {
                        if (!await bookDB.update({id: id}, {download: paths[id]})) return
                    }
                } else if (type == 'books') {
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
                                download: path
                            })
                        ) return
                        ids.push(book.id)
                    }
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
                        ) return
                        ids.push(item.id)
                    }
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
                        ) return
                        ids.push(book.id)
                    }
                    yearDB.deleteNotIn({id: ids})
                    settingDB.saveSetting('years_update', data.updated_at)
                } else if (type == 'coloring') {
                    for (let i = 0; i < data.coloring.data.length; i++) {
                        const item = data.coloring.data[i]
                        if (!await coloringDB.updateOrCreate({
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
                        ) return
                        ids.push(item.id)
                    }
                    if (!data.coloring.next_page_url) {
                        coloringDB.deleteNotIn({id: ids})
                        settingDB.saveSetting('coloring_update', data.updated_at)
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
                        ) return
                        ids.push(item.id)
                    }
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
                        ) return
                        ids.push(item.id)
                    }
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
                            })
                        ) return
                        ids.push(item.id)
                    }
                    if (!data.sermonettes.next_page_url) {
                        sermonetteDB.deleteNotIn({id: ids})
                        settingDB.saveSetting('sermonettes_update', data.updated_at)
                    }
                }
            } while(url = (data[type] || {}).next_page_url)
        })
    }
}

export default new Download()
