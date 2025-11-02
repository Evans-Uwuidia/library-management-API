const Book = require('../models/bookModel.js');
const getHighestRated = (req, res, next) => {
  req.query.limit = '5';
  req.query.sort = '-ratings';
  next();
};
const getAllBooks = async (req, res) => {
  try {
    console.log(req.query);
    //Excluding properties that are not part of the book object.The properties are price, ratings, author, isbn, publishedDate title.
    // const excludeFieds = ['sort', 'page', 'limit', 'fields'];

    // const queryObj = { ...req.query };

    // excludeFieds.forEach((el) => {
    //   delete queryObj[el];
    // });

    // console.log(queryObj);
    // Advance filtering
    let queryStr = JSON.stringify(req.query);
    console.log(queryStr);
    queryStr = queryStr.replace(/\b(gte|gt|lte)\b/g, (match) => `$${match}`);
    // console.log(queryStr);
    const parsedQuery = JSON.parse(queryStr);
    // console.log(parsedQuery);

    let query = Book.find(parsedQuery);
    console.log(query);
    //SORTING LOGIC
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      // console.log(sortBy);
      query = query.sort(sortBy);
      // console.log(query);
    } else {
      query = query.sort('-publishedDate');
    }

    //LIMITING FIELDS
    if (req.query.fields) {
      const limitFields = req.query.fields.split(',').join(' ');
      console.log(limitFields);
      query = query.select(limitFields);
    } else {
      query = query.select('-__v');
    }

    //PAGINATION
    // const page = req.query.page * 1 || 1;
    // const limit = req.query.limit * 1 || 10;
    // const skip = (page - 1) * limit;
    // query = query.skip(skip).limit(limit);

    // if (req.query.page) {
    //   const bookCount = await Book.countDocuments();
    //   if (skip >= bookCount) {
    //     throw new Error('This page is not found!');
    //   }
    // }

    // PAGINATION
    if (req.query.page || req.query.limit) {
      const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;
      const skip = (page - 1) * limit;

      query = query.skip(skip).limit(limit);

      const bookCount = await Book.countDocuments();
      if (skip >= bookCount) {
        throw new Error('This page is not found!');
      }
    }

    const books = await query;

    res.status(200).json({
      message: 'success',
      data: {
        count: books.length,
        books,
      },
    });
  } catch (error) {
    res.status(404).json({
      status: 'fail',
      message: error.message,
    });
  }
};

const createBook = async (req, res) => {
  try {
    const books = await Book.create(req.body);
    res.status(201).json({
      status: 'success',
      data: {
        books,
      },
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message,
    });
  }
};

const getBook = async (req, res) => {
  try {
    const books = await Book.findById(req.params.id);
    res.status(200).json({
      status: 'success',
      data: {
        books,
      },
    });
  } catch (error) {
    res.status(404).json({
      status: 'fail',
      message: error.message,
    });
  }
};

const updateBook = async (req, res) => {
  try {
    const books = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.status(200).json({
      status: 'success',
      data: {
        books,
      },
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message,
    });
  }
};

const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.status(204).json({
      status: 'success',
      data: null,
    });
  } catch (error) {
    res.status(404).json({
      status: 'fail',
      message: error.message,
    });
  }
};

module.exports = {
  getAllBooks,
  createBook,
  getBook,
  updateBook,
  deleteBook,
  getHighestRated,
};
