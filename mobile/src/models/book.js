import Database from './base'

export class Book extends Database {
    constructor() {
        super()
        this.table = 'books'
    }
    async search() {
        const db = await this.connectDB()
        return await new Promise(resolve => {
            if (!db) return resolve([])
            db.executeSql(
                `SELECT * FROM ${this.table} WHERE favourite = 1 Order By category_id`,
                [],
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

export default new Book()