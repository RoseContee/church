import { Platform } from 'react-native'
import SQLite from 'react-native-sqlite-storage-api30'
import RNFetchBlob from 'rn-fetch-blob'

export default class Database {
    constructor() {
        this.dirs = RNFetchBlob.fs.dirs
        this.dbPath = this.dirs.DocumentDir + '/db/church.db'
    }
    connectDB() {
        return new Promise(async resolve => {
            const exist = await this.exists()
            let db
            if (Platform.OS === 'ios') {
                db = SQLite.openDatabase(
                    exist ?
                    { name: 'church.db', location: 'Documents' }
                    : { name : 'church.db', createFromLocation : 1 },
                    () => resolve(db),
                    err => resolve(null))
            } else {
                db = SQLite.openDatabase(
                    exist ?
                    { name: 'church.db', location: 'default', createFromLocation: '/db/church.db' }
                    :
                    {name : 'church.db', createFromLocation : 1},
                    () => resolve(db),
                    err => resolve(null))
            }
        })
    }
    exists() {
        return new Promise(resolve => {
            RNFetchBlob.fs.exists(this.dbPath)
                .then(exist => resolve(exist))
                .catch(() => resolve(false))
        })
    }
    async executeSql(query, args) {
        const db = await this.connectDB()
        return new Promise(resolve => {
            if (!db) return resolve(false)
            db.executeSql(
                query,
                args,
                res => resolve(res),
                () => resolve(false)
            )
        })
    }
    async select(conds, cols, limit) {
        const db = await this.connectDB()
        return new Promise(resolve => {
            if (!db) return resolve(limit == 1 ? null : [])
            let fields = '', args = []
            if (conds) {
                const keys = Object.keys(conds)
                for (let i = 0; i < keys.length; i++) {
                    const val = conds[keys[i]]
                    if (Array.isArray(val)) {
                        fields = `${keys[i]} IN (${'?,'.repeat(val.length).slice(0, val.length * 2 - 1)})`
                        args = args.concat(val)
                    } else {
                        fields += `${keys[i]} = ?`
                        args.push(val)
                    }
                    if (i < keys.length - 1) fields += 'AND '
                }
            }
            let columns = '*'
            if (Array.isArray(cols)) {
                columns = ''
                for (let i = 0; i < cols.length; i++) {
                    columns += cols[i]
                    if (i < cols.length - 1) columns += ', '
                }
            } else if (typeof cols === 'string') {
                columns = cols
            }
            db.executeSql(
                `SELECT ${columns} FROM ${this.table} ${conds ? `WHERE ${fields}` : ''} ${limit ? `LIMIT ${limit}` : ''}`,
                args,
                res => {
                    const data = []
                    for (let i = 0; i < res.rows.length; i++) {
                        data.push(res.rows.item(i))
                    }
                    resolve(limit == 1 ? data[0] : data)
                },
                () => resolve(limit == 1 ? null : [])
            )
        })
    }
    async first(conds, cols) {
        return await this.select(conds, cols, 1)
    }
    async insert(data) {
        const db = await this.connectDB()
        return new Promise(resolve => {
            if (!db) return resolve(false)
            const keys = Object.keys(data)
            let fields = '', values = '', args = []
            for (let i = 0; i < keys.length; i++) {
                fields += keys[i], values += '?'
                if (i < keys.length - 1) {
                    fields += ', ', values += ', '
                }
                args.push(data[keys[i]])
            }
            db.executeSql(
                `INSERT INTO ${this.table} (${fields}) VALUES (${values})`,
                args,
                res => resolve(res),
                () => resolve(false)
            )
        })
    }
    async update(conds, data) {
        const db = await this.connectDB()
        return new Promise(resolve => {
            if (!db) return resolve(false)
            let keys = Object.keys(data)
            let fields = '', args = []
            for (let i = 0; i < keys.length; i++) {
                fields += `${keys[i]} = ?`
                if (i < keys.length - 1) fields += ', '
                args.push(data[keys[i]])
            }
            keys = Object.keys(conds)
            let cond_fields = ''
            for (let i = 0; i < keys.length; i++) {
                const val = conds[keys[i]]
                if (Array.isArray(val)) {
                    cond_fields = `${keys[i]} IN (${'?,'.repeat(val.length).slice(0, val.length * 2 - 1)})`
                    args = args.concat(val)
                } else {
                    cond_fields += `${keys[i]} = ?`
                    args.push(val)
                }
                if (i < keys.length - 1) cond_fields += 'AND '
            }
            db.executeSql(
                `UPDATE ${this.table} SET ${fields} WHERE ${cond_fields}`,
                args,
                res => resolve(res),
                () => resolve(false)
            )
        })
    }
    async updateOrCreate(conds, data) {
        const db = await this.connectDB()
        return new Promise(async resolve => {
            if (!db) return resolve(false)
            const res = await this.update(conds, data)
            if (res.rowsAffected) return resolve(res)
            resolve(await this.insert(data))
        })
    }
    async delete(conds) {
        const db = await this.connectDB()
        return new Promise(resolve => {
            if (!db) return resolve(false)
            const keys = Object.keys(conds)
            let cond_fields = '', args = []
            for (let i = 0; i < keys.length; i++) {
                const val = conds[keys[i]]
                if (Array.isArray(val)) {
                    cond_fields = `${keys[i]} IN (${'?,'.repeat(val.length).slice(0, val.length * 2 - 1)})`
                    args = args.concat(val)
                } else {
                    cond_fields += `${keys[i]} = ?`
                    args.push(val)
                }
                if (i < keys.length - 1) cond_fields += 'AND '
            }
            db.executeSql(
                `DELETE FROM ${this.table} WHERE ${cond_fields}`,
                args,
                res => resolve(res),
                () => resolve(false)
            )
        })
    }
    async deleteNotIn(conds) {
        const db = await this.connectDB()
        return new Promise(resolve => {
            if (!db) return resolve(false)
            const keys = Object.keys(conds)
            let cond_fields = '', args = []
            for (let i = 0; i < keys.length; i++) {
                const val = conds[keys[i]]
                if (Array.isArray(val)) {
                    cond_fields = `${keys[i]} NOT IN (${'?,'.repeat(val.length).slice(0, val.length * 2 - 1)})`
                    args = args.concat(val)
                } else {
                    cond_fields += `${keys[i]} = ?`
                    args.push(val)
                }
                if (i < keys.length - 1) cond_fields += 'AND '
            }
            db.executeSql(
                `DELETE FROM ${this.table} WHERE ${cond_fields}`,
                args,
                res => resolve(res),
                () => resolve(false)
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
                cond = `WHERE (books.title LIKE ? OR chapter LIKE ? OR section LIKE ? OR lesson LIKE ? OR ${this.table}.title LIKE ?)`
                args = [`%${keyword}%`, `%${keyword}%`, `%${keyword}%`, `%${keyword}%`, `%${keyword}%`]
            }
            if (where == 'favourite') cond += `${cond ? ' AND' : ' WHERE'} ${this.table}.favourite = 1`
            else if (where == 'download') cond += `${cond ? ' AND' : ' WHERE'} ${this.table}.downloaded IS NOT NULL`
            db.executeSql(
                `SELECT ${this.table}.*, books.title as book FROM ${this.table}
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