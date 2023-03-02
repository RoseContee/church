import Database from './base'

export class Sermonette extends Database {
    constructor() {
        super()
        this.table = 'sermonettes'
    }
    async search(keyword, where) {
        const db = await this.connectDB()
        return await new Promise(resolve => {
            if (!db) return resolve([])
            let cond = '', args = []
            if (keyword) {
                keyword = keyword.replace(/\s+/g, ' ')
                cond = ` WHERE title LIKE ? `
                args = [`%${keyword}%`]
            }
            if (where == 'favourite') cond += `${cond ? ' AND' : ' WHERE'} favourite = 1`
            else if (where == 'download') cond += `${cond ? ' AND' : ' WHERE'} downloaded IS NOT NULL`
            db.executeSql(
                `SELECT * FROM ${this.table} ${cond}`,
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

export default new Sermonette()