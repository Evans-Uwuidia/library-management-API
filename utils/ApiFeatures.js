class ApiFeatures {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }

  filter() {
    let queryString = JSON.stringify(this.queryStr);

    queryString = queryString.replace(
      /\b(gte|gt|lte)\b/g,
      (match) => `$${match}`
    );
    // console.log(queryStr);
    const parsedQuery = JSON.parse(queryString);
    // console.log(parsedQuery);

    this.query = this.query.find(parsedQuery);
    return this;
  }

  sort() {
    //SORTING LOGIC
    if (this.queryStr.sort) {
      const sortBy = this.queryStr.sort.split(',').join(' ');
      // console.log(sortBy);
      this.query = this.query.sort(sortBy);
      // console.log(query);
    } else {
      this.query = this.query.sort('-publishedDate');
    }
    return this;
  }

  limit() {
    //LIMITING FIELDS
    if (this.queryStr.fields) {
      const limitFields = this.queryStr.fields.split(',').join(' ');
      console.log(limitFields);
      this.query = this.query.select(limitFields);
    } else {
      this.query = this.query.select('-__v');
    }
    return this;
  }

  pagination() {
    // PAGINATION
    if (this.queryStr.page || this.queryStr.limit) {
      const page = parseInt(this.queryStr.page, 10) || 1;
      const limit = parseInt(this.queryStr.limit, 10) || 10;
      const skip = (page - 1) * limit;
      this.query = this.query.skip(skip).limit(limit);

      // const bookCount = await Book.countDocuments();
      // if (skip >= bookCount) {
      //   throw new Error('This page is not found!');
      // }
    }

    // const page = this.queryStr.page * 1 || 1;
    // const limit = this.queryStr.limit * 1 || 10;
    // const skip = (page - 1) * limit;
    // this.query = this.query.skip(skip).limit(limit);

    // if (req.query.page) {
    //   const bookCount = await Book.countDocuments();
    //   if (skip >= bookCount) {
    //     throw new Error('This page is not found!');
    //   }
    // }
    return this;
  }
}

module.exports = ApiFeatures;
