import Database from './base'

export class Curriculum extends Database {
    constructor() {
        super()
        this.table = 'curriculums'
    }
    async curriculums(selected, offset, limit) {
        const db = await this.connectDB()
        return await new Promise(resolve => {
            if (!db) return resolve([])
            let cond_fields, args = []
            if (Array.isArray(selected)) {
                cond_fields = `book_id IN (${'?,'.repeat(selected.length).slice(0, selected.length * 2 - 1)})`
                args = selected
            } else {
                cond_fields = `book_id = ?`
                args = [selected]
            }
            db.executeSql(
                `SELECT * FROM ${this.table} WHERE ${cond_fields} ORDER BY book_id, page LIMIT ${offset}, ${limit}`,
                args,
                res => {
                    const data = []
                    for (let i = 0; i < res.rows.length; i++) {
                        data.push(res.rows.item(i))
                    }
                    resolve(data)
                },
                () => resolve([])
            )
        })
    }
    async search(keyword, where) {
        const db = await this.connectDB()
        return await new Promise(resolve => {
            if (!db) return resolve([])
            let cond = '', args = []
            if (keyword) {
                keyword = keyword.replace(/\s+/g, ' ')
                cond = ` WHERE (books.title LIKE ? OR chapter LIKE ? OR section LIKE ? OR lesson LIKE ?) `
                args = [`%${keyword}%`, `%${keyword}%`, `%${keyword}%`, `%${keyword}%`]
            }
            if (where == 'favourite') cond += `${cond ? ' AND' : ' WHERE'} ${this.table}.favourite = 1 `
            db.executeSql(
                `SELECT ${this.table}.*, books.category_id, books.title, books.link, books.default_path, books.downloaded FROM ${this.table}
                    JOIN books ON ${this.table}.book_id = books.id ${cond}`,
                args,
                res => {
                    const data = []
                    for (let i = 0; i < res.rows.length; i++) {
                        data.push(res.rows.item(i))
                    }
                    resolve(data)
                },
                () => resolve([])
            )
        })
    }
}

export default new Curriculum()