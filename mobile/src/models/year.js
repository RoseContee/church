import Database from './base'

export class Year extends Database {
    constructor() {
        super()
        this.table = 'years'
    }
    async search(book_id, year) {
        const db = await this.connectDB()
        return new Promise(resolve => {
            if (!db) return resolve(null)
            db.executeSql(
                `SELECT * FROM ${this.table} WHERE book_id = ? AND years LIKE ?`,
                [book_id, `%,${year},%`],
                res => {
                    const data = []
                    for (let i = 0; i < res.rows.length; i++) {
                        data.push(res.rows.item(i))
                    }
                    resolve(data[0])
                },
                () => resolve(null)
            )
        })
    }
}

export default new Year()