import Database from './base'

export class Colouring extends Database {
    constructor() {
        super()
        this.table = 'colourings'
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
            if (where == 'favourite') cond += `${cond ? ' AND' : ' WHERE'} ${this.table}.favourite = 1`
            db.executeSql(
                `SELECT ${this.table}.*, books.title as book, books.link, books.default_path, books.downloaded FROM ${this.table}
                    JOIN books ON ${this.table}.book_id = books.id ${cond}`,
                args,
                res => {
                    const data = []
                    for (let i = 0; i < res.rows.length; i++) {
                        data.push(res.rows.item(i))
                    }
                    resolve(data)
                },
                (err) => {console.log(err); resolve([])}
            )
        })
    }
}

export default new Colouring()