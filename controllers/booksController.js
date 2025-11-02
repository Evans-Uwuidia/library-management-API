const Book = require('../models/bookModel.js');
const ApiFeatures = require('../utils/ApiFeatures.js');

const getHighestRated = (req, res, next) => {
  req.query.limit = '5';
  req.query.sort = '-ratings';
  next();
};
const getAllBooks = async (req, res) => {
  try {
    const features = new ApiFeatures(Book.find(), req.query)
      .filter()
      .sort()
      .limit()
      .pagination();
    let books = await features.query;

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
