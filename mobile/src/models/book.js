import Database from './base'

export class Book extends Database {
    constructor() {
        super()
        this.table = 'books'
    }
}

export default new Book()